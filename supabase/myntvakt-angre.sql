-- Prosjektmon: slå av myntvakten (angrer supabase/myntvakt.sql). Loggen pm_audit beholdes.
drop trigger if exists pm_mynt_trg on public.docs;
drop function if exists public.pm_mynt();
drop trigger if exists pm_mynt_pay_trg on public.docs;
drop function if exists public.pm_mynt_pay();
