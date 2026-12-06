-- Prosjektmon: slå av betalingsvakten (angrer supabase/betalingsvakt.sql)
drop trigger if exists pm_pay_trg on public.docs;
drop function if exists public.pm_pay();
update public.pm_wallet set out = 0, paid = 0;
