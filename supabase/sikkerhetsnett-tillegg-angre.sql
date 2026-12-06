-- Prosjektmon: angrer supabase/sikkerhetsnett-tillegg.sql (rettighetene som ble fjernet, kommer ikke tilbake).
drop trigger if exists pm_guard2_trg on public.docs;
drop trigger if exists pm_prof_trg on public.docs;
drop function if exists public.pm_guard2();
drop function if exists public.pm_rule2(text, text, text, jsonb, jsonb);
drop function if exists public.pm_prof();
drop policy if exists docs_read on public.docs;
create policy docs_read on public.docs for select to authenticated using ((parent <> 'prog') or (id = auth.uid()::text) or public.is_owner());
