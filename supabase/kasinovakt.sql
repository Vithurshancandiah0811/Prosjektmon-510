-- Prosjektmon: kasinovakt (kortene stokkes og deles ut i databasen)
-- Kjøres etter myntvakt.sql og betalingsvakt.sql. Kan kjøres på nytt. Angres med supabase/kasinovakt-angre.sql.
--
-- Hvorfor: kasinoet trakk kortene i appen, så databasen kunne ikke vite om en gevinst var ekte.
-- Myntvakten stoppet derfor store gevinster (en ærlig all in på 8000 ble satt ned).
--
-- Slik virker det:
--  * Appen spør databasen (pm_casino) om kortene. Databasen stokker, deler ut og regner ut gevinsten.
--  * Innsatsen føres som gjeld (som en betaling til huset) til den er trukket i den lagrede fremgangen.
--  * Gevinsten legges nøyaktig til myntvaktens kvote, så den lagres uten å bli satt ned.
--  * Juks med falske gevinster stoppes som før, fordi bare gevinster databasen selv har gitt, godkjennes.

create table if not exists public.pm_cas(
  uid text primary key,
  g text not null,
  deck int[] not null default '{}',
  st jsonb not null default '{}',
  at timestamptz not null default now()
);
alter table public.pm_cas enable row level security;
revoke all on public.pm_cas from anon, authenticated;

-- ny kortstokk (n stokker), kort 0..51: verdi = k % 13 + 2 (14 = ess), farge = k / 13
create or replace function public.pm_cas_shoe(n int) returns int[]
language sql volatile as $$
  select array_agg(k % 52 order by random()) from generate_series(0, 52 * n - 1) k
$$;

-- blackjack-verdi for en hånd
create or replace function public.pm_cas_bj(cs int[]) returns int
language plpgsql immutable as $$
declare v int := 0; a int := 0; c int; r int;
begin
  foreach c in array coalesce(cs, '{}'::int[]) loop
    r := c % 13 + 2;
    v := v + case when r between 11 and 13 then 10 when r = 14 then 11 else r end;
    if r = 14 then a := a + 1; end if;
  end loop;
  while v > 21 and a > 0 loop v := v - 10; a := a - 1; end loop;
  return v;
end $$;

-- pokerhånd med fem kort, som en sammenlignbar liste (samme regler som appen)
create or replace function public.pm_cas_ev5(cs int[]) returns int[]
language plpgsql immutable as $$
declare rs int[]; u int[]; g int[]; fl boolean; st int := 0; c int; cnt int[]; i int;
begin
  select array_agg(x % 13 + 2 order by x % 13 desc) into rs from unnest(cs) x;
  fl := (select count(distinct x / 13) = 1 from unnest(cs) x);
  select array_agg(r order by r desc) into u from (select distinct unnest(rs) r) q;
  if array_length(u, 1) = 5 then
    if u[1] - u[5] = 4 then st := u[1]; elsif u[1] = 14 and u[2] = 5 then st := 5; end if;
  end if;
  -- grupper: (antall, verdi) sortert på antall og verdi
  select array_agg(r order by n desc, r desc), array_agg(n order by n desc, r desc) into g, cnt
    from (select r, count(*)::int n from unnest(rs) r group by r) q;
  if st > 0 and fl then return array[8, st]; end if;
  if cnt[1] = 4 then return array[7, g[1], g[2]]; end if;
  if cnt[1] = 3 and cnt[2] = 2 then return array[6, g[1], g[2]]; end if;
  if fl then return array[5] || rs; end if;
  if st > 0 then return array[4, st]; end if;
  if cnt[1] = 3 then return array[3] || g; end if;
  if cnt[1] = 2 and cnt[2] = 2 then return array[2] || g; end if;
  if cnt[1] = 2 then return array[1] || g; end if;
  return array[0] || rs;
end $$;

-- beste fem av sju kort
create or replace function public.pm_cas_best7(cs int[]) returns int[]
language plpgsql immutable as $$
declare b int[]; h int[]; a int; c int;
begin
  for a in 1..7 loop for c in a + 1..7 loop
    h := public.pm_cas_ev5((select array_agg(cs[i] order by i) from generate_series(1, 7) i where i <> a and i <> c));
    if b is null or h > b then b := h; end if;
  end loop; end loop;
  return b;
end $$;

-- innsatsen: må finnes i den lagrede fremgangen (minus gjeld), eller nettopp være trukket.
-- føres som gjeld til den er trukket. Svarer false hvis spilleren ikke har myntene.
create or replace function public.pm_cas_take(me text, a numeric) returns boolean
language plpgsql security definer set search_path = public as $$
declare w public.pm_wallet%rowtype; pv numeric; use numeric; rest numeric; sc numeric;
begin
  if a <= 0 then return true; end if;
  -- admin: myntvakten sjekker ikke admin, så gjeld ville aldri blitt gjort opp. Bare sjekk at myntene finnes.
  if public.pm_mv_admin(me) then
    select public.pm_num(x.data->'coins') into sc from public.docs x where x.path = 'data/users/' || me || '/state';
    return coalesce(sc, 0) >= a;
  end if;
  select * into w from public.pm_wallet where uid = me for update;
  if not found then insert into public.pm_wallet(uid, at) values (me, now()) returning * into w; end if;
  pv := case when w.paid_at is not null and w.paid_at > now() - interval '2 minutes' then w.paid else 0 end;
  use := least(pv, a); rest := a - use;
  if rest > 0 then
    select public.pm_num(x.data->'coins') into sc from public.docs x where x.path = 'data/users/' || me || '/state';
    if coalesce(sc, 0) - w.out < rest then return false; end if;
  end if;
  update public.pm_wallet set paid = pv - use, out = out + rest where uid = me;
  return true;
end $$;

-- gevinsten legges til kvoten, så den lagres uten å bli satt ned
create or replace function public.pm_cas_win(me text, a numeric) returns void
language plpgsql security definer set search_path = public as $$
begin
  if a <= 0 then return; end if;
  insert into public.pm_wallet(uid, c, x, at) values (me, 1000 + a, 2500, now())
  on conflict (uid) do update set c = public.pm_wallet.c + a;
end $$;

-- spillet. g: bj (blackjack), pk (poker), sl (spilleautomat). a: handling. bet: innsats/ante.
create or replace function public.pm_casino(p_g text, p_a text, p_bet numeric default 0) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare
  me text := auth.uid()::text;
  r public.pm_cas%rowtype;
  s jsonb; d int[]; p int[]; dl int[]; b int[]; bet numeric; win numeric := 0; pv int; dv int;
  ph int[]; dh int[]; q boolean; ap int; sy text[] := array['🍒','🍋','🍔','💎','🏆','7️⃣']; wt int[] := array[30,25,20,12,8,5];
  pay int[] := array[5,8,10,20,40,77]; res int[] := '{}'; t numeric; k int; m int := 0; sc numeric;
begin
  if me is null then raise exception 'Ikke logget inn'; end if;
  bet := floor(coalesce(p_bet, 0));

  -- spilleautomaten: ett spinn
  if p_g = 'sl' then
    if p_a <> 'spin' or bet not in (10, 50, 100) then raise exception 'Ugyldig spinn'; end if;
    if not public.pm_cas_take(me, bet) then raise exception 'Ikke nok mynter'; end if;
    for i in 1..3 loop
      t := random() * 100; k := 1;
      while k < 6 and t >= wt[k] loop t := t - wt[k]; k := k + 1; end loop;
      res := res || k;
    end loop;
    if res[1] = res[2] and res[2] = res[3] then m := pay[res[1]];
    elsif (select count(*) from unnest(res) x where x = 1) = 2 then m := 2; end if;
    win := bet * m;
    perform public.pm_cas_win(me, win);
    return jsonb_build_object('res', (select jsonb_agg(sy[x]) from unnest(res) x), 'win', win);
  end if;

  if p_g not in ('bj', 'pk') then raise exception 'Ukjent spill'; end if;
  select * into r from public.pm_cas where uid = me for update;

  -- ny runde
  if p_a = 'deal' then
    if p_g = 'bj' then
      if bet < 10 then raise exception 'Minst 10 mynter'; end if;
      -- valgfri innsats: ingen øvre grense, men man må ha myntene (sjekkes i pm_cas_take)
    else
      if bet < 10 or bet > 250 then raise exception 'Ante må være 10 til 250'; end if;
    end if;
    if not public.pm_cas_take(me, bet) then raise exception 'Ikke nok mynter'; end if;
    d := case when p_g = 'bj' and r.uid is not null and r.g = 'bj' and coalesce(array_length(r.deck, 1), 0) >= 20 then r.deck
              else public.pm_cas_shoe(case when p_g = 'bj' then 4 else 1 end) end;
    p := array[d[1], d[2]]; dl := array[d[3], d[4]];
    if p_g = 'bj' then
      d := d[5:];
      s := jsonb_build_object('bet', bet, 'p', to_jsonb(p), 'd', to_jsonb(dl), 'done', false);
      pv := public.pm_cas_bj(p); dv := public.pm_cas_bj(dl);
      if pv = 21 or dv = 21 then
        win := case when pv = 21 and dv = 21 then bet when pv = 21 then floor(bet * 2.5) else 0 end;
        s := s || jsonb_build_object('done', true, 'win', win);
      end if;
    else
      b := array[d[5], d[6], d[7]]; d := d[8:];
      s := jsonb_build_object('bet', bet, 'p', to_jsonb(p), 'd', to_jsonb(dl), 'b', to_jsonb(b), 'done', false);
    end if;
  else
    if r.uid is null or r.g <> p_g or coalesce((r.st->>'done')::boolean, true) then raise exception 'Ingen runde i gang'; end if;
    s := r.st; d := r.deck; bet := public.pm_num(s->'bet');
    select array_agg(x::int) into p from jsonb_array_elements_text(s->'p') x;
    select array_agg(x::int) into dl from jsonb_array_elements_text(s->'d') x;

    if p_g = 'bj' then
      if p_a = 'dbl' then
        if array_length(p, 1) <> 2 then raise exception 'Kan bare doble på to kort'; end if;
        if not public.pm_cas_take(me, bet) then raise exception 'Ikke nok mynter'; end if;
        bet := bet * 2; p := p || d[1]; d := d[2:];
      elsif p_a = 'hit' then
        p := p || d[1]; d := d[2:];
      elsif p_a <> 'stand' then raise exception 'Ugyldig handling';
      end if;
      pv := public.pm_cas_bj(p);
      if pv > 21 then
        s := s || jsonb_build_object('done', true, 'win', 0);
      elsif p_a in ('stand', 'dbl') or pv = 21 then
        while public.pm_cas_bj(dl) < 17 loop dl := dl || d[1]; d := d[2:]; end loop;
        dv := public.pm_cas_bj(dl);
        win := case when dv > 21 or pv > dv then bet * 2 when pv = dv then bet else 0 end;
        s := s || jsonb_build_object('done', true, 'win', win);
      end if;
      s := s || jsonb_build_object('bet', bet, 'p', to_jsonb(p), 'd', to_jsonb(dl));
    else
      select array_agg(x::int) into b from jsonb_array_elements_text(s->'b') x;
      if p_a = 'fold' then
        b := b || d[1] || d[2]; d := d[3:];
        s := s || jsonb_build_object('done', true, 'win', 0, 'b', to_jsonb(b), 'fold', true);
      elsif p_a = 'call' then
        if not public.pm_cas_take(me, bet * 2) then raise exception 'Ikke nok mynter'; end if;
        b := b || d[1] || d[2]; d := d[3:];
        ph := public.pm_cas_best7(p || b); dh := public.pm_cas_best7(dl || b);
        q := dh[1] >= 2 or (dh[1] = 1 and dh[2] >= 4);
        ap := case when ph[1] = 8 and ph[2] = 14 then 100 when ph[1] = 8 then 20 when ph[1] = 7 then 10 when ph[1] = 6 then 3 when ph[1] = 5 then 2 else 1 end;
        if not q then win := bet + bet * ap + bet * 2;
        elsif ph > dh then win := bet + bet * ap + bet * 4;
        elsif ph = dh then win := bet * 3;
        else win := 0; end if;
        s := s || jsonb_build_object('done', true, 'win', win, 'b', to_jsonb(b));
      else raise exception 'Ugyldig handling';
      end if;
    end if;
  end if;

  if coalesce((s->>'done')::boolean, false) then perform public.pm_cas_win(me, public.pm_num(s->'win')); end if;
  insert into public.pm_cas(uid, g, deck, st, at) values (me, p_g, d, s, now())
  on conflict (uid) do update set g = excluded.g, deck = excluded.deck, st = excluded.st, at = now();
  -- dealerens skjulte kort vises ikke før runden er ferdig
  if not coalesce((s->>'done')::boolean, false) then
    s := s || jsonb_build_object('d', case when p_g = 'bj' then jsonb_build_array(s->'d'->0) else '[]'::jsonb end);
  end if;
  return s;
end $$;

revoke execute on function public.pm_casino(text, text, numeric) from public, anon;
grant execute on function public.pm_casino(text, text, numeric) to authenticated;
revoke execute on function public.pm_cas_take(text, numeric) from public, anon, authenticated;
revoke execute on function public.pm_cas_win(text, numeric) from public, anon, authenticated;

-- myntvakten: mynter som betaler gjeld (innsats eller betaling) kan ikke vinnes tilbake gratis
-- (endringen ligger i myntvakt.sql: w.hw senkes like mye som gjelden som betales)
