-- Prosjektmon: verdivakt i databasen (monstre, gjenstander, klær, biler og svar)
-- Kjøres etter myntvakt.sql. Kan kjøres på nytt. Angres med supabase/verdivakt-angre.sql.
--
-- Hindrer juks fra nettleserkonsollen som gir noe med en gang (gjelder alle som ikke er admin):
--  * Monstre: nye monstre må komme i et rimelig tempo (inntil 4 på en gang, så 1 per 40. sekund),
--    og et nytt monster kan ikke være mer enn 15 nivåer over det sterkeste man har (og aldri over 45),
--    utenom gaver fra admin.
--    Nivå kan bare øke i et rimelig tempo (inntil 20 nivåer på en gang, så 1 per 10. sekund),
--    pluss 2 nivåer per sjeldent godteri som brukes. Ingen monstre over nivå 50.
--    Art (k) og hvor monsteret kom fra (from) kan ikke endres, og et monster kan ikke utvikle
--    seg før nivå 12 og 24.
--  * Gjenstander, klær og biler: inntil 4 nye på en gang, så 1 i minuttet, pluss det man har
--    betalt for med mynter (1 per 25 mynter brukt).
--    Mynter som er brukt på noe, kan ikke "vinnes tilbake" gratis etterpå.
--  * Svar (tp) og dagsoppføringen (day-...): antall svar kan bare øke i menneskelig tempo
--    (inntil 150 på en gang, så 1 per 2. sekund). Ok kan ikke øke mer enn antall svar.
--  * Statistikken (stats/<spiller>, brukes av NR 1-statuen) kan ikke vise flere svar enn
--    dagsoppføringene og fremgangen, og ikke flere mynter eller mer XP enn fremgangen.
--  * Sikkerhetskopier (bk/<spiller>/...) kan ikke inneholde mer enn den lagrede fremgangen,
--    så admin ikke kan lures til å tilbakestille fra en falsk kopi.
--  * Gaver fra admin og tilbakestillinger gir det de skal.
-- Det som ikke er lov, settes tilbake til det som var lagret fra før. Alt logges i pm_audit.

alter table public.pm_wallet add column if not exists mb numeric not null default 4;   -- nye monstre
alter table public.pm_wallet add column if not exists lb numeric not null default 20;  -- nivåer
alter table public.pm_wallet add column if not exists ib numeric not null default 4;   -- gjenstander/klær/biler
alter table public.pm_wallet add column if not exists vat timestamptz;
alter table public.pm_wallet add column if not exists ab numeric not null default 150;  -- svar (fremgangen)
alter table public.pm_wallet add column if not exists dbk numeric not null default 150; -- svar (dagsoppføringen)
alter table public.pm_wallet add column if not exists aat timestamptz;

create or replace function public.pm_vsum(x jsonb) returns numeric
language sql immutable as $$
  select coalesce(sum(case when jsonb_typeof(v) = 'number' then (v #>> '{}')::numeric else 0 end), 0)
  from jsonb_each(case when jsonb_typeof(x) = 'object' then x else '{}'::jsonb end) e(k, v)
$$;

create or replace function public.pm_tpsum(x jsonb, f text) returns numeric
language sql immutable as $$
  select coalesce(sum(public.pm_num(v->f)), 0)
  from jsonb_each(case when jsonb_typeof(x) = 'object' then x else '{}'::jsonb end) e(k, v)
$$;

alter table public.pm_wallet add column if not exists bossm text[] not null default '{}';   -- bosser som har gitt et monster

-- priser på klær og biler (samme som i spillet, game3.js: CL og CARS). Gratis ting (pris 0) finnes ikke her.
create or replace function public.pm_price(p_id text) returns numeric
language sql immutable as $$
  select v.p from (values ('brille', 120), ('brille-g', 250), ('brille-r', 120), ('bucket', 600), ('cap-b', 80), ('cap-k', 90), ('cap-p', 90), ('car-g', 40000), ('car-k', 20000), ('car-r', 20000), ('durag', 800), ('durag-r', 800), ('grill-d', 6000), ('grill-g', 3000), ('grill-s', 3000), ('hjelm', 150), ('hjelm-g', 350), ('kappe', 300), ('kappe-b', 300), ('kappe-k', 350), ('kjede-d', 5000), ('kjede-g', 2500), ('kjede-s', 2000), ('krone', 400), ('krone-s', 300), ('krone-x', 100000), ('lue-g', 80), ('lue-o', 90), ('lue-r', 90), ('sk-drip', 1200), ('sk-fur', 1500), ('sk-g', 100), ('sk-gd', 500), ('sk-l', 150), ('sk-o', 100), ('sk-pk', 120), ('sk-r', 100), ('sk-s', 250), ('sk-t', 120), ('sk-w', 250), ('sk-y', 100), ('skjerf', 80), ('skjerf-b', 80)) v(id, p) where v.id = p_id
$$;

create or replace function public.pm_verdi() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  me text := auth.uid()::text;
  d jsonb; od jsonb;
  w public.pm_wallet%rowtype;
  dt numeric; secs numeric; lim numeric;
  om jsonb := '{}'::jsonb; m jsonb; o jsonb; outm jsonb := '[]'::jsonb;
  nl numeric; dl numeric; allow numeric; ev numeric; oev numeric;
  oc numeric; nc numeric; spent numeric;
  k text; ov numeric; nv numeric; inc numeric; bought boolean := false; admmon boolean := false; mx numeric := 0; bfree text[] := '{}'; bkey text; stones numeric := 0;
  admw text[] := '{}'; admundo boolean := false; smul numeric; pz numeric;
  oi jsonb; ni jsonb; arr jsonb; oarr jsonb; e jsonb;
  g record;
  why text := '';
  mcap constant numeric := 4;  mrate constant numeric := 1.0/40;
  lcap constant numeric := 20; lrate constant numeric := 0.1;
  icap constant numeric := 4;  irate constant numeric := 1.0/60;
begin
  if me is null or public.pm_mv_admin(me) then return new; end if;

  -- dagens statistikk (stats/ og prog/, NR 1-statuen): kan ikke vise flere svar enn dagsoppføringene og fremgangen
  if new.path in ('stats/' || me, 'prog/' || me) then
    d := coalesce(new.data, '{}'::jsonb);
    if jsonb_typeof(d->'days') = 'array' then
      select coalesce(jsonb_agg(case when x.data is null then nd
               else nd || jsonb_build_object('n', least(public.pm_num(nd->'n'), public.pm_num(x.data->'n')),
                                             'ok', least(public.pm_num(nd->'ok'), public.pm_num(x.data->'ok'), public.pm_num(x.data->'n'))) end), '[]'::jsonb)
        into arr
        from jsonb_array_elements(d->'days') nd
        left join public.docs x on x.path = 'data/users/' || me || '/day-' || (nd->>'d');
      if arr is distinct from d->'days' then d := jsonb_set(d, '{days}', arr); why := why || 'dagens svar; '; end if;
    end if;
    select x.data into od from public.docs x where x.path = 'data/users/' || me || '/state';
    if od is not null then
      if public.pm_tpsum(d->'tp', 'n') > public.pm_tpsum(od->'tp', 'n') or public.pm_tpsum(d->'tp', 'ok') > public.pm_tpsum(od->'tp', 'ok') then
        d := jsonb_set(d, '{tp}', coalesce(od->'tp', '{}'::jsonb)); why := why || 'svar i statistikken; ';
      end if;
      -- mynter og XP i statistikken kan ikke være høyere enn i den lagrede fremgangen
      if public.pm_num(d->'coins') > public.pm_num(od->'coins') then d := jsonb_set(d, '{coins}', coalesce(od->'coins', '0'::jsonb)); end if;
      if public.pm_num(d->'xp') > public.pm_num(od->'xp') then d := jsonb_set(d, '{xp}', coalesce(od->'xp', '0'::jsonb)); end if;
    end if;
    if why <> '' then insert into public.pm_audit(op, path, why) values (tg_op, new.path, 'verdivakt: ' || why); end if;
    if d is distinct from coalesce(new.data, '{}'::jsonb) then new.data := d; end if;
    return new;
  end if;

  -- dagsoppføringen (data/users/<meg>/day-...): svar i menneskelig tempo
  if new.path ~ ('^data/users/' || me || '/day-') then
    d := coalesce(new.data, '{}'::jsonb);
    if tg_op = 'INSERT' and exists(select 1 from public.docs x where x.path = new.path) then return new; end if;
    od := case when tg_op = 'UPDATE' then coalesce(old.data, '{}'::jsonb) else '{}'::jsonb end;
    inc := public.pm_num(d->'n') - public.pm_num(od->'n');
    select * into w from public.pm_wallet where uid = me for update;
    if not found then insert into public.pm_wallet(uid, at, aat) values (me, now(), now()) returning * into w; end if;
    dt := greatest(0, extract(epoch from (now() - coalesce(w.aat, now()))));
    w.dbk := greatest(w.dbk, least(150, w.dbk + 0.5 * dt));
    if inc > w.dbk or public.pm_num(d->'ok') > public.pm_num(d->'n')
       or public.pm_num(d->'ok') - public.pm_num(od->'ok') > greatest(0, inc) then
      why := 'dagens svar +' || inc || ' (lov ' || floor(w.dbk) || ')';
      if tg_op = 'UPDATE' then new.data := od; else new.data := '{}'::jsonb; end if;
    elsif inc > 0 then
      w.dbk := w.dbk - inc;
    end if;
    update public.pm_wallet set dbk = w.dbk, aat = now() where uid = me;
    if why <> '' then insert into public.pm_audit(op, path, why) values (tg_op, new.path, 'verdivakt: ' || why); end if;
    return new;
  end if;

  -- sikkerhetskopier (bk/<meg>/...) skal vise den ekte fremgangen: admin kan tilbakestille fra dem
  if new.path like 'bk/' || me || '/%' and new.data ? 's' then
    select x.data into od from public.docs x where x.path = 'data/users/' || me || '/state';
    begin
      d := (new.data->>'s')::jsonb;
    exception when others then
      d := null;
    end;
    if d is null then
      insert into public.pm_audit(op, path, why) values (tg_op, new.path, 'verdivakt: sikkerhetskopi som ikke kan leses');
      return null;
    end if;
    od := coalesce(od, '{}'::jsonb);
    if public.pm_num(d->'coins') > public.pm_num(od->'coins') + 2500
       or public.pm_num(d->'xp') > public.pm_num(od->'xp') + 2500
       or public.pm_tpsum(d->'tp', 'n') > public.pm_tpsum(od->'tp', 'n') + 150
       or jsonb_array_length(case when jsonb_typeof(d->'mons') = 'array' then d->'mons' else '[]'::jsonb end)
          > jsonb_array_length(case when jsonb_typeof(od->'mons') = 'array' then od->'mons' else '[]'::jsonb end) + 4
       or exists(select 1 from jsonb_array_elements(case when jsonb_typeof(d->'mons') = 'array' then d->'mons' else '[]'::jsonb end) x
                 where public.pm_num(x->'lv') > 50)
       or public.pm_vsum(d->'items') > public.pm_vsum(od->'items') + 4 then
      insert into public.pm_audit(op, path, why, new_data)
        values (tg_op, new.path, 'verdivakt: sikkerhetskopi med mer enn den lagrede fremgangen',
                jsonb_build_object('coins', d->'coins', 'xp', d->'xp', 'tp', public.pm_tpsum(d->'tp', 'n')));
      return null;
    end if;
    return new;
  end if;

  if new.path <> 'data/users/' || me || '/state' then return new; end if;
  d := coalesce(new.data, '{}'::jsonb);

  if tg_op = 'INSERT' then
    if exists(select 1 from public.docs x where x.path = new.path) then return new; end if;
    -- helt ny fremgang: høyst 2 monstre, ingen over nivå 10, ingen gjenstander
    if jsonb_typeof(d->'mons') = 'array' and (jsonb_array_length(d->'mons') > 2
       or exists(select 1 from jsonb_array_elements(d->'mons') x where public.pm_num(x->'lv') > 10)) then
      d := jsonb_set(d, '{mons}', '[]'::jsonb); why := why || 'ny fremgang med monstre; ';
    end if;
    if public.pm_vsum(d->'items') > 3 then d := jsonb_set(d, '{items}', '{}'::jsonb); why := why || 'ny fremgang med gjenstander; '; end if;
    if public.pm_tpsum(d->'tp', 'n') > 200 then d := jsonb_set(d, '{tp}', '{}'::jsonb); why := why || 'ny fremgang med svar; '; end if;
    if why <> '' then
      insert into public.pm_audit(op, path, why) values ('INSERT', new.path, 'verdivakt: ' || why);
      new.data := d;
    end if;
    return new;
  end if;

  od := coalesce(old.data, '{}'::jsonb);

  -- tilbakestilling fra admin tas imot nå: godtas som den er
  if exists(select 1 from jsonb_object_keys(case when jsonb_typeof(d->'restoreDone') = 'object' then d->'restoreDone' else '{}'::jsonb end) rk
            where not (case when jsonb_typeof(od->'restoreDone') = 'object' then od->'restoreDone' else '{}'::jsonb end ? rk)
              and exists(select 1 from public.docs x where x.path in ('restore/' || me, 'config/restore-' || me)
                         and x.data->>'id' = rk and public.pm_mv_admin(x.data->>'by'))) then
    return new;
  end if;

  select * into w from public.pm_wallet where uid = me for update;
  if not found then
    insert into public.pm_wallet(uid, at, vat) values (me, now(), now()) returning * into w;
  end if;
  dt := greatest(0, extract(epoch from (now() - coalesce(w.vat, now()))));
  w.mb := greatest(w.mb, least(mcap, w.mb + mrate * dt));
  w.lb := greatest(w.lb, least(lcap, w.lb + lrate * dt));
  w.ib := greatest(w.ib, least(icap, w.ib + irate * dt));

  -- gaver fra admin som tas imot nå
  for g in select x.data as v from jsonb_array_elements_text(case when jsonb_typeof(d->'gDone') = 'array' then d->'gDone' else '[]'::jsonb end) ge
           join public.docs x on x.path = 'gifts/' || me || '/g/' || ge
           where not (coalesce(od->'gDone', '[]'::jsonb) ? ge) and public.pm_mv_admin(x.data->>'from') loop
    if g.v->>'kind' like 'mon%' then admmon := true; w.mb := w.mb + greatest(1, least(50, public.pm_num(g.v->'n'))); w.lb := w.lb + 100; end if;
    -- bare gaver som faktisk gir ting åpner for ting (før ga alle gaver, også straffer, kvote for klær og biler)
    if g.v->>'kind' = 'item' then w.ib := w.ib + greatest(1, least(50, public.pm_num(g.v->'n')));
    elsif g.v->>'kind' in ('cl', 'car') then admw := admw || coalesce(g.v->>'id', '');
    elsif g.v->>'kind' = 'undo' then admundo := true; w.ib := w.ib + 50;
    end if;
  end loop;

  -- bosser slått i denne lagringen: hver gir lov til ett nytt bossmonster (høyst nivå 45), én gang per boss
  for g in select r.reg, k.key as b
           from (values ('desert'), ('sea'), ('mtn'), ('oslo')) r(reg),
                jsonb_each(case when jsonb_typeof(d->r.reg->'beat') = 'object' then d->r.reg->'beat' else '{}'::jsonb end) k
           where k.value not in ('false'::jsonb, '0'::jsonb, 'null'::jsonb)
             and not coalesce(jsonb_typeof(od->r.reg->'beat') = 'object' and (od->r.reg->'beat') ? k.key, false) loop
    bkey := g.reg || ':' || g.b;
    if bkey in ('desert:j','desert:k','desert:m','desert:h','sea:j','sea:k','sea:m','sea:h','mtn:g','mtn:j','mtn:q','oslo:z','oslo:o','oslo:h')
       and not (bkey = any(w.bossm)) then bfree := bfree || bkey; end if;
  end loop;

  -- mynter brukt i denne lagringen (kjøp)
  oc := public.pm_num(od->'coins'); nc := public.pm_num(d->'coins');
  spent := greatest(0, oc - nc);

  -- utviklingssteiner brukt i denne lagringen
  stones := greatest(0, public.pm_num(od#>'{items,stone}') - public.pm_num(d#>'{items,stone}'));

  -- godteri brukt: 2 nivåer per godteri
  w.lb := w.lb + 2 * greatest(0, public.pm_num(od#>'{items,candy}') - public.pm_num(d#>'{items,candy}'));

  -- monstre
  if jsonb_typeof(d->'mons') = 'array' then
    if jsonb_typeof(od->'mons') = 'array' then
      select coalesce(jsonb_object_agg(x->>'id', x), '{}'::jsonb), coalesce(max(least(50, public.pm_num(x->'lv'))), 0)
        into om, mx from jsonb_array_elements(od->'mons') x where x->>'id' is not null;
    end if;
    for m in select x from jsonb_array_elements(d->'mons') x loop
      o := om -> (m->>'id');
      if o is not null then
        if m->'k' is distinct from o->'k' then m := jsonb_set(m, '{k}', o->'k'); why := why || 'endret art; '; end if;
        if m->'from' is distinct from o->'from' and o ? 'from' then m := jsonb_set(m, '{from}', o->'from'); end if;
        nl := least(50, public.pm_num(m->'lv')); dl := nl - public.pm_num(o->'lv');
        if dl > 0 then
          allow := least(dl, floor(w.lb)); w.lb := w.lb - allow;
          if allow < dl then why := why || 'nivå +' || dl || ' (lov ' || allow || '); '; end if;
          nl := public.pm_num(o->'lv') + allow;
        end if;
        if public.pm_num(m->'lv') <> nl then m := jsonb_set(m, '{lv}', to_jsonb(nl)); end if;
        ev := public.pm_num(m->'ev'); oev := public.pm_num(o->'ev');
        if ev > oev and ev > (case when nl >= 24 then 2 when nl >= 12 then 1 else 0 end) then
          -- utviklingsstein brukt i denne lagringen: ett trinn per stein, på hvilket nivå som helst
          if ev = oev + 1 and stones >= 1 then stones := stones - 1;
          else m := jsonb_set(m, '{ev}', to_jsonb(oev)); why := why || 'utvikling for tidlig; ';
          end if;
        end if;
        outm := outm || jsonb_build_array(m);
      else
        bkey := (select f from unnest(bfree) f where split_part(f, ':', 1) = case m->>'from' when 'ørkenboss' then 'desert' when 'havboss' then 'sea'
                     when 'fjellboss' then 'mtn' when 'Oslo-boss' then 'oslo' end limit 1);
        if bkey is not null or w.mb >= 1 or (spent >= 100 and m->>'from' = 'kjøpt') then
          if bkey is not null then null; elsif m->>'from' = 'kjøpt' and spent >= 100 then spent := spent - 100; bought := true; else w.mb := w.mb - 1; end if;
          -- nytt monster: høyst 15 nivåer over det sterkeste man har (og høyst 45), utenom gaver fra admin
          nl := case when admmon then 50 else least(45, greatest(15, mx + 15)) end;
          if bkey is not null then nl := greatest(nl, 45); bfree := array_remove(bfree, bkey); w.bossm := w.bossm || bkey; end if;
          if public.pm_num(m->'lv') > nl then m := jsonb_set(m, '{lv}', to_jsonb(nl)); why := why || 'nytt monster over nivå ' || nl || '; '; end if;
          if public.pm_num(m->'ev') > (case when public.pm_num(m->'lv') >= 24 then 2 when public.pm_num(m->'lv') >= 12 then 1 else 0 end) then
            m := jsonb_set(m, '{ev}', to_jsonb(case when public.pm_num(m->'lv') >= 24 then 2 when public.pm_num(m->'lv') >= 12 then 1 else 0 end));
          end if;
          outm := outm || jsonb_build_array(m);
        else
          why := why || 'nytt monster ' || coalesce(m->>'k', '?') || ' for raskt; ';
        end if;
      end if;
    end loop;
    if outm is distinct from d->'mons' then d := jsonb_set(d, '{mons}', outm); end if;
  end if;

  -- klær (wardrobe) og biler (cars): det som koster mynter, må betales med mynter brukt i samme lagring
  -- (myntene sjekkes mot fremgangen i databasen, så falske mynter hjelper ikke). Gratis ting koster av kvoten.
  -- Unntak: gaver fra admin (klær/bil, angring) og klær admin har låst på spilleren (cllock).
  select public.pm_num(x.data->'shopMul') into smul from public.docs x where x.path = 'global/settings';
  smul := case when coalesce(smul, 0) <= 0 then 1 else least(10, greatest(0.1, smul)) end;
  admw := admw || coalesce((select array_agg(v) from public.docs x, jsonb_array_elements_text(case when jsonb_typeof(x.data->'ids') = 'array' then x.data->'ids' else '[]'::jsonb end) v
                            where x.path = 'cllock/' || me and public.pm_mv_admin(x.data->>'by')), '{}');
  foreach k in array array['wardrobe', 'cars'] loop
    if jsonb_typeof(d->k) = 'array' then
      oarr := case when jsonb_typeof(od->k) = 'array' then od->k else '[]'::jsonb end;
      arr := '[]'::jsonb;
      for e in select x from jsonb_array_elements(d->k) x loop
        pz := public.pm_price(e #>> '{}');
        if oarr @> jsonb_build_array(e) or arr @> jsonb_build_array(e) then arr := arr || jsonb_build_array(e);
        elsif admundo or (e #>> '{}') = any(admw) then arr := arr || jsonb_build_array(e);
        elsif pz is not null then
          pz := greatest(1, round(pz * smul));
          if spent >= pz then spent := spent - pz; bought := true; arr := arr || jsonb_build_array(e);
          else why := why || 'ny ' || k || ' ' || (e #>> '{}') || ' uten å betale (' || pz || ' mynter, brukte ' || spent || '); ';
          end if;
        elsif w.ib >= 1 then w.ib := w.ib - 1; arr := arr || jsonb_build_array(e);
        else why := why || 'ny ' || k || ' ' || (e #>> '{}') || '; ';
        end if;
      end loop;
      if arr is distinct from d->k then d := jsonb_set(d, array[k], arr); end if;
    end if;
  end loop;

  -- gjenstander (items): økning koster av kvoten, eller av mynter brukt
  w.ib := w.ib + floor(spent / 25);
  oi := case when jsonb_typeof(od->'items') = 'object' then od->'items' else '{}'::jsonb end;
  ni := case when jsonb_typeof(d->'items') = 'object' then d->'items' else '{}'::jsonb end;
  for k, nv in select key, public.pm_num(value) from jsonb_each(ni) loop
    ov := public.pm_num(oi->k); inc := nv - ov;
    if inc > 0 then
      if inc <= floor(w.ib) then w.ib := w.ib - inc; if spent > 0 then bought := true; end if;
      else
        allow := greatest(0, floor(w.ib)); w.ib := w.ib - allow;
        ni := jsonb_set(ni, array[k], to_jsonb(ov + allow));
        why := why || k || ' +' || inc || ' (lov ' || allow || '); ';
      end if;
    end if;
  end loop;
  if jsonb_typeof(d->'items') = 'object' and ni is distinct from d->'items' then d := jsonb_set(d, '{items}', ni); end if;

  -- svar (tp): menneskelig tempo (inntil 150 på en gang, så 1 per 2. sekund)
  dt := greatest(0, extract(epoch from (now() - coalesce(w.aat, now()))));
  w.ab := greatest(w.ab, least(150, w.ab + 0.5 * dt));
  inc := public.pm_tpsum(d->'tp', 'n') - public.pm_tpsum(od->'tp', 'n');
  if inc > w.ab
     or public.pm_tpsum(d->'tp', 'ok') - public.pm_tpsum(od->'tp', 'ok') > greatest(0, inc) then
    d := case when od ? 'tp' then jsonb_set(d, '{tp}', od->'tp') else d - 'tp' end;
    why := why || 'svar +' || inc || ' (lov ' || floor(w.ab) || '); ';
  elsif inc > 0 then
    w.ab := w.ab - inc;
  end if;

  -- kjøpt noe: myntene som er brukt kan ikke vinnes tilbake gratis
  update public.pm_wallet set bossm = w.bossm, mb = w.mb, lb = w.lb, ib = w.ib, vat = now(), ab = w.ab, aat = now(),
    hw = case when bought then least(coalesce(hw, nc), nc) else hw end,
    hw_at = case when bought then now() else hw_at end
    where uid = me;

  if why <> '' then
    insert into public.pm_audit(op, path, why) values ('UPDATE', new.path, 'verdivakt: ' || left(why, 900));
    new.data := d;
  elsif d is distinct from coalesce(new.data, '{}'::jsonb) then
    new.data := d;
  end if;
  return new;
end
$$;

drop trigger if exists pm_verdi_trg on public.docs;
create trigger pm_verdi_trg
  before insert or update on public.docs
  for each row execute function public.pm_verdi();
revoke execute on function public.pm_verdi() from public, anon, authenticated;

-- Se hva verdivakten har stoppet:
--   select at, uid, path, why from public.pm_audit where why like 'verdivakt%' order by at desc limit 50;

-- Det andre ser: klær i profilen og inventaret (inv/<spiller>) skal stemme med den lagrede fremgangen
create or replace function public.pm_okclo(v text, wd jsonb, lk jsonb) returns boolean
language sql immutable as $$
  select v is null or v in ('hat-none','sk-none','cap-r','sk-b','none','mouth-none','bling-none') or v like 'hud-%'
         or coalesce(wd, '[]'::jsonb) ? v or coalesce(lk, '[]'::jsonb) ? v
$$;

create or replace function public.pm_saneo(o jsonb, wd jsonb, lk jsonb) returns jsonb
language plpgsql immutable as $$
declare
  dflt jsonb := '{"hat":"cap-r","shirt":"sk-b","acc":"none","skin":"hud-1","mouth":"mouth-none","bling":"bling-none"}';
  k text;
begin
  if jsonb_typeof(o) <> 'object' then return o; end if;
  for k in select jsonb_object_keys(dflt) loop
    if o ? k and not public.pm_okclo(o->>k, wd, lk) then o := jsonb_set(o, array[k], dflt->k); end if;
  end loop;
  return o;
end
$$;

create or replace function public.pm_look() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  me text := auth.uid()::text;
  st jsonb; lk jsonb; d jsonb; o2 jsonb;
begin
  if me is null or public.pm_mv_admin(me) then return new; end if;
  if new.path not in ('profiles/' || me, 'inv/' || me) then return new; end if;
  select x.data into st from public.docs x where x.path = 'data/users/' || me || '/state';
  if st is null then return new; end if;
  select x.data->'ids' into lk from public.docs x where x.path = 'cllock/' || me;
  d := coalesce(new.data, '{}'::jsonb);
  if d ? 'o' then
    o2 := public.pm_saneo(d->'o', st->'wardrobe', lk);
    if o2 is distinct from d->'o' then d := jsonb_set(d, '{o}', o2); end if;
  end if;
  if new.path = 'inv/' || me then
    -- bare det som finnes i fremgangen, og ikke høyere nivå eller flere enn der
    if jsonb_typeof(d->'mons') = 'array' then
      d := jsonb_set(d, '{mons}', coalesce((select jsonb_agg(m || jsonb_build_object('lv', least(public.pm_num(m->'lv'), public.pm_num(sm->'lv')), 'k', sm->'k'))
             from jsonb_array_elements(d->'mons') m
             join lateral (select x from jsonb_array_elements(case when jsonb_typeof(st->'mons') = 'array' then st->'mons' else '[]'::jsonb end) x
                           where x->>'id' = m->>'id' limit 1) q(sm) on true), '[]'::jsonb));
    end if;
    if jsonb_typeof(d->'items') = 'object' then
      d := jsonb_set(d, '{items}', coalesce((select jsonb_object_agg(key, to_jsonb(least(public.pm_num(value), public.pm_num(st#>array['items', key]))))
             from jsonb_each(d->'items')), '{}'::jsonb));
    end if;
    if jsonb_typeof(d->'cars') = 'array' then
      d := jsonb_set(d, '{cars}', coalesce((select jsonb_agg(e) from jsonb_array_elements(d->'cars') e where coalesce(st->'cars', '[]'::jsonb) @> jsonb_build_array(e)), '[]'::jsonb));
    end if;
    if jsonb_typeof(d->'w') = 'array' then
      d := jsonb_set(d, '{w}', coalesce((select jsonb_agg(e) from jsonb_array_elements(d->'w') e where coalesce(st->'wardrobe', '[]'::jsonb) @> jsonb_build_array(e)), '[]'::jsonb));
    end if;
  end if;
  if d is distinct from coalesce(new.data, '{}'::jsonb) then new.data := d; end if;
  return new;
end
$$;

drop trigger if exists pm_look_trg on public.docs;
create trigger pm_look_trg
  before insert or update on public.docs
  for each row execute function public.pm_look();
revoke execute on function public.pm_look() from public, anon, authenticated;
