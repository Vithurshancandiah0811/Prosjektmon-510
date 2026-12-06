-- Prosjektmon: myntvakt i databasen (tak på hvor fort man kan tjene mynter og XP)
-- Kjøres én gang i Supabase: SQL Editor -> New query -> lim inn alt -> Run. Kan kjøres på nytt.
-- Slås av med supabase/myntvakt-angre.sql.
--
-- Hvorfor: appen kan lures fra nettleserkonsollen, f.eks. ved å legge til 500 mynter om gangen.
-- Denne vakten sitter i databasen, så den kan ikke omgås fra appen.
--
-- Slik virker den (gjelder alle som ikke er admin):
--  * Hver spiller har en "lommebok-kvote" for mynter og XP som fylles opp over tid:
--      mynter: inntil 8 000 på en gang, fylles med 12 600 i timen
--      XP:     inntil 5 000 på en gang, fylles med 7 200 i timen
--  * Når fremgangen lagres og mynter/XP har økt mer enn kvoten, lagres resten som vanlig,
--    men mynter/XP settes ned til det kvoten tillater. Forsøket logges i pm_audit.
--  * Å vinne tilbake mynter man har tapt (f.eks. i kasinoet) teller ikke: bare mynter over
--    det høyeste man har hatt teller mot kvoten.
--  * Gaver og tilbakestillinger fra admin gir fritt fram i 15 minutter for den spilleren,
--    både når admin sender dem og når spilleren tar imot dem.
--  * En helt ny fremgang kan ikke starte med mer enn 2 000 mynter eller 2 000 XP.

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

create table if not exists public.pm_wallet(
  uid text primary key,
  c numeric not null default 8000,      -- mynter man kan tjene nå
  x numeric not null default 5000,      -- XP man kan tjene nå
  hw numeric,                           -- høyeste antall mynter (gevinst under dette er gratis)
  at timestamptz not null default now(),
  free_until timestamptz
);
alter table public.pm_wallet enable row level security;
-- Ingen policies: appen kan verken lese eller endre pm_wallet eller pm_audit.

create or replace function public.pm_mv_num(x jsonb) returns numeric
language sql immutable as $$
  select case when jsonb_typeof(x) = 'number' then (x #>> '{}')::numeric else 0 end
$$;

create or replace function public.pm_mv_admin(u text) returns boolean
language sql stable security definer set search_path = public as $$
  select u is not null and u <> '' and (
    exists(select 1 from public.owners o where o.uid::text = u)
    or exists(select 1 from public.docs d
              where d.path in ('config/admins','global/admins')
                and ((jsonb_typeof(d.data->'uids') = 'array' and (d.data->'uids') ? u)
                     or d.data->>'owner' = u))
  )
$$;

create or replace function public.pm_mynt() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  me text := auth.uid()::text;
  pid text;
  w public.pm_wallet%rowtype;
  dt numeric;
  oc numeric; nc numeric; ox numeric; nx numeric;
  gain numeric; ok numeric;
  d jsonb;
  why text := '';
  ccap constant numeric := 8000;  crate constant numeric := 3.5;   -- mynter per sekund
  xcap constant numeric := 5000;  xrate constant numeric := 2;     -- XP per sekund
begin
  if me is null then return new; end if;  -- SQL Editor / service role

  -- admin sender gave eller tilbakestilling: fritt fram for den spilleren i 15 minutter
  if public.pm_mv_admin(me) then
    pid := case
      when new.path ~ '^gifts/[^/]+/g/' then split_part(new.path, '/', 2)
      when new.path ~ '^restore/[^/]+$' then split_part(new.path, '/', 2)
      when new.path ~ '^config/restore-' then substr(new.path, length('config/restore-') + 1)
      else null end;
    if pid is not null and pid <> '' then
      insert into public.pm_wallet(uid, free_until, hw) values (pid, now() + interval '15 minutes', null)
      on conflict (uid) do update set free_until = now() + interval '15 minutes', hw = null, c = ccap, x = xcap, at = now();
    end if;
    return new;
  end if;

  -- bare spillerens egen fremgang
  if new.path !~ '^data/users/[^/]+/state$' or split_part(new.path, '/', 3) <> me then
    return new;
  end if;
  d := coalesce(new.data, '{}'::jsonb);

  if tg_op = 'INSERT' then
    -- lagring over et dokument som finnes (upsert): sjekkes i UPDATE-delen
    if exists(select 1 from public.docs x where x.path = new.path) then return new; end if;
    select * into w from public.pm_wallet where uid = me;
    if found and w.free_until is not null and w.free_until > now() then return new; end if;
    if public.pm_mv_num(d->'coins') > 2000 or public.pm_mv_num(d->'xp') > 2000 then
      insert into public.pm_audit(op, path, why, new_data)
        values ('INSERT', new.path, 'ny fremgang med for mye',
                jsonb_build_object('coins', d->'coins', 'xp', d->'xp'));
      d := jsonb_set(d, '{coins}', to_jsonb(least(public.pm_mv_num(d->'coins'), 2000)));
      d := jsonb_set(d, '{xp}', to_jsonb(least(public.pm_mv_num(d->'xp'), 2000)));
      new.data := d;
    end if;
    return new;
  end if;

  -- UPDATE
  oc := public.pm_mv_num(old.data->'coins'); nc := public.pm_mv_num(d->'coins');
  ox := public.pm_mv_num(old.data->'xp');    nx := public.pm_mv_num(d->'xp');

  select * into w from public.pm_wallet where uid = me for update;
  if not found then
    insert into public.pm_wallet(uid, c, x, hw, at) values (me, ccap, xcap, oc, now()) returning * into w;
  end if;
  -- spilleren tar imot en gave eller tilbakestilling fra admin nå (også om den ble sendt for lenge siden):
  -- fritt fram i 15 minutter
  if exists(select 1 from jsonb_array_elements_text(case when jsonb_typeof(d->'gDone') = 'array' then d->'gDone' else '[]'::jsonb end) e
            where not (coalesce(old.data->'gDone', '[]'::jsonb) ? e)
              and exists(select 1 from public.docs x where x.path = 'gifts/' || me || '/g/' || e and public.pm_mv_admin(x.data->>'from')))
     or exists(select 1 from jsonb_object_keys(case when jsonb_typeof(d->'restoreDone') = 'object' then d->'restoreDone' else '{}'::jsonb end) k
            where not (case when jsonb_typeof(old.data->'restoreDone') = 'object' then old.data->'restoreDone' else '{}'::jsonb end ? k)
              and exists(select 1 from public.docs x where x.path in ('restore/' || me, 'config/restore-' || me)
                         and x.data->>'id' = k and public.pm_mv_admin(x.data->>'by'))) then
    update public.pm_wallet set free_until = now() + interval '15 minutes', hw = null, c = ccap, x = xcap, at = now()
      where uid = me returning * into w;
  end if;
  if w.free_until is not null and w.free_until > now() then
    update public.pm_wallet set hw = greatest(coalesce(hw, 0), nc), at = now() where uid = me;
    return new;
  end if;

  dt := greatest(0, extract(epoch from (now() - w.at)));
  w.c := least(ccap, w.c + crate * dt);
  w.x := least(xcap, w.x + xrate * dt);
  w.hw := greatest(coalesce(w.hw, oc), oc);

  gain := nc - w.hw;
  if gain > 0 then
    if gain > w.c then
      ok := w.hw + floor(w.c);
      why := why || 'mynter ' || oc || ' -> ' || nc || ' (satt til ' || ok || '); ';
      d := jsonb_set(d, '{coins}', to_jsonb(ok));
      nc := ok; w.c := 0;
    else
      w.c := w.c - gain;
    end if;
  end if;
  w.hw := greatest(w.hw, nc);

  gain := nx - ox;
  if gain > 0 then
    if gain > w.x then
      ok := ox + floor(w.x);
      why := why || 'XP ' || ox || ' -> ' || nx || ' (satt til ' || ok || '); ';
      d := jsonb_set(d, '{xp}', to_jsonb(ok));
      w.x := 0;
    else
      w.x := w.x - gain;
    end if;
  end if;

  update public.pm_wallet set c = w.c, x = w.x, hw = w.hw, at = now() where uid = me;
  if why <> '' then
    insert into public.pm_audit(op, path, why, old_data, new_data)
      values ('UPDATE', new.path, 'myntvakt: ' || why,
              jsonb_build_object('coins', old.data->'coins', 'xp', old.data->'xp'),
              jsonb_build_object('coins', new.data->'coins', 'xp', new.data->'xp'));
    new.data := d;
  end if;
  return new;
end
$$;

drop trigger if exists pm_mynt_trg on public.docs;
create trigger pm_mynt_trg
  before insert or update on public.docs
  for each row execute function public.pm_mynt();

-- Se hva myntvakten har stoppet:
--   select at, uid, path, why from public.pm_audit where why like 'myntvakt%' order by at desc limit 50;
