-- Angrer kasinovakt.sql (kasinoet trekker da kortene i appen igjen, og myntvakten setter ned store gevinster)
drop function if exists public.pm_casino(text, text, numeric);
drop function if exists public.pm_cas_take(text, numeric);
drop function if exists public.pm_cas_win(text, numeric);
drop function if exists public.pm_cas_best7(int[]);
drop function if exists public.pm_cas_ev5(int[]);
drop function if exists public.pm_cas_bj(int[]);
drop function if exists public.pm_cas_shoe(int);
drop table if exists public.pm_cas;
