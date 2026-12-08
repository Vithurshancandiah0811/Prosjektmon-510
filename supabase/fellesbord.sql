-- Prosjektmon: felles blackjack-bord (flere spillere ved samme bord mot dealeren)
-- Kan kjøres på nytt. Krever kasinovakt.sql (pm_cas_shoe, pm_cas_bj, pm_cas_take, pm_cas_win).
-- Angres med: drop function if exists public.pm_bjt(text, text, numeric); drop function if exists public.pm_pkt(text, text, numeric);
--   drop function if exists public.pm_bjt_n(text); drop table if exists public.pm_bjt;
--
-- Slik virker det:
--  * Hvert bord (id, f.eks. «v_e2:j») har én kortstokk og én dealer. Høyst 5 spillere.
--  * Innsats: alle som sitter kan satse. Runden starter når alle har satset, eller 15 sekunder etter første innsats.
--  * Spillerne tar tur. Den som ikke gjør noe på 30 sekunder, står automatisk.
--  * Dealeren trekker til 17. Gevinsten legges til myntkvoten (pm_cas_win), så den lagres uten å bli satt ned.
--  * Dealerens skjulte kort sendes ikke før runden er ferdig.
--  * Den som ikke har vært ved bordet på 45 sekunder, reiser seg (en innsats i en pågående runde spilles ut som «stå»).

create table if not exists public.pm_bjt(
  id text primary key,
  deck int[] not null default '{}',
  dl int[] not null default '{}',
  ph text not null default 'bet',     -- bet, play, done
  rnd int not null default 0,
  turn int not null default 0,
  seats jsonb not null default '[]',  -- [{u, n, bet, p, st, win, seen}]
  bet_at timestamptz,                 -- første innsats i runden
  tat timestamptz not null default now()  -- når fasen/turen sist endret seg
);
alter table public.pm_bjt enable row level security;
-- Ingen policies: bare funksjonen under leser og skriver bordene.

create or replace function public.pm_bjt(p_t text, p_a text, p_bet numeric default 0) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare
  me text := auth.uid()::text;
  t public.pm_bjt%rowtype;
  s jsonb; e jsonb; sts jsonb; i int; n int; mi int := -1; bet numeric;
  p int[]; pv int; dv int; win numeric; nm text; chg boolean;
begin
  if me is null then raise exception 'Ikke logget inn'; end if;
  if p_t is null or p_t !~ '^[a-z0-9_:]{1,20}$' then raise exception 'Ukjent bord'; end if;
  insert into public.pm_bjt(id) values (p_t) on conflict (id) do nothing;
  select * into t from public.pm_bjt where id = p_t for update;
  sts := t.seats;

  -- de som har gått fra bordet, reiser seg
  sts := coalesce((select jsonb_agg(x) from jsonb_array_elements(sts) x
                     where x->>'u' = me or (x->>'seen')::numeric > extract(epoch from now()) - 45
                        or (t.ph = 'play' and x->>'st' = 'play')), '[]'::jsonb);
  for i in 0 .. jsonb_array_length(sts) - 1 loop
    if sts->i->>'u' = me then mi := i; end if;
  end loop;

  if p_a = 'leave' then
    if mi >= 0 then
      if t.ph = 'play' and sts->mi->>'st' = 'play' then
        sts := jsonb_set(sts, array[mi::text, 'st'], '"stand"');
        sts := jsonb_set(sts, array[mi::text, 'gone'], 'true');
      else
        sts := sts - mi;
      end if;
      mi := -1;
    end if;
  elsif mi < 0 then
    if jsonb_array_length(sts) >= 5 then raise exception 'Bordet er fullt'; end if;
    select left(coalesce(nullif(x.data->>'name', ''), 'Trener'), 16) into nm from public.docs x where x.path = 'profiles/' || me;
    sts := sts || jsonb_build_array(jsonb_build_object('u', me, 'n', coalesce(nm, 'Trener'), 'bet', 0, 'p', '[]'::jsonb, 'st', 'wait', 'win', 0));
    mi := jsonb_array_length(sts) - 1;
  end if;
  if mi >= 0 then
    sts := jsonb_set(sts, array[mi::text, 'seen'], to_jsonb(floor(extract(epoch from now()))));
    sts := jsonb_set(sts, array[mi::text, 'gone'], 'false');
  end if;

  -- ferdig runde: ny innsatsrunde etter 6 sekunder
  if t.ph = 'done' and t.tat < now() - interval '6 seconds' then
    t.ph := 'bet'; t.dl := '{}'; t.bet_at := null; t.tat := now();
    sts := coalesce((select jsonb_agg(x || jsonb_build_object('bet', 0, 'p', '[]'::jsonb, 'st', 'wait', 'win', 0))
                       from jsonb_array_elements(sts) x where not coalesce((x->>'gone')::boolean, false)), '[]'::jsonb);
    for i in 0 .. jsonb_array_length(sts) - 1 loop
      if sts->i->>'u' = me then mi := i; end if;
    end loop;
  end if;

  -- innsats
  if p_a = 'bet' then
    if t.ph <> 'bet' then raise exception 'Vent til neste runde'; end if;
    if mi < 0 then raise exception 'Du sitter ikke ved bordet'; end if;
    if public.pm_num(sts->mi->'bet') > 0 then raise exception 'Du har allerede satset'; end if;
    bet := floor(coalesce(p_bet, 0));
    if bet < 10 then raise exception 'Minst 10 mynter'; end if;
    if not public.pm_cas_take(me, bet) then raise exception 'Ikke nok mynter'; end if;
    sts := jsonb_set(sts, array[mi::text, 'bet'], to_jsonb(bet));
    t.bet_at := coalesce(t.bet_at, now());
  end if;

  -- runden starter når alle har satset, eller 15 sekunder etter første innsats
  if t.ph = 'bet' and t.bet_at is not null
     and ((select count(*) from jsonb_array_elements(sts) x where public.pm_num(x->'bet') > 0) > 0)
     and (t.bet_at < now() - interval '15 seconds'
          or not exists(select 1 from jsonb_array_elements(sts) x where public.pm_num(x->'bet') <= 0)) then
    if coalesce(array_length(t.deck, 1), 0) < 60 then t.deck := public.pm_cas_shoe(6); end if;
    for i in 0 .. jsonb_array_length(sts) - 1 loop
      if public.pm_num(sts->i->'bet') > 0 then
        sts := jsonb_set(sts, array[i::text, 'p'], to_jsonb(array[t.deck[1], t.deck[2]]));
        sts := jsonb_set(sts, array[i::text, 'st'], '"play"');
        t.deck := t.deck[3:];
      else
        sts := jsonb_set(sts, array[i::text, 'st'], '"out"');
      end if;
    end loop;
    t.dl := array[t.deck[1], t.deck[2]]; t.deck := t.deck[3:];
    t.ph := 'play'; t.rnd := t.rnd + 1; t.tat := now();
    -- blackjack på de to første kortene: ferdig med en gang
    for i in 0 .. jsonb_array_length(sts) - 1 loop
      if sts->i->>'st' = 'play' then
        select array_agg(x::int) into p from jsonb_array_elements_text(sts->i->'p') x;
        if public.pm_cas_bj(p) = 21 or public.pm_cas_bj(t.dl) = 21 then sts := jsonb_set(sts, array[i::text, 'st'], '"stand"'); end if;
      end if;
    end loop;
  end if;

  -- handlinger i runden (bare den som har tur)
  if p_a in ('hit', 'stand', 'dbl') then
    if t.ph <> 'play' then raise exception 'Ingen runde i gang'; end if;
    select min(k) into n from (select (o - 1)::int k, x from jsonb_array_elements(sts) with ordinality y(x, o)) z where z.x->>'st' = 'play';
    if n is null or n <> mi then raise exception 'Det er ikke din tur'; end if;
    select array_agg(x::int) into p from jsonb_array_elements_text(sts->mi->'p') x;
    if p_a = 'dbl' then
      if array_length(p, 1) <> 2 then raise exception 'Kan bare doble på to kort'; end if;
      bet := public.pm_num(sts->mi->'bet');
      if not public.pm_cas_take(me, bet) then raise exception 'Ikke nok mynter'; end if;
      sts := jsonb_set(sts, array[mi::text, 'bet'], to_jsonb(bet * 2));
      sts := jsonb_set(sts, array[mi::text, 'dbl'], 'true');
    end if;
    if p_a in ('hit', 'dbl') then p := p || t.deck[1]; t.deck := t.deck[2:]; end if;
    sts := jsonb_set(sts, array[mi::text, 'p'], to_jsonb(p));
    pv := public.pm_cas_bj(p);
    if pv > 21 then sts := jsonb_set(sts, array[mi::text, 'st'], '"bust"');
    elsif p_a in ('stand', 'dbl') or pv = 21 then sts := jsonb_set(sts, array[mi::text, 'st'], '"stand"');
    end if;
    t.tat := now();
  end if;

  -- den som har tur og ikke gjør noe på 30 sekunder (eller har gått), står
  if t.ph = 'play' then
    loop
      select min(k) into n from (select (o - 1)::int k, x from jsonb_array_elements(sts) with ordinality y(x, o)) z where z.x->>'st' = 'play';
      exit when n is null;
      exit when not (t.tat < now() - interval '30 seconds' or coalesce((sts->n->>'gone')::boolean, false)
                     or (sts->n->>'seen')::numeric < extract(epoch from now()) - 45);
      sts := jsonb_set(sts, array[n::text, 'st'], '"stand"'); t.tat := now();
    end loop;
    -- alle er ferdige: dealeren trekker og gevinstene deles ut
    if n is null then
      while public.pm_cas_bj(t.dl) < 17
            and exists(select 1 from jsonb_array_elements(sts) x where x->>'st' = 'stand') loop
        t.dl := t.dl || t.deck[1]; t.deck := t.deck[2:];
      end loop;
      dv := public.pm_cas_bj(t.dl);
      for i in 0 .. jsonb_array_length(sts) - 1 loop
        if sts->i->>'st' in ('stand', 'bust') then
          select array_agg(x::int) into p from jsonb_array_elements_text(sts->i->'p') x;
          pv := public.pm_cas_bj(p); bet := public.pm_num(sts->i->'bet');
          if pv > 21 then win := 0;
          elsif pv = 21 and array_length(p, 1) = 2 and not (dv = 21 and array_length(t.dl, 1) = 2) then win := floor(bet * 2.5);
          elsif dv = 21 and array_length(t.dl, 1) = 2 and not (pv = 21 and array_length(p, 1) = 2) then win := 0;
          elsif dv > 21 or pv > dv then win := bet * 2;
          elsif pv = dv then win := bet;
          else win := 0; end if;
          sts := jsonb_set(sts, array[i::text, 'win'], to_jsonb(win));
          sts := jsonb_set(sts, array[i::text, 'st'], '"done"');
          perform public.pm_cas_win(sts->i->>'u', win);
        end if;
      end loop;
      t.ph := 'done'; t.tat := now();
    end if;
  end if;

  update public.pm_bjt set deck = t.deck, dl = t.dl, ph = t.ph, rnd = t.rnd, turn = 0, seats = sts, bet_at = t.bet_at, tat = t.tat where id = p_t;

  -- det spilleren får se: dealerens andre kort er skjult til runden er ferdig
  select min(k) into n from (select (o - 1)::int k, x from jsonb_array_elements(sts) with ordinality y(x, o)) z where z.x->>'st' = 'play';
  return jsonb_build_object(
    'ph', t.ph, 'rnd', t.rnd, 'turn', n, 'me', mi,
    'd', case when t.ph = 'done' then to_jsonb(t.dl) when t.ph = 'play' then to_jsonb(t.dl[1:1]) else '[]'::jsonb end,
    'seats', coalesce((select jsonb_agg(x - 'seen' - 'gone') from jsonb_array_elements(sts) x), '[]'::jsonb),
    'left', case when t.ph = 'bet' and t.bet_at is not null then greatest(0, 15 - floor(extract(epoch from now() - t.bet_at))) end,
    'tleft', case when t.ph = 'play' then greatest(0, 30 - floor(extract(epoch from now() - t.tat))) end);
end $$;
revoke execute on function public.pm_bjt(text, text, numeric) from public, anon;
grant execute on function public.pm_bjt(text, text, numeric) to authenticated;

-- hvor mange som sitter ved et bord (vises før man setter seg)
create or replace function public.pm_bjt_n(p_t text) returns int
language sql stable security definer set search_path = public as $$
  select coalesce((select count(*)::int from public.pm_bjt b, jsonb_array_elements(b.seats) x
                   where b.id = p_t and (x->>'seen')::numeric > extract(epoch from now()) - 45), 0)
$$;
revoke execute on function public.pm_bjt_n(text) from public, anon;
grant execute on function public.pm_bjt_n(text) to authenticated;

-- ---- Felles pokerbord (casino hold'em): alle får de samme felleskortene og spiller hver mot dealeren ----
--  * Ante (10–250): alle som sitter kan satse. Runden starter når alle har satset, eller 15 sekunder etter første ante.
--  * Hver spiller ser sine 2 kort og de 3 første felleskortene, og velger «bli med» (2 × ante) eller «kast».
--    Den som ikke velger på 30 sekunder, kaster.
--  * Når alle har valgt, kommer de 2 siste felleskortene og dealerens kort. Utbetaling som i kasinoet (pm_casino).
alter table public.pm_bjt add column if not exists b int[] not null default '{}';

create or replace function public.pm_pkt(p_t text, p_a text, p_bet numeric default 0) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare
  me text := auth.uid()::text;
  t public.pm_bjt%rowtype;
  sts jsonb; i int; mi int := -1; bet numeric; nm text;
  p int[]; ph int[]; dh int[]; q boolean; ap int; win numeric;
begin
  if me is null then raise exception 'Ikke logget inn'; end if;
  if p_t is null or p_t !~ '^pk:[a-z0-9_:]{1,17}$' then raise exception 'Ukjent bord'; end if;
  insert into public.pm_bjt(id) values (p_t) on conflict (id) do nothing;
  select * into t from public.pm_bjt where id = p_t for update;
  sts := t.seats;

  sts := coalesce((select jsonb_agg(x) from jsonb_array_elements(sts) x
                   where x->>'u' = me or (x->>'seen')::numeric > extract(epoch from now()) - 45
                      or (t.ph = 'play' and x->>'st' = 'play')), '[]'::jsonb);
  for i in 0 .. jsonb_array_length(sts) - 1 loop
    if sts->i->>'u' = me then mi := i; end if;
  end loop;

  if p_a = 'leave' then
    if mi >= 0 then
      if t.ph = 'play' and sts->mi->>'st' = 'play' then
        sts := jsonb_set(sts, array[mi::text, 'st'], '"fold"');
        sts := jsonb_set(sts, array[mi::text, 'gone'], 'true');
      else
        sts := sts - mi;
      end if;
      mi := -1;
    end if;
  elsif mi < 0 then
    if jsonb_array_length(sts) >= 5 then raise exception 'Bordet er fullt'; end if;
    select left(coalesce(nullif(x.data->>'name', ''), 'Trener'), 16) into nm from public.docs x where x.path = 'profiles/' || me;
    sts := sts || jsonb_build_array(jsonb_build_object('u', me, 'n', coalesce(nm, 'Trener'), 'bet', 0, 'p', '[]'::jsonb, 'st', 'wait', 'win', 0));
    mi := jsonb_array_length(sts) - 1;
  end if;
  if mi >= 0 then
    sts := jsonb_set(sts, array[mi::text, 'seen'], to_jsonb(floor(extract(epoch from now()))));
    sts := jsonb_set(sts, array[mi::text, 'gone'], 'false');
  end if;

  if t.ph = 'done' and t.tat < now() - interval '6 seconds' then
    t.ph := 'bet'; t.dl := '{}'; t.b := '{}'; t.bet_at := null; t.tat := now();
    sts := coalesce((select jsonb_agg(x || jsonb_build_object('bet', 0, 'p', '[]'::jsonb, 'st', 'wait', 'win', 0))
                     from jsonb_array_elements(sts) x where not coalesce((x->>'gone')::boolean, false)), '[]'::jsonb);
    mi := -1;
    for i in 0 .. jsonb_array_length(sts) - 1 loop
      if sts->i->>'u' = me then mi := i; end if;
    end loop;
  end if;

  if p_a = 'bet' then
    if t.ph <> 'bet' then raise exception 'Vent til neste runde'; end if;
    if mi < 0 then raise exception 'Du sitter ikke ved bordet'; end if;
    if public.pm_num(sts->mi->'bet') > 0 then raise exception 'Du har allerede satset'; end if;
    bet := floor(coalesce(p_bet, 0));
    if bet < 10 or bet > 250 then raise exception 'Ante må være 10 til 250'; end if;
    if not public.pm_cas_take(me, bet) then raise exception 'Ikke nok mynter'; end if;
    sts := jsonb_set(sts, array[mi::text, 'bet'], to_jsonb(bet));
    t.bet_at := coalesce(t.bet_at, now());
  end if;

  if t.ph = 'bet' and t.bet_at is not null
     and (t.bet_at < now() - interval '15 seconds'
          or not exists(select 1 from jsonb_array_elements(sts) x where public.pm_num(x->'bet') <= 0)) then
    t.deck := public.pm_cas_shoe(1);
    for i in 0 .. jsonb_array_length(sts) - 1 loop
      if public.pm_num(sts->i->'bet') > 0 then
        sts := jsonb_set(sts, array[i::text, 'p'], to_jsonb(array[t.deck[1], t.deck[2]]));
        sts := jsonb_set(sts, array[i::text, 'st'], '"play"');
        t.deck := t.deck[3:];
      else
        sts := jsonb_set(sts, array[i::text, 'st'], '"out"');
      end if;
    end loop;
    t.dl := array[t.deck[1], t.deck[2]]; t.b := array[t.deck[3], t.deck[4], t.deck[5], t.deck[6], t.deck[7]]; t.deck := t.deck[8:];
    t.ph := 'play'; t.rnd := t.rnd + 1; t.tat := now();
  end if;

  if p_a in ('call', 'fold') then
    if t.ph <> 'play' or mi < 0 or sts->mi->>'st' <> 'play' then raise exception 'Ingen runde i gang'; end if;
    if p_a = 'call' then
      if not public.pm_cas_take(me, public.pm_num(sts->mi->'bet') * 2) then raise exception 'Ikke nok mynter'; end if;
      sts := jsonb_set(sts, array[mi::text, 'st'], '"call"');
    else
      sts := jsonb_set(sts, array[mi::text, 'st'], '"fold"');
    end if;
  end if;

  if t.ph = 'play' then
    -- tiden er ute, eller spilleren har gått: kaster
    for i in 0 .. jsonb_array_length(sts) - 1 loop
      if sts->i->>'st' = 'play' and (t.tat < now() - interval '30 seconds' or coalesce((sts->i->>'gone')::boolean, false)
                                     or (sts->i->>'seen')::numeric < extract(epoch from now()) - 45) then
        sts := jsonb_set(sts, array[i::text, 'st'], '"fold"');
      end if;
    end loop;
    if not exists(select 1 from jsonb_array_elements(sts) x where x->>'st' = 'play') then
      dh := public.pm_cas_best7(t.dl || t.b);
      q := dh[1] >= 2 or (dh[1] = 1 and dh[2] >= 4);
      for i in 0 .. jsonb_array_length(sts) - 1 loop
        if sts->i->>'st' in ('call', 'fold') then
          bet := public.pm_num(sts->i->'bet'); win := 0;
          if sts->i->>'st' = 'call' then
            select array_agg(x::int) into p from jsonb_array_elements_text(sts->i->'p') x;
            ph := public.pm_cas_best7(p || t.b);
            ap := case when ph[1] = 8 and ph[2] = 14 then 100 when ph[1] = 8 then 20 when ph[1] = 7 then 10 when ph[1] = 6 then 3 when ph[1] = 5 then 2 else 1 end;
            if not q then win := bet + bet * ap + bet * 2;
            elsif ph > dh then win := bet + bet * ap + bet * 4;
            elsif ph = dh then win := bet * 3;
            else win := 0; end if;
            sts := jsonb_set(sts, array[i::text, 'hand'], to_jsonb(ph[1]));
          end if;
          sts := jsonb_set(sts, array[i::text, 'win'], to_jsonb(win));
          sts := jsonb_set(sts, array[i::text, 'st'], to_jsonb('done_' || (sts->i->>'st')));
          perform public.pm_cas_win(sts->i->>'u', win);
        end if;
      end loop;
      t.ph := 'done'; t.tat := now();
    end if;
  end if;

  update public.pm_bjt set deck = t.deck, dl = t.dl, b = t.b, ph = t.ph, rnd = t.rnd, seats = sts, bet_at = t.bet_at, tat = t.tat where id = p_t;

  -- spilleren ser bare sine egne kort før runden er ferdig; 3 felleskort i runden, alle 5 og dealerens til slutt
  return jsonb_build_object(
    'ph', t.ph, 'rnd', t.rnd, 'me', mi,
    'd', case when t.ph = 'done' then to_jsonb(t.dl) else '[]'::jsonb end,
    'b', case when t.ph = 'done' then to_jsonb(t.b) when t.ph = 'play' then to_jsonb(t.b[1:3]) else '[]'::jsonb end,
    'dq', case when t.ph = 'done' then q end,
    'seats', coalesce((select jsonb_agg(case when t.ph = 'done' or x->>'u' = me then x - 'seen' - 'gone'
                                             else (x - 'seen' - 'gone') || jsonb_build_object('p', case when jsonb_array_length(x->'p') > 0 then '[-1,-1]'::jsonb else '[]'::jsonb end) end)
                       from jsonb_array_elements(sts) x), '[]'::jsonb),
    'left', case when t.ph = 'bet' and t.bet_at is not null then greatest(0, 15 - floor(extract(epoch from now() - t.bet_at))) end,
    'tleft', case when t.ph = 'play' then greatest(0, 30 - floor(extract(epoch from now() - t.tat))) end);
end $$;
revoke execute on function public.pm_pkt(text, text, numeric) from public, anon;
grant execute on function public.pm_pkt(text, text, numeric) to authenticated;
