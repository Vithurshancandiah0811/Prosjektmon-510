-- Prosjektmon: betalingsvakt i databasen (mynter som sendes mellom spillere)
-- Kjøres etter myntvakt.sql. Kan kjøres på nytt. Angres med supabase/betalingsvakt-angre.sql.
--
-- Hull som tettes: en spiller kunne sende betalinger (pay/<mottaker>/p/...) uten å ha myntene,
-- eller uten at myntene ble trukket, og mottakeren fikk beløpet lagt til myntvakt-kvoten.
-- Med to kontoer ga det ubegrenset med mynter.
--
-- Slik virker den (gjelder alle som ikke er admin):
--  * En betaling kan bare sendes hvis avsenderen faktisk har myntene (det som er lagret, minus
--    det hen allerede skylder) eller nettopp har trukket dem (de siste 2 minuttene).
--  * Beløpet føres som gjeld til avsenderen er trukket i den lagrede fremgangen. Prøver avsenderen
--    å beholde myntene, regnes det som juks og myntvakten setter dem ned.
--  * Å sende en betaling tilbake (avslå) går bare med en betaling man faktisk har fått fra den
--    personen, og gir ikke mottakeren noe ekstra.
--  * Kontoer som er under 24 timer gamle eller har under 30 svar, kan ikke sende mynter.
--  * Mynter og XP i stats/<spiller> kan ikke være høyere enn i den lagrede fremgangen.

alter table public.pm_wallet add column if not exists out numeric not null default 0;   -- skylder (betalt, ikke trukket ennå)
alter table public.pm_wallet add column if not exists paid numeric not null default 0;  -- nettopp trukket, ikke sendt ennå
alter table public.pm_wallet add column if not exists paid_at timestamptz;

create table if not exists public.pm_paypend(
  id bigserial primary key,
  rcv text not null,
  snd text not null,
  amt numeric not null,
  at timestamptz not null default now()
);
alter table public.pm_paypend enable row level security;
revoke all on public.pm_paypend from anon, authenticated;

create or replace function public.pm_pay() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  me text := auth.uid()::text;
  s text[] := string_to_array(new.path, '/');
  k text := coalesce(new.data->>'kind', '');
  a numeric := floor(public.pm_num(new.data->'amt'));
  w public.pm_wallet%rowtype;
  pv numeric; use numeric; rest numeric; sc numeric;
  pid bigint;
begin
  if me is null or public.pm_mv_admin(me) then return new; end if;
  if new.path !~ '^pay/[^/]+/p/' or k not in ('send', 'back') then return new; end if;
  if exists(select 1 from public.docs x where x.path = new.path) then return new; end if;  -- bare nye betalinger
  -- nye kontoer kan ikke sende mynter (ellers kan man lage mange kontoer og samle myntene på én)
  if k = 'send' and (exists(select 1 from auth.users u where u.id::text = me and u.created_at > now() - interval '24 hours')
       or coalesce((select public.pm_tpsum(x.data->'tp', 'n') from public.docs x where x.path = 'data/users/' || me || '/state'), 0) < 30) then
    insert into public.pm_audit(op, path, why, new_data) values (tg_op, new.path, 'betalingsvakt: ny konto eller under 30 svar kan ikke sende mynter', new.data);
    return null;
  end if;
  if a < 1 or a > 10000 then
    insert into public.pm_audit(op, path, why, new_data) values (tg_op, new.path, 'betalingsvakt: ugyldig beløp', new.data);
    return null;
  end if;

  -- tilbakebetaling av en betaling man har fått fra den personen
  if k = 'back' then
    select id into pid from public.pm_paypend
      where rcv = me and snd = s[2] and amt >= a and at > now() - interval '2 days'
      order by at limit 1 for update;
    if found then
      delete from public.pm_paypend where id = pid;
      update public.pm_wallet set c = greatest(0, c - a) where uid = me;
      return new;
    end if;
  end if;

  select * into w from public.pm_wallet where uid = me for update;
  if not found then
    insert into public.pm_wallet(uid, at) values (me, now()) returning * into w;
  end if;
  pv := case when w.paid_at is not null and w.paid_at > now() - interval '2 minutes' then w.paid else 0 end;
  use := least(pv, a); rest := a - use;
  if rest > 0 then
    select public.pm_num(x.data->'coins') into sc from public.docs x where x.path = 'data/users/' || me || '/state';
    if coalesce(sc, 0) - w.out < rest then
      insert into public.pm_audit(op, path, why, new_data)
        values (tg_op, new.path, 'betalingsvakt: sendte ' || a || ' mynter uten å ha dem (har ' || coalesce(sc, 0) || ', skylder ' || w.out || ')', new.data);
      return null;
    end if;
  end if;
  update public.pm_wallet set paid = pv - use, out = out + rest where uid = me;
  return new;
end
$$;

drop trigger if exists pm_pay_trg on public.docs;
create trigger pm_pay_trg
  before insert on public.docs
  for each row execute function public.pm_pay();
revoke execute on function public.pm_pay() from public, anon, authenticated;

-- mottakeren henter en betaling: beløpet legges til kvoten, og huskes så den kan sendes tilbake
create or replace function public.pm_mynt_pay() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  me text := auth.uid()::text;
  a numeric;
begin
  if me is null then return old; end if;
  if old.path ~ ('^pay/' || me || '/p/') and coalesce(old.data->>'from', '') not in ('', me)
     and coalesce(old.data->>'kind', '') in ('send', 'back') then
    a := greatest(0, least(10000, floor(public.pm_mv_num(old.data->'amt'))));
    if a > 0 then
      insert into public.pm_wallet(uid, c, x, at) values (me, 2500 + a, 2500, now())
      on conflict (uid) do update set c = public.pm_wallet.c + a;
      if old.data->>'kind' = 'send' then
        insert into public.pm_paypend(rcv, snd, amt) values (me, old.data->>'from', a);
      end if;
    end if;
  end if;
  return old;
end
$$;
revoke execute on function public.pm_mynt_pay() from public, anon, authenticated;
