-- Prosjektmon: sikkerhetsnett i databasen (versjon 2)
-- Kjøres i Supabase: SQL Editor -> New query -> lim inn alt -> Run.
-- Kan kjøres på nytt uten skade. Erstatter versjon 1 hvis den er kjørt før.
-- Angre alt: kjør supabase/sikkerhetsnett-angre.sql.
--
-- Gjelder alle som ikke er admin. Ulovlige skrivinger blir stille hoppet over
-- (appen tror det gikk bra, men ingenting lagres), og forsøket logges i pm_audit.
--  1. Ingen kan skrive i eller slette en annen spillers data
--     (data/users, profiles, stats, prog, inv, bk, fx, lbhide, villareq, villaown, repair, caslost,
--     svar i felles quiz).
--  2. Ingen kan gjøre seg selv til admin (config/admins, global/admins).
--  3. Ingen kan sende noe i en annens navn: betalinger, meldinger, gaver, venneforespørsler,
--     chat, kartchat, quizsvar, straffeøvingssvar, utkastelser fra villaen og jukselogg
--     må ha avsender = den som er logget inn. Ingen kan endre eller slette andres meldinger,
--     bortsett fra mottakeren, som kan slette det som er sendt til hen.
--  4. Bare admin kan skrive i det som styrer andre spillere: kunngjøringer (bc), teleport (tp),
--     fjerning av stempler, låste plagg, fjernede drager (mtgone), faste påminnelser,
--     straffeøvinger (drill, unpen), quiz sendt til spillere, felles quiz (lq/cur),
--     gjenoppretting (restore, trash) og global/.
--     Unntak: en spiller kan legge spørsmål fra admins faste påminnelse i sin egen quiz-kø.
--  5. Ingen kan lagre urimelige tall: mer enn 2 000 000 mynter eller 1 000 000 XP
--     (heller ikke som tekst, f.eks. "99999999").
--  6. Ingen kan slette eller endre sikkerhetskopier (bk/...) eller jukseloggen (cheat/...).
--  7. Alle avviste forsøk og alle store hopp i mynter/XP logges i tabellen pm_audit,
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
revoke all on public.pm_audit from anon, authenticated;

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
    when p ~ '^(profiles|stats|prog|inv|fx|lbhide|villareq|villaown|repair|caslost|dev)/[^/]+$' then split_part(p, '/', 2)
    when p ~ '^bk/[^/]+/' then split_part(p, '/', 2)
    when p ~ '^lq/[^/]+/(a|p)/[^/]+$' then split_part(p, '/', 4)
    else null end
$$;

-- Reglene for felles stier. Svarer null hvis det er lov, ellers grunnen.
-- me = den som er logget inn, op = INSERT/UPDATE/DELETE, d = nye data, od = gamle data.
create or replace function public.pm_rule(me text, op text, p text, d jsonb, od jsonb) returns text
language plpgsql stable security definer set search_path = public as $$
declare
  s text[] := string_to_array(p, '/');
  c text := s[1];
  rc jsonb;
  maxrw numeric;
begin
  -- jukselogg: ingen sletting eller endring, og bare i eget navn
  if c = 'cheat' then
    if op <> 'INSERT' then return 'prøvde å endre eller slette jukseloggen'; end if;
    if d->>'by' is distinct from me then return 'skrev i jukseloggen i en annens navn'; end if;
    return null;
  end if;

  -- egen quiz-kø: spørsmål fra admins faste påminnelse (app.js) og sletting av besvarte spørsmål
  if c = 'quiz' and s[2] = me then
    if op = 'DELETE' then return null; end if;
    if op = 'INSERT' and s[3] = 'q' then
      select x.data into rc from public.docs x where x.path = 'remind/cfg';
      if rc is not null and d->>'from' = rc->>'by' and public.pm_is_admin(rc->>'by') then
        select greatest(25, public.pm_num(rc->'rw'), coalesce(max(public.pm_num(e->'rw')), 0)) into maxrw
          from jsonb_array_elements(case when jsonb_typeof(rc->'list') = 'array' then rc->'list' else '[]'::jsonb end) e;
        if public.pm_num(d->'rw') <= maxrw then return null; end if;
      end if;
    end if;
    return 'la inn quiz til seg selv';
  end if;

  -- det som mottakeren selv kan slette (men ikke lage)
  if c in ('unpen') and s[2] = me and op = 'DELETE' then return null; end if;

  -- bare admin
  if c in ('global','bc','tp','unshame','uncheat','jvok','cllock','mtgone','remind',
           'drill','unpen','quiz','restore','trash','nameok')
     or (c = 'lq' and coalesce(s[3], '') not in ('a','p')) then
    return 'bare admin kan skrive i ' || c;
  end if;

  -- meldinger med avsender i feltet "from"; mottakeren står i stien (pay/<mottaker>/...)
  if c in ('pay','inbox','yeet','burn','gifts') then
    if op = 'DELETE' then
      if s[2] = me or od->>'from' = me then return null; end if;
      return 'slettet andres melding';
    end if;
    -- mottakeren merker en melding/gave som mottatt: bare feltene got og res kan endres, resten må være likt
    if op = 'UPDATE' and s[2] = me and od is not null
       and (d - 'got' - 'res') = (od - 'got' - 'res') then return null; end if;
    if d->>'from' is distinct from me then return 'sendte i en annens navn'; end if;
    if op = 'UPDATE' and od->>'from' is distinct from me then return 'endret andres melding'; end if;
    return null;
  end if;

  -- privat chat: chats/<a~b>/m/...
  if c = 'chats' then
    if not (me = any(string_to_array(coalesce(s[2], ''), '~'))) then return 'skrev i andres chat'; end if;
    if op = 'DELETE' then return null; end if;
    if d->>'from' is distinct from me then return 'sendte i en annens navn'; end if;
    if op = 'UPDATE' and od->>'from' is distinct from me then return 'endret andres melding'; end if;
    return null;
  end if;

  -- kartchat
  if c = 'mchat' then
    if op <> 'INSERT' and od->>'uid' is distinct from me then return 'endret andres kartchat'; end if;
    if op <> 'DELETE' and d->>'uid' is distinct from me then return 'sendte i en annens navn'; end if;
    return null;
  end if;

  -- venneforespørsel: freq/<mottaker>/r/<avsender>
  -- forespørsel om navnebytte: bare i eget navn
  if c = 'namereq' then
    if s[2] = me then return null; end if;
    return 'navnebytte i en annens navn';
  end if;

  if c = 'freq' then
    if s[4] = me or (op = 'DELETE' and s[2] = me) then return null; end if;
    return 'venneforespørsel i en annens navn';
  end if;

  -- utkastelse fra villaen: villakick/<den som kastes ut>/k/<eier>
  if c = 'villakick' then
    if op = 'DELETE' and s[2] = me then return null; end if;
    if s[4] = me and (op = 'DELETE' or d->>'by' = me) then return null; end if;
    return 'utkastelse i en annens navn';
  end if;

  -- quizsvar: quizres/<admin>/r/<id> med by = spilleren
  if c = 'quizres' then
    if op = 'DELETE' then
      if s[2] = me or od->>'by' = me then return null; end if;
      return 'slettet andres quizsvar';
    end if;
    if d->>'by' is distinct from me then return 'quizsvar i en annens navn'; end if;
    if op = 'UPDATE' and od->>'by' is distinct from me then return 'endret andres quizsvar'; end if;
    return null;
  end if;

  -- svar på straffeøving: drillres/<admin>/r/<øving>_<spiller>
  if c = 'drillres' then
    if op = 'DELETE' then
      if s[2] = me then return null; end if;
      return 'slettet andres øvingssvar';
    end if;
    if right(coalesce(s[4], ''), length(me) + 1) <> '_' || me then return 'øvingssvar i en annens navn'; end if;
    if d ? 'by' and d->>'by' is distinct from me then return 'øvingssvar i en annens navn'; end if;
    return null;
  end if;

  return null;
end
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
  why text;
  op text := tg_op;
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
    why := case
      when p like 'bk/%' then 'avvist sletting av sikkerhetskopi'
      when p in ('config/admins','global/admins') then 'prøvde å slette adminlisten'
      when own is not null and own <> me then 'prøvde å slette en annen spillers data'
      else public.pm_rule(me, 'DELETE', p, null, coalesce(old.data, '{}'::jsonb)) end;
    if why is not null then
      insert into public.pm_audit(op, path, why, old_data) values ('DELETE', p, why, old.data);
      return null;
    end if;
    return old;
  end if;

  p := new.path;
  d := coalesce(new.data, '{}'::jsonb);
  if tg_op = 'UPDATE' then
    od := coalesce(old.data, '{}'::jsonb);
  else
    -- upsert (lagre over et dokument som finnes): vurderes som en endring av det gamle
    select coalesce(x.data, '{}'::jsonb) into od from public.docs x where x.path = p;
    if found then op := 'UPDATE'; end if;
  end if;
  own := public.pm_owner_of(p);

  if tg_op = 'UPDATE' and old.path is distinct from new.path then
    insert into public.pm_audit(op, path, why) values (tg_op, old.path, 'prøvde å flytte et dokument');
    return null;
  end if;

  if p in ('config/admins','global/admins') then
    insert into public.pm_audit(op, path, why, new_data) values (tg_op, p, 'prøvde å endre adminlisten', d);
    return null;
  end if;

  if own is not null and own <> me then
    insert into public.pm_audit(op, path, why) values (tg_op, p, 'prøvde å skrive i en annen spillers data');
    return null;
  end if;

  why := public.pm_rule(me, op, p, d, od);
  if why is not null then
    insert into public.pm_audit(op, path, why, new_data) values (op, p, why, d);
    return null;
  end if;

  -- ingen nye dokumenter i en admins navn (gaver, tilbakestillinger o.l.) utenom unntakene i pm_rule
  if not (p like 'quiz/' || me || '/q/%') then
    foreach claimed in array array[d->>'from', d->>'by'] loop
      if claimed is not null and claimed <> me and public.pm_is_admin(claimed)
         and not (op = 'UPDATE' and (od->>'from' = claimed or od->>'by' = claimed)) then
        insert into public.pm_audit(op, path, why, new_data) values (tg_op, p, 'utga seg for å være admin', d);
        return null;
      end if;
    end loop;
  end if;

  if p ~ '^data/users/[^/]+/state$' or p ~ '^(profiles|stats|prog)/[^/]+$' then
    -- mynter/XP lagret som tekst ("99999999") ville sluppet forbi grensen under
    if coalesce(jsonb_typeof(d->'coins'), 'null') not in ('number','null')
       or coalesce(jsonb_typeof(d->'xp'), 'null') not in ('number','null') then
      insert into public.pm_audit(op, path, why, new_data)
        values (op, p, 'mynter/XP lagret som tekst', jsonb_build_object('coins', d->'coins', 'xp', d->'xp'));
      return null;
    end if;
    if public.pm_num(d->'coins') > 2000000 or public.pm_num(d->'xp') > 1000000 then
      insert into public.pm_audit(op, path, why, new_data)
        values (tg_op, p, 'urimelige tall: ' || public.pm_num(d->'coins') || ' mynter, ' || public.pm_num(d->'xp') || ' XP',
                jsonb_build_object('coins', d->'coins', 'xp', d->'xp'));
      return null;
    end if;
    if op = 'UPDATE' and p ~ '^data/users/[^/]+/state$' then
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

-- Bare triggeren skal kunne bruke disse funksjonene
revoke execute on function public.pm_rule(text, text, text, jsonb, jsonb) from public, anon, authenticated;
revoke execute on function public.pm_guard() from public, anon, authenticated;

drop trigger if exists pm_guard_trg on public.docs;
create trigger pm_guard_trg
  before insert or update or delete on public.docs
  for each row execute function public.pm_guard();

-- Se hva som er stoppet:
--   select at, uid, op, path, why from public.pm_audit order by at desc limit 100;
