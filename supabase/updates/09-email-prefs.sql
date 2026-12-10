-- Email options for notifications. Safe to run more than once.
alter table public.notif_prefs add column if not exists email_weekly  boolean not null default true;
alter table public.notif_prefs add column if not exists email_instant boolean not null default false;
