-- Bare leser: hvor får en spiller mynter fra? Endrer ingenting.
-- Bytt ut 'sem' og 'tyrone' under hvis du vil sjekke en annen spiller.
with p as (
  select id, data->>'name' as navn from public.docs
  where parent = 'profiles' and (data->>'name' ilike '%sem%' or data->>'name' ilike '%tyrone%')
)
select json_build_object(
  'spillere', (select json_agg(json_build_object(
      'id', p.id, 'navn', p.navn,
      'mynter', (select d.data->'coins' from public.docs d where d.path = 'data/users/' || p.id || '/state'),
      'xp', (select d.data->'xp' from public.docs d where d.path = 'data/users/' || p.id || '/state'),
      'er_admin', public.pm_is_admin(p.id),
      'i_owners', exists(select 1 from public.owners o where o.uid::text = p.id))) from p),
  'adminlister', (select json_agg(json_build_object('sti', path, 'data', data)) from public.docs
      where path in ('config/admins', 'global/admins')),
  'overforinger_til_dem', (select json_agg(t order by t.at desc) from (
      select d.data->>'kind' as kind, d.data->>'from' as fra_id, d.data->>'fromName' as fra, d.data->>'to' as til,
             d.data->'n' as antall, d.data->>'note' as notat, to_timestamp((d.data->>'at')::numeric / 1000) as at
      from public.docs d where d.parent = 'txlog'
        and (d.data->>'to' in (select id from p) or d.data->>'from' in (select id from p))
      order by (d.data->>'at')::numeric desc limit 60) t),
  'mynter_over_tid', (select json_agg(b order by b.tid) from (
      select d.path, d.updated_at as tid, d.data->'coins' as mynter, d.data->'xp' as xp
      from public.docs d where d.path like 'bk/%' and split_part(d.path, '/', 2) in (select id from p)
      order by d.updated_at desc limit 40) b),
  'kasino', (select json_agg(json_build_object('id', id, 'data', data)) from public.docs
      where parent = 'caslost' and id in (select id from p)),
  'stoppet_av_sikkerhetsnettet', (select json_agg(a order by a.at desc) from (
      select at, op, path, why, new_data from public.pm_audit
      where uid::text in (select id from p) order by at desc limit 40) a)
) as svar;
