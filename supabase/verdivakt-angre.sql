-- Prosjektmon: slå av verdivakten (angrer supabase/verdivakt.sql). Loggen pm_audit beholdes.
drop trigger if exists pm_verdi_trg on public.docs;
drop function if exists public.pm_verdi();
drop trigger if exists pm_look_trg on public.docs;
drop function if exists public.pm_look();
