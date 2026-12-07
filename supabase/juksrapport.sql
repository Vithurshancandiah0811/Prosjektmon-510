-- Prosjektmon: juksrapport for admin (jukseloggen i Admin)
-- Kan kjøres på nytt. Angres med: drop function if exists public.pm_admin_juks(int);
--
-- Vaktene i databasen (sikkerhetsnett, myntvakt, verdivakt, betalingsvakt) skriver hvert stoppet forsøk i pm_audit,
-- som ingen spillere kan lese. Denne funksjonen lar bare admin se dem, slått sammen per forsøk:
--  * stoppet: forsøket ble stoppet helt
--  * lyktes delvis: myntvakten satte ned tallet, men noe slapp gjennom (inntil kvoten man ellers kunne tjent)
-- Automatiske rettinger av statistikk og appens egne «mottatt»-merker på gaver regnes ikke som juks.

create or replace function public.pm_admin_juks(p_days int default 7) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare me text := auth.uid()::text;
begin
  if me is null or not public.pm_is_admin(me) then raise exception 'Bare for admin'; end if;
  return coalesce((
    select jsonb_agg(x order by x.sist desc) from (
      select a.uid::text as by,
             regexp_replace(regexp_replace(a.why, '[0-9][0-9.e+]*', 'N', 'g'), '\(satt til N(, slapp gjennom N)?\)', '', 'g') as hva,
             min(a.why) as eks,
             split_part(a.path, '/', 1) as hvor,
             count(*) as n,
             (extract(epoch from min(a.at)) * 1000)::bigint as forst,
             (extract(epoch from max(a.at)) * 1000)::bigint as sist,
             -- det som slapp gjennom: myntvakten skriver «slapp gjennom N» (kvoten spilleren fikk beholde).
             -- eldre rader mangler det: da regnes (satt til - før), høyst 2500, og vises som «opptil»
             sum(coalesce((regexp_match(a.why, 'mynter [0-9.]+ -> [0-9.e+]+ \(satt til [0-9.]+, slapp gjennom ([0-9.]+)\)'))[1]::numeric,
                          least(2500, greatest(0, coalesce((regexp_match(a.why, 'mynter ([0-9.]+) -> [0-9.e+]+ \(satt til ([0-9.]+)\)'))[2]::numeric
                                                       - (regexp_match(a.why, 'mynter ([0-9.]+) -> [0-9.e+]+ \(satt til ([0-9.]+)\)'))[1]::numeric, 0))))) as mynter,
             sum(coalesce((regexp_match(a.why, 'XP [0-9.]+ -> [0-9.e+]+ \(satt til [0-9.]+, slapp gjennom ([0-9.]+)\)'))[1]::numeric,
                          least(2500, greatest(0, coalesce((regexp_match(a.why, 'XP ([0-9.]+) -> [0-9.e+]+ \(satt til ([0-9.]+)\)'))[2]::numeric
                                                       - (regexp_match(a.why, 'XP ([0-9.]+) -> [0-9.e+]+ \(satt til ([0-9.]+)\)'))[1]::numeric, 0))))) as xp,
             bool_or(a.why ~ 'satt til [0-9.]+\)') as ca
      from public.pm_audit a
      where a.at > now() - make_interval(days => greatest(1, least(60, coalesce(p_days, 7))))
        and a.uid is not null
        and a.why not like 'verdivakt: dagens svar%'
        and a.why not like 'verdivakt: svar i statistikken%'
        and not (a.path ~ '^gifts/' and a.op = 'UPDATE' and a.new_data ? 'got')
      group by a.uid, 2, 4, date_trunc('hour', a.at)
      order by 7 desc
      limit 300
    ) x), '[]'::jsonb);
end $$;
revoke execute on function public.pm_admin_juks(int) from public, anon;
grant execute on function public.pm_admin_juks(int) to authenticated;
