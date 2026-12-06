-- Prosjektmon: sikkerhetsnett i databasen
-- Kjøres én gang i Supabase: SQL Editor -> New query -> lim inn alt -> Run.
-- Kan kjøres på nytt uten skade (alt er "create or replace" / "if not exists").
--
-- Hva det gjør (gjelder alle som ikke er admin). Ulovlige skrivinger blir stille hoppet over
-- (appen tror det gikk bra, men ingenting lagres), og forsøket logges i pm_audit.
-- Hva det gjør:
--  1. Ingen kan skrive eller slette en annen spillers data (data/users/<id>, profiles, stats, prog, bk, inv).
--  2. Ingen kan gjøre seg selv til admin (config/admins, global/admins).
--  3. Ingen kan lage nye gaver, tilbakestillinger o.l. i navnet til en admin (feltene from/by).
--     Spilleren kan fortsatt oppdatere en gave admin faktisk har sendt (f.eks. merke den mottatt).
--  4. Ingen kan lagre urimelige tall: mer enn 2 000 000 mynter eller 1 000 000 XP.
--  5. Ingen kan slette sikkerhetskopier (bk/...) eller jukseloggen (cheat/...).
--  6. Alle avviste forsøk og alle store hopp i mynter/XP logges i tabellen pm_audit,
--     som spillerne verken kan lese eller endre (bare synlig her i Supabase).

create table if not exists public.pm_audit(
  id bigserial primary key,
  at timestamptz not null default now(),
  uid uuid default auth.uid(),
  op text,
  path text,
  why text,
  old_data jsonb,
  new_data jsonb
);
alter table public.pm_audit enable row level security;
-- Ingen policies: appen (anon/authenticated) kan ikke lese eller skrive pm_audit.

create or replace function public.pm_num(x jsonb) returns numeric
language sql immutable as $$
  select case when jsonb_typeof(x) = 'number' then (x #>> '{}')::numeric else 0 end
$$;

create or replace function public.pm_is_admin(u text) returns boolean
language sql stable security definer set search_path = public as $$
  select u is not null and u <> '' and (
    exists(select 1 from public.owners o where o.uid::text = u)
    or exists(select 1 from public.docs d
              where d.path in ('config/admins','global/admins')
                and ((jsonb_typeof(d.data->'uids') = 'array' and (d.data->'uids') ? u)
                     or d.data->>'owner' = u))
  )
$$;

-- Hvilken spiller eier denne stien? (null = felles sti)
create or replace function public.pm_owner_of(p text) returns text
language sql immutable as $$
  select case
    when p ~ '^data/users/[^/]+' then split_part(p, '/', 3)
    when p ~ '^(profiles|stats|prog|inv)/[^/]+$' then split_part(p, '/', 2)
    when p ~ '^bk/[^/]+/' then split_part(p, '/', 2)
    else null end
$$;

create or replace function public.pm_guard() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  me text := auth.uid()::text;
  p text;
  own text;
  d jsonb;
  od jsonb;
  claimed text;
begin
  -- SQL Editor / service role: alltid lov
  if me is null then
    if tg_op = 'DELETE' then return old; end if;
    return new;
  end if;
  if public.pm_is_admin(me) then
    if tg_op = 'DELETE' then return old; end if;
    return new;
  end if;

  if tg_op = 'DELETE' then
    p := old.path;
    own := public.pm_owner_of(p);
    if p like 'bk/%' or p like 'cheat/%' or p in ('config/admins','global/admins') or (own is not null and own <> me) then
      insert into public.pm_audit(op, path, why, old_data) values ('DELETE', p, 'avvist sletting', old.data);
      return null;
    end if;
    return old;
  end if;

  p := new.path;
  d := coalesce(new.data, '{}'::jsonb);
  own := public.pm_owner_of(p);

  if p in ('config/admins','global/admins') then
    insert into public.pm_audit(op, path, why, new_data) values (tg_op, p, 'prøvde å endre adminlisten', d);
    return null;
  end if;

  if own is not null and own <> me then
    insert into public.pm_audit(op, path, why) values (tg_op, p, 'prøvde å skrive i en annen spillers data');
    return null;
  end if;

  foreach claimed in array array[d->>'from', d->>'by'] loop
    if claimed is not null and claimed <> me and public.pm_is_admin(claimed)
       and not exists(select 1 from public.docs x where x.path = p
                      and (x.data->>'from' = claimed or x.data->>'by' = claimed)) then
      insert into public.pm_audit(op, path, why, new_data) values (tg_op, p, 'utga seg for å være admin', d);
      return null;
    end if;
  end loop;

  if p ~ '^data/users/[^/]+/state$' or p ~ '^(profiles|stats|prog)/[^/]+$' then
    if public.pm_num(d->'coins') > 2000000 or public.pm_num(d->'xp') > 1000000 then
      insert into public.pm_audit(op, path, why, new_data)
        values (tg_op, p, 'urimelige tall: ' || public.pm_num(d->'coins') || ' mynter, ' || public.pm_num(d->'xp') || ' XP',
                jsonb_build_object('coins', d->'coins', 'xp', d->'xp'));
      return null;
    end if;
    if tg_op = 'UPDATE' and p ~ '^data/users/[^/]+/state$' then
      od := coalesce(old.data, '{}'::jsonb);
      if public.pm_num(d->'coins') > public.pm_num(od->'coins') * 4 + 50000
         or public.pm_num(d->'xp') > public.pm_num(od->'xp') + 20000 then
        -- ikke avvist (kan være kasino eller admin-gave), men logget
        insert into public.pm_audit(op, path, why, old_data, new_data)
          values (tg_op, p, 'stort hopp i mynter/XP',
                  jsonb_build_object('coins', od->'coins', 'xp', od->'xp'),
                  jsonb_build_object('coins', d->'coins', 'xp', d->'xp'));
      end if;
    end if;
  end if;

  return new;
end
$$;

drop trigger if exists pm_guard_trg on public.docs;
create trigger pm_guard_trg
  before insert or update or delete on public.docs
  for each row execute function public.pm_guard();

-- Se hva som er stoppet:
--   select at, uid, op, path, why from public.pm_audit order by at desc limit 100;
