-- Prosjektmon: slå av sikkerhetsnettet (angrer supabase/sikkerhetsnett.sql).
-- Databasen blir som før sikkerhetsnettet. Loggen pm_audit og eventuelle sikkerhetskopier beholdes.
drop trigger if exists pm_guard_trg on public.docs;
drop function if exists public.pm_guard();
drop function if exists public.pm_rule(text, text, text, jsonb, jsonb);
