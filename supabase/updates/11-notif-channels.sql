-- Each kind of notification gets its own channel (phone, email, both, off) and timing (now, daily, weekly roundup).
alter table public.notif_prefs add column if not exists updates_how  text check (updates_how  in ('push','email','both','off'));
alter table public.notif_prefs add column if not exists updates_when text check (updates_when in ('now','daily','weekly'));
alter table public.notif_prefs add column if not exists photos_how   text check (photos_how   in ('push','email','both','off'));
alter table public.notif_prefs add column if not exists photos_when  text check (photos_when  in ('now','daily','weekly'));
alter table public.notif_prefs add column if not exists appts_how    text check (appts_how    in ('push','email','both','off'));
alter table public.notif_prefs add column if not exists weekly_how   text check (weekly_how   in ('push','email','both','off'));

-- Carry over what people already picked with the old switches.
update public.notif_prefs set
  updates_how  = coalesce(updates_how,  case when updates = false then 'off' when email_instant or email_daily then 'both' else 'push' end),
  updates_when = coalesce(updates_when, case when email_daily then 'daily' else 'now' end),
  photos_how   = coalesce(photos_how,   case when photos  = false then 'off' when email_instant or email_daily then 'both' else 'push' end),
  photos_when  = coalesce(photos_when,  case when email_daily then 'daily' else 'now' end),
  appts_how    = coalesce(appts_how,    case when appts   = false then 'off' when email_instant then 'both' else 'push' end),
  weekly_how   = coalesce(weekly_how,   case when weekly = false and email_weekly = false then 'off' when weekly = false then 'email' when email_weekly = false then 'push' else 'both' end);

-- The roundup queue now covers phone and email, daily and weekly.
alter table public.email_queue add column if not exists how  text not null default 'email';
alter table public.email_queue add column if not exists freq text not null default 'daily';
