-- Prosjektmon: myntvakt i databasen (tak på hvor fort man kan tjene mynter og XP)
-- Kjøres én gang i Supabase: SQL Editor -> New query -> lim inn alt -> Run. Kan kjøres på nytt.
-- Slås av med supabase/myntvakt-angre.sql.
--
-- Hvorfor: appen kan lures fra nettleserkonsollen, f.eks. ved å legge til 500 mynter om gangen.
-- Denne vakten sitter i databasen, så den kan ikke omgås fra appen.
--
-- Slik virker den (gjelder alle som ikke er admin):
--  * Hver spiller har en "lommebok-kvote" for mynter og XP:
--      mynter: fylles BARE av oppgaver man svarer på (40 per riktig svar, 4 per feil svar), inntil 1 000.
--              Står man stille, fylles den ikke. Svarene må komme i menneskelig tempo (samme grense som
--              verdivakten: inntil 150 på en gang, så 1 per 2. sekund), og i tillegg kan svar aldri gi mer
--              enn 1 800 mynter i timen (tidstaket, kolonnen tc), så falske svar i statistikken hjelper lite.
--      XP:     på samme måte, bare av svar (60 per riktig, 10 per feil), inntil 2 500, høyst 1 800 i timen
--    (en ærlig spiller tjener 1-150 mynter per riktig svar, så det holder godt)
--  * Når fremgangen lagres og mynter/XP har økt mer enn kvoten, lagres resten som vanlig,
--    men mynter/XP settes ned til det kvoten tillater. Forsøket logges i pm_audit.
--  * Å vinne tilbake mynter man har tapt (f.eks. i kasinoet) de siste 20 minuttene teller ikke.
--    Tar admin mynter fra en spiller, kan spilleren ikke "vinne dem tilbake" gratis.
--  * Gaver fra admin og betalinger fra andre spillere legges til kvoten med nøyaktig beløpet,
--    når spilleren tar imot dem. Ingen får lenger "fritt fram" i en periode.
--  * Store belønninger i spillet godkjennes med nøyaktig beløpet, så de ikke blir satt ned:
--      første seier over hver boss (én gang per boss), og levert prøveeksamen
--      (riktige × 50 mynter og × 60 XP, ganget med eksamensfaktoren; bare når 20 nye svar lagres
--      samtidig, høyst én gang per 20 minutter og 5 per døgn).
--  * En tilbakestilling fra admin godtas som den er.
--  * En helt ny fremgang kan ikke starte med mer enn 300 mynter eller 300 XP, og en ny spiller
--    starter med en kvote på 300, som fylles opp som for alle andre.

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
alter table public.pm_wallet add column if not exists hw_at timestamptz;
alter table public.pm_wallet add column if not exists out numeric not null default 0;   -- betalinger sendt, ikke trukket ennå (se betalingsvakt.sql)
alter table public.pm_wallet add column if not exists paid numeric not null default 0;  -- mynter trukket, ikke sendt ennå
alter table public.pm_wallet add column if not exists paid_at timestamptz;
alter table public.pm_wallet add column if not exists boss text[] not null default '{}';     -- bosser som har gitt belønning
alter table public.pm_wallet add column if not exists ex_log timestamptz[] not null default '{}'; -- prøveeksamener som har gitt belønning
alter table public.pm_wallet add column if not exists tc numeric not null default 1000;      -- tidstaket: mynter svar kan gi nå
alter table public.pm_wallet add column if not exists xtc numeric not null default 2500;     -- tidstaket: XP svar kan gi nå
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
  w public.pm_wallet%rowtype;
  dt numeric;
  oc numeric; nc numeric; ox numeric; nx numeric;
  gain numeric; ok numeric;
  d jsonb; od jsonb;
  g record;
  gd jsonb; ogd jsonb;
  admclaim boolean := false; ptsclaim boolean := false; hwcap numeric; dec numeric; t numeric;
  why text := '';
  bk text; bc numeric; bx numeric; rt numeric; em numeric; ai numeric; ao numeric; abn numeric; inc numeric;
  okc constant numeric := 40;  badc constant numeric := 4;     -- mynter i kvoten per riktig / feil svar
  okx constant numeric := 60;  badx constant numeric := 10;    -- XP i kvoten per riktig / feil svar
  ccap constant numeric := 1000;  crate constant numeric := 0.5;   -- mynter per sekund
  xcap constant numeric := 2500;  xrate constant numeric := 0.5;   -- XP per sekund
begin
  if me is null or public.pm_mv_admin(me) then return new; end if;  -- SQL Editor / admin

  -- bare spillerens egen fremgang
  if new.path !~ '^data/users/[^/]+/state$' or split_part(new.path, '/', 3) <> me then
    return new;
  end if;
  d := coalesce(new.data, '{}'::jsonb);

  if tg_op = 'INSERT' then
    -- lagring over et dokument som finnes (upsert): sjekkes i UPDATE-delen
    if exists(select 1 from public.docs x where x.path = new.path) then return new; end if;
    if public.pm_mv_num(d->'coins') > 300 or public.pm_mv_num(d->'xp') > 300 then
      insert into public.pm_audit(op, path, why, new_data)
        values ('INSERT', new.path, 'myntvakt: ny fremgang med for mye',
                jsonb_build_object('coins', d->'coins', 'xp', d->'xp'));
      d := jsonb_set(d, '{coins}', to_jsonb(least(public.pm_mv_num(d->'coins'), 300)));
      d := jsonb_set(d, '{xp}', to_jsonb(least(public.pm_mv_num(d->'xp'), 300)));
      new.data := d;
    end if;
    return new;
  end if;

  -- UPDATE
  od := coalesce(old.data, '{}'::jsonb);
  oc := public.pm_mv_num(od->'coins'); nc := public.pm_mv_num(d->'coins');
  ox := public.pm_mv_num(od->'xp');    nx := public.pm_mv_num(d->'xp');

  select * into w from public.pm_wallet where uid = me for update;
  if not found then
    -- ny lommebok (ny spiller): starter med en liten kvote, så nye kontoer ikke kan brukes til å samle mynter
    insert into public.pm_wallet(uid, c, x, hw, at, hw_at) values (me, 300, 300, oc, now(), now()) returning * into w;
  end if;

  -- myntkvoten fylles av svar, ikke av tid (kan være over taket etter gaver/betalinger, men fylles ikke over taket).
  -- Tidstaket (tc) fylles over tid og begrenser hvor mye svar kan gi.
  dt := greatest(0, extract(epoch from (now() - w.at)));
  w.tc := greatest(w.tc, least(ccap, w.tc + crate * dt));
  w.xtc := greatest(w.xtc, least(xcap, w.xtc + xrate * dt));
  -- kvote over taket som ikke er brukt på en time (f.eks. fra det gamle taket på 2 500), settes ned til taket
  if w.at < now() - interval '1 hour' then w.c := least(w.c, ccap); w.x := least(w.x, xcap); end if;
  ai := public.pm_tpsum(d->'tp', 'n') - public.pm_tpsum(od->'tp', 'n');
  ao := public.pm_tpsum(d->'tp', 'ok') - public.pm_tpsum(od->'tp', 'ok');
  -- samme tempogrense som verdivakten (som kjører etter denne og ellers setter svarene tilbake)
  abn := greatest(w.ab, least(150, w.ab + 0.5 * greatest(0, extract(epoch from (now() - coalesce(w.aat, now()))))));
  if ai > 0 and ai <= abn and ao >= 0 and ao <= ai then
    inc := least(okc * ao + badc * (ai - ao), floor(w.tc), greatest(0, ccap - w.c));
    if inc > 0 then w.c := w.c + inc; w.tc := w.tc - inc; end if;
    -- XP fylles på samme måte: bare av svar, med eget tidstak
    inc := least(okx * ao + badx * (ai - ao), floor(w.xtc), greatest(0, xcap - w.x));
    if inc > 0 then w.x := w.x + inc; w.xtc := w.xtc - inc; end if;
  end if;
  -- "vinne tilbake" gjelder bare tap de siste 20 minuttene
  if w.hw is null or w.hw_at is null or w.hw_at < now() - interval '20 minutes' then w.hw := oc; w.hw_at := now(); end if;
  w.hw := greatest(w.hw, oc);

  -- tilbakestilling fra admin tas imot nå: godtas som den er
  if exists(select 1 from jsonb_object_keys(case when jsonb_typeof(d->'restoreDone') = 'object' then d->'restoreDone' else '{}'::jsonb end) k
            where not (case when jsonb_typeof(od->'restoreDone') = 'object' then od->'restoreDone' else '{}'::jsonb end ? k)
              and exists(select 1 from public.docs x where x.path in ('restore/' || me, 'config/restore-' || me)
                         and x.data->>'id' = k and public.pm_mv_admin(x.data->>'by'))) then
    update public.pm_wallet set c = least(w.c, 500), x = least(w.x, 500), hw = nc, hw_at = now(), at = now(), out = 0, paid = 0,
      free_until = now() + interval '3 minutes' where uid = me;
    return new;
  end if;

  -- gaver fra admin som tas imot nå: legg nøyaktig beløpet til kvoten
  gd := case when jsonb_typeof(d->'gDone') = 'array' then d->'gDone' else '[]'::jsonb end;
  ogd := case when jsonb_typeof(od->'gDone') = 'array' then od->'gDone' else '[]'::jsonb end;
  for g in select x.data as v from jsonb_array_elements_text(gd) e
           join public.docs x on x.path = 'gifts/' || me || '/g/' || e
           where not (ogd ? e) and public.pm_mv_admin(x.data->>'from') loop
    admclaim := true;
    case g.v->>'kind'
      when 'coins' then w.c := w.c + greatest(0, least(100000, public.pm_mv_num(g.v->'n')));
        if public.pm_mv_num(g.v->'n') < 0 then hwcap := least(coalesce(hwcap, oc), greatest(0, oc + public.pm_mv_num(g.v->'n'))); end if;
      when 'coinsSet' then w.c := w.c + greatest(0, least(1000000, public.pm_mv_num(g.v->'n')) - oc);
        hwcap := least(coalesce(hwcap, oc), greatest(0, public.pm_mv_num(g.v->'n')));
      when 'xp' then w.x := w.x + greatest(0, least(100000, public.pm_mv_num(g.v->'n')));
      when 'xpSet' then w.x := w.x + greatest(0, least(1000000, public.pm_mv_num(g.v->'n')) - ox);
      when 'pts' then ptsclaim := true;
      when 'ptsSet' then ptsclaim := true;
      else null;
    end case;
  end loop;
  -- første seier over en boss: nøyaktig belønningen i spillet, én gang per boss
  for g in select r.reg, k.key as b
           from (values ('desert'), ('sea'), ('mtn'), ('oslo')) r(reg),
                jsonb_each(case when jsonb_typeof(d->r.reg->'beat') = 'object' then d->r.reg->'beat' else '{}'::jsonb end) k
           where k.value not in ('false'::jsonb, '0'::jsonb, 'null'::jsonb)
             and not coalesce(jsonb_typeof(od->r.reg->'beat') = 'object' and (od->r.reg->'beat') ? k.key, false) loop
    bk := g.reg || ':' || g.b;
    if not (bk = any(w.boss)) then
      select v.c, v.x into bc, bx from (values
        ('desert:j', 800, 400), ('desert:k', 800, 400), ('desert:m', 800, 400), ('desert:h', 5000, 1500),
        ('sea:j', 700, 350), ('sea:k', 700, 350), ('sea:m', 900, 450), ('sea:h', 5000, 1500),
        ('mtn:g', 900, 500), ('mtn:j', 2500, 1000), ('mtn:q', 3000, 1200),
        ('oslo:z', 2500, 1000), ('oslo:o', 2500, 1000), ('oslo:h', 4000, 1600)) v(k, c, x) where v.k = bk;
      if bc is not null then w.c := w.c + bc; w.x := w.x + bx; w.boss := w.boss || bk; end if;
      bc := null; bx := null;
    end if;
  end loop;

  -- prøveeksamen levert: riktige × 50 mynter og × 60 XP, ganget med eksamensfaktoren (Adminkontroll, standard 2).
  -- Bare når de 20 svarene lagres samtidig, høyst én gang per 20 minutter og 5 ganger per døgn.
  if jsonb_typeof(d->'exh') = 'array' and jsonb_array_length(d->'exh') > 0
     and coalesce(d->'exh'->-1->>'at', '') <> coalesce(case when jsonb_typeof(od->'exh') = 'array' then od->'exh'->-1->>'at' end, '') then
    rt := round(least(100, greatest(0, public.pm_mv_num(d->'exh'->-1->'p'))) * 20 / 100);
    w.ex_log := coalesce((select array_agg(t2) from unnest(w.ex_log) t2 where t2 > now() - interval '24 hours'), '{}');
    if public.pm_tpsum(d->'tp', 'n') - public.pm_tpsum(od->'tp', 'n') >= 20
       and public.pm_tpsum(d->'tp', 'ok') - public.pm_tpsum(od->'tp', 'ok') >= rt
       and coalesce(array_length(w.ex_log, 1), 0) < 5
       and not exists(select 1 from unnest(w.ex_log) t2 where t2 > now() - interval '20 minutes') then
      select public.pm_mv_num(x.data->'exMul') into em from public.docs x where x.path = 'global/settings';
      em := case when coalesce(em, 0) <= 0 then 2 else least(5, greatest(0.25, em)) end;
      w.c := w.c + round(rt * 50 * em); w.x := w.x + round(rt * 60 * em);
      w.ex_log := w.ex_log || now();
    end if;
  end if;

  -- første seier i Sems Mesterliga gir 3 000 mynter (bare én gang)
  if od->'semWon' is null and d->'semWon' is not null then w.c := w.c + 3000; end if;
  -- mynter admin tok, kan ikke vinnes tilbake gratis
  if hwcap is not null then w.hw := least(w.hw, hwcap); w.hw_at := now(); end if;

  -- betalinger som er sendt men ikke trukket (gjeld) senker hvor mange mynter man kan ha
  gain := nc - (w.hw - w.out);
  if gain > 0 then
    if gain > w.c then
      ok := greatest(0, w.hw - w.out) + floor(w.c);
      why := why || 'mynter ' || oc || ' -> ' || nc || ' (satt til ' || ok || ', slapp gjennom ' || floor(w.c) || '); ';
      d := jsonb_set(d, '{coins}', to_jsonb(ok));
      nc := ok; w.c := 0;
    else
      w.c := w.c - gain;
    end if;
    -- økningen er sjekket mot (høyeste - gjeld), så gjelden er gjort opp i denne lagringen
    w.out := 0;
  end if;
  if nc > w.hw then w.hw := nc; w.hw_at := now(); end if;

  -- mynter som er trukket: betaler først gjeld, resten kan brukes til en betaling de neste 2 minuttene
  dec := greatest(0, oc - nc);
  if dec > 0 then
    -- mynter som betaler gjeld (en betaling eller en innsats i kasinoet) kan ikke vinnes tilbake gratis
    t := least(w.out, dec); w.out := w.out - t; w.hw := greatest(0, w.hw - t); dec := dec - t;
    if dec > 0 then
      w.paid := (case when w.paid_at is not null and w.paid_at > now() - interval '2 minutes' then w.paid else 0 end) + dec;
      w.paid_at := now();
    end if;
  end if;

  gain := nx - ox;
  if gain > 0 then
    if gain > w.x then
      ok := ox + floor(w.x);
      why := why || 'XP ' || ox || ' -> ' || nx || ' (satt til ' || ok || ', slapp gjennom ' || floor(w.x) || '); ';
      d := jsonb_set(d, '{xp}', to_jsonb(ok));
      w.x := 0;
    else
      w.x := w.x - gain;
    end if;
  end if;

  update public.pm_wallet set c = w.c, tc = w.tc, xtc = w.xtc, x = w.x, hw = w.hw, hw_at = w.hw_at, at = now(), out = w.out, paid = w.paid, paid_at = w.paid_at, boss = w.boss, ex_log = w.ex_log,
    free_until = case when ptsclaim then now() + interval '3 minutes' else free_until end
    where uid = me;
  if why <> '' then
    insert into public.pm_audit(op, path, why, old_data, new_data)
      values ('UPDATE', new.path, 'myntvakt: ' || why,
              jsonb_build_object('coins', od->'coins', 'xp', od->'xp'),
              jsonb_build_object('coins', new.data->'coins', 'xp', new.data->'xp'));
    new.data := d;
  end if;
  return new;
end
$$;

-- betaling fra en annen spiller: når mottakeren henter den (og sletter den), legges beløpet til kvoten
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
      insert into public.pm_wallet(uid, c, x, at) values (me, 1000 + a, 2500, now())
      on conflict (uid) do update set c = public.pm_wallet.c + a;
    end if;
  end if;
  return old;
end
$$;

drop trigger if exists pm_mynt_pay_trg on public.docs;
create trigger pm_mynt_pay_trg
  after delete on public.docs
  for each row execute function public.pm_mynt_pay();
revoke execute on function public.pm_mynt_pay() from public, anon, authenticated;
revoke execute on function public.pm_mynt() from public, anon, authenticated;

drop trigger if exists pm_mynt_trg on public.docs;
create trigger pm_mynt_trg
  before insert or update on public.docs
  for each row execute function public.pm_mynt();

-- Se hva myntvakten har stoppet:
--   select at, uid, path, why from public.pm_audit where why like 'myntvakt%' order by at desc limit 50;
