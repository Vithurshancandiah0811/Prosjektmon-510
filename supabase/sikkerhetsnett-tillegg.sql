-- Prosjektmon: tillegg til sikkerhetsnettet (kjøres etter sikkerhetsnett.sql og myntvakt.sql).
-- Kan kjøres på nytt. Angres med supabase/sikkerhetsnett-tillegg-angre.sql.
--
--  1. Private chatter kan bare leses av de to som chatter, og av admin.
--  2. Topplisten: ingen kan gi seg selv poeng. Poengjustering (pa) kan bare endres rett etter
--     en gave eller tilbakestilling fra admin, og antall svar (an/aok) kan bare øke i et
--     menneskelig tempo (1 svar per 2. sekund + 40, høyst 1 500 om gangen).
--  3. Navn: ingen som ikke er admin kan ta navnet til en admin. Etter første navnebytte
--     må admin godkjenne hvert nye bytte (nameok/<spiller>). Ellers beholdes det gamle navnet.
--  4. Overføringsloggen (txlog) kan ikke endres eller slettes, og bare skrives i eget navn.
--  5. Ingen kan slippe seg selv inn i villaen (villaok/<seg selv>) eller skrive gjestelisten
--     (vip) i en annens navn.
--  7. Juksestempel og klovnestempel fra admin kan ikke fjernes av spilleren selv.
--  8. I online-arenaen kan man bare skrive sine egne svar og sin egen plass.
--  6. Appen får ikke lenger rettigheter den ikke trenger (TRUNCATE, interne funksjoner,
--     interne tabeller).

-- 1. lesing av private chatter
drop policy if exists docs_read on public.docs;
create policy docs_read on public.docs for select to authenticated using (
  ((parent <> 'prog') or (id = auth.uid()::text) or public.is_owner())
  and (path not like 'chats/%'
       or auth.uid()::text = any(string_to_array(split_part(path, '/', 2), '~'))
       or public.pm_is_admin(auth.uid()::text))
);

-- 4 og 5: utvidet pm_rule via en egen funksjon som pm_guard kaller i tillegg
create or replace function public.pm_rule2(me text, op text, p text, d jsonb, od jsonb) returns text
language plpgsql stable security definer set search_path = public as $$
declare
  s text[] := string_to_array(p, '/');
  c text := s[1];
begin
  if c = 'txlog' then
    if op <> 'INSERT' then return 'prøvde å endre eller slette overføringsloggen'; end if;
    if coalesce(d->>'from', '') <> me then return 'overføringslogg i en annens navn'; end if;
    return null;
  end if;
  if c = 'villaok' then
    if op = 'DELETE' and s[2] = me then return null; end if;
    if s[2] = me then return 'slapp seg selv inn i villaen'; end if;
    if not exists(select 1 from public.docs x where x.path = 'villaown/' || me) then
      return 'svarte på villadøra uten å være eier';
    end if;
    return null;
  end if;
  -- online-arena: svar og spillerdata bare i eget navn
  if c = 'rooms' and coalesce(s[3], '') in ('a', 'p') and s[4] is not null and s[4] <> me then
    return 'skrev i en annens plass i online-arenaen';
  end if;
  if c = 'vip' then
    if op = 'DELETE' then return 'slettet gjestelisten'; end if;
    if d->>'by' is distinct from me then return 'gjesteliste i en annens navn'; end if;
    return null;
  end if;
  return null;
end
$$;

create or replace function public.pm_guard2() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  me text := auth.uid()::text;
  p text; d jsonb; od jsonb; why text; op text := tg_op;
begin
  if me is null or public.pm_is_admin(me) then
    if tg_op = 'DELETE' then return old; end if;
    return new;
  end if;
  if tg_op = 'DELETE' then
    why := public.pm_rule2(me, 'DELETE', old.path, null, coalesce(old.data, '{}'::jsonb));
    if why is not null then
      insert into public.pm_audit(op, path, why, old_data) values ('DELETE', old.path, why, old.data);
      return null;
    end if;
    return old;
  end if;
  p := new.path; d := coalesce(new.data, '{}'::jsonb);
  if tg_op = 'UPDATE' then od := coalesce(old.data, '{}'::jsonb);
  else
    select coalesce(x.data, '{}'::jsonb) into od from public.docs x where x.path = p;
    if found then op := 'UPDATE'; end if;
  end if;
  why := public.pm_rule2(me, op, p, d, od);
  if why is not null then
    insert into public.pm_audit(op, path, why, new_data) values (op, p, why, d);
    return null;
  end if;
  return new;
end
$$;

drop trigger if exists pm_guard2_trg on public.docs;
create trigger pm_guard2_trg
  before insert or update or delete on public.docs
  for each row execute function public.pm_guard2();

-- 2 og 3: profilen (topplisten og navnet)
create table if not exists public.pm_names(
  uid text primary key,
  n int not null default 0,        -- antall navnebytter
  ok_at numeric not null default 0 -- siste godkjenning fra admin som er brukt
);
alter table public.pm_names enable row level security;

create or replace function public.pm_prof() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  me text := auth.uid()::text;
  d jsonb; od jsonb;
  free boolean;
  secs numeric; lim numeric;
  oan numeric; nan numeric; oaok numeric; naok numeric;
  onm text; nnm text;
  nm public.pm_names%rowtype;
  ok jsonb;
  why text := '';
begin
  if me is null or public.pm_is_admin(me) then return new; end if;
  if new.path <> 'profiles/' || me then return new; end if;
  d := coalesce(new.data, '{}'::jsonb);
  nnm := btrim(coalesce(d->>'name', ''));

  -- ingen kan ta navnet til en admin
  if nnm <> '' and exists(
       select 1 from public.docs x
       where x.path like 'profiles/%' and x.path <> new.path
         and lower(btrim(coalesce(x.data->>'name', ''))) = lower(nnm)
         and public.pm_is_admin(split_part(x.path, '/', 2))) then
    why := why || 'tok navnet til en admin (' || nnm || '); ';
    if tg_op = 'UPDATE' and coalesce(old.data->>'name', '') <> '' then
      d := jsonb_set(d, '{name}', old.data->'name');
    else
      d := jsonb_set(d, '{name}', to_jsonb('Trener'::text));
    end if;
    nnm := btrim(coalesce(d->>'name', ''));
  end if;

  -- mynter og XP i profilen skal være det samme som i den lagrede fremgangen (myntvakten passer på den)
  select x.data into ok from public.docs x where x.path = 'data/users/' || me || '/state';
  if ok is not null then
    -- antall svar på topplisten kan ikke være flere enn i fremgangen (verdivakten passer på den)
    if public.pm_num(d->'an') > public.pm_tpsum(ok->'tp', 'n') then d := jsonb_set(d, '{an}', to_jsonb(public.pm_tpsum(ok->'tp', 'n'))); new.data := d; end if;
    if public.pm_num(d->'aok') > least(public.pm_num(d->'an'), public.pm_tpsum(ok->'tp', 'ok')) then d := jsonb_set(d, '{aok}', to_jsonb(least(public.pm_num(d->'an'), public.pm_tpsum(ok->'tp', 'ok')))); new.data := d; end if;
    if public.pm_num(d->'mons') > jsonb_array_length(case when jsonb_typeof(ok->'mons') = 'array' then ok->'mons' else '[]'::jsonb end) then
      d := jsonb_set(d, '{mons}', to_jsonb(jsonb_array_length(case when jsonb_typeof(ok->'mons') = 'array' then ok->'mons' else '[]'::jsonb end))); new.data := d;
    end if;
    -- partnerens nivå kan ikke være høyere enn det sterkeste monsteret i fremgangen (og aldri over 50)
    if public.pm_num(d->'lv') > least(50, greatest(1, coalesce((select max(public.pm_num(m->'lv')) from jsonb_array_elements(case when jsonb_typeof(ok->'mons') = 'array' then ok->'mons' else '[]'::jsonb end) m), 1))) then
      d := jsonb_set(d, '{lv}', to_jsonb(least(50, greatest(1, coalesce((select max(public.pm_num(m->'lv')) from jsonb_array_elements(case when jsonb_typeof(ok->'mons') = 'array' then ok->'mons' else '[]'::jsonb end) m), 1))))); new.data := d;
    end if;
    if public.pm_num(d->'coins') > public.pm_num(ok->'coins') then d := jsonb_set(d, '{coins}', coalesce(ok->'coins', '0'::jsonb)); new.data := d; end if;
    if public.pm_num(d->'xp') > public.pm_num(ok->'xp') then d := jsonb_set(d, '{xp}', coalesce(ok->'xp', '0'::jsonb)); new.data := d; end if;
    ok := null;
  end if;

  -- juksestempel og klovnestempel fra admin kan ikke fjernes av spilleren selv
  declare
    stk text; fld text; untl numeric; gat numeric;
  begin
    foreach stk in array array['cheatStamp', 'shame'] loop
      fld := case when stk = 'cheatStamp' then 'cheat' else 'shame' end;
      select public.pm_num(x.data->'at'), public.pm_num(x.data->'at') + greatest(1, coalesce(nullif(public.pm_num(x.data->'n'), 0), 24)) * 3600000
        into gat, untl
        from public.docs x
        where x.path like 'gifts/' || me || '/g/%' and x.data->>'kind' = stk and public.pm_is_admin(x.data->>'from')
          -- ikke stempler admin har angret
          and not exists(select 1 from public.docs ug where ug.path like 'gifts/' || me || '/g/%' and ug.data->>'kind' = 'undo'
                         and ug.data->>'op' = x.data->>'op' and x.data ? 'op' and public.pm_is_admin(ug.data->>'from'))
        order by public.pm_num(x.data->'at') desc limit 1;
      if untl is not null and untl > extract(epoch from now()) * 1000
         and not exists(select 1 from public.docs u where u.path = (case when fld = 'cheat' then 'uncheat/' else 'unshame/' end) || me
                        and public.pm_num(u.data->'at') >= gat)
         and public.pm_num(d->fld) < untl - 600000 then
        d := jsonb_set(d, array[fld], to_jsonb(untl)); new.data := d;
        why := why || 'fjernet ' || fld || '-stempel; ';
      end if;
      untl := null; gat := null;
    end loop;
  end;

  if tg_op = 'INSERT' then
    -- lagring over en profil som finnes: sjekkes når UPDATE-delen kjører
    if not exists(select 1 from public.docs x where x.path = new.path) then
      if public.pm_num(d->'pa') <> 0 then d := d - 'pa'; why := why || 'ny profil med poengjustering; '; end if;
      if public.pm_num(d->'an') > 200 or public.pm_num(d->'aok') > 200 then
        d := jsonb_set(d, '{an}', to_jsonb(least(public.pm_num(d->'an'), 200)));
        d := jsonb_set(d, '{aok}', to_jsonb(least(public.pm_num(d->'aok'), public.pm_num(d->'an'))));
        why := why || 'ny profil med for mange svar; ';
      end if;
    end if;
  else
    od := coalesce(old.data, '{}'::jsonb);
    select (w.free_until is not null and w.free_until > now()) into free from public.pm_wallet w where w.uid = me;
    free := coalesce(free, false);

    if not free then
      -- poengjustering kan bare endres etter gave/tilbakestilling fra admin
      if public.pm_num(d->'pa') is distinct from public.pm_num(od->'pa') then
        why := why || 'pa ' || public.pm_num(od->'pa') || ' -> ' || public.pm_num(d->'pa') || '; ';
        d := case when od ? 'pa' then jsonb_set(d, '{pa}', od->'pa') else d - 'pa' end;
      end if;
      -- antall svar: menneskelig tempo
      secs := greatest(0, extract(epoch from (now() - coalesce(old.updated_at, now()))));
      lim := least(floor(secs / 2) + 40, 1500);
      oan := public.pm_num(od->'an'); nan := public.pm_num(d->'an');
      oaok := public.pm_num(od->'aok'); naok := public.pm_num(d->'aok');
      if nan - oan > lim then
        why := why || 'an ' || oan || ' -> ' || nan || '; ';
        nan := oan + lim; d := jsonb_set(d, '{an}', to_jsonb(nan));
      end if;
      if naok > oaok and naok - oaok > greatest(0, nan - oan) then
        why := why || 'aok ' || oaok || ' -> ' || naok || '; ';
        naok := oaok + greatest(0, nan - oan); d := jsonb_set(d, '{aok}', to_jsonb(naok));
      end if;
      if naok > nan then d := jsonb_set(d, '{aok}', to_jsonb(nan)); end if;
    end if;

    -- navnebytte: første er gratis, deretter må admin godkjenne
    onm := btrim(coalesce(od->>'name', ''));
    if nnm <> '' and onm <> '' and onm <> 'Trener' and nnm <> onm and not free then
      insert into public.pm_names(uid) values (me) on conflict do nothing;
      select * into nm from public.pm_names where uid = me for update;
      select x.data into ok from public.docs x where x.path = 'nameok/' || me;
      if nm.n < 1 then
        update public.pm_names set n = n + 1 where uid = me;
      elsif ok is not null and coalesce((ok->>'ok')::text, '') in ('1', 'true')
            and btrim(coalesce(ok->>'want', '')) = nnm
            and public.pm_is_admin(ok->>'by')
            and public.pm_num(ok->'at') > nm.ok_at then
        update public.pm_names set n = n + 1, ok_at = public.pm_num(ok->'at') where uid = me;
      else
        why := why || 'navnebytte uten lov (' || onm || ' -> ' || nnm || '); ';
        d := jsonb_set(d, '{name}', od->'name');
      end if;
    end if;
  end if;

  if why <> '' then
    insert into public.pm_audit(op, path, why, old_data, new_data)
      values (tg_op, new.path, 'profilvakt: ' || why,
              case when tg_op = 'UPDATE' then jsonb_build_object('name', old.data->'name', 'an', old.data->'an', 'aok', old.data->'aok', 'pa', old.data->'pa') end,
              jsonb_build_object('name', new.data->'name', 'an', new.data->'an', 'aok', new.data->'aok', 'pa', new.data->'pa'));
    new.data := d;
  end if;
  return new;
end
$$;

drop trigger if exists pm_prof_trg on public.docs;
create trigger pm_prof_trg
  before insert or update on public.docs
  for each row execute function public.pm_prof();

-- 6. rettigheter appen ikke trenger
revoke truncate, trigger, references on public.docs from anon, authenticated;
revoke all on public.owners, public.owner_secret, public.pm_wallet, public.pm_audit, public.pm_names from anon;
revoke insert, update, delete, truncate, trigger, references on public.owners from authenticated;
revoke all on public.owner_secret, public.pm_wallet, public.pm_audit, public.pm_names from authenticated;
do $$ begin
  if to_regclass('public.docs_backup_20261206') is not null then
    execute 'revoke all on public.docs_backup_20261206 from anon, authenticated';
  end if;
end $$;
revoke execute on function public.pm_mynt() from public, anon, authenticated;
revoke execute on function public.pm_guard2() from public, anon, authenticated;
revoke execute on function public.pm_rule2(text, text, text, jsonb, jsonb) from public, anon, authenticated;
revoke execute on function public.pm_prof() from public, anon, authenticated;
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
