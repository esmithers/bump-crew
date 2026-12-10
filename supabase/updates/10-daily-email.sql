-- Daily email: each person can get the day's notifications in one evening email.
alter table public.notif_prefs add column if not exists email_daily boolean not null default false;

-- Notifications waiting for tonight's email. Only the server reads or writes this.
create table if not exists public.email_queue (
  id         bigint generated always as identity primary key,
  email      text not null,
  title      text not null,
  body       text not null,
  url        text,
  created_at timestamptz not null default now()
);
alter table public.email_queue enable row level security;
revoke all on public.email_queue from anon, authenticated;
grant all on public.email_queue to service_role;

-- 02:00 UTC is 8pm in Iowa (9pm during daylight time).
select cron.unschedule('bump-crew-evening') where exists (select 1 from cron.job where jobname = 'bump-crew-evening');
select cron.schedule('bump-crew-evening', '0 2 * * *', $cron$
  select net.http_post(
    url     := 'https://ovyhoxpbpezorbpupuiy.supabase.co/functions/v1/notify',
    body    := '{"type":"evening"}'::jsonb,
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-bump-secret', (select notify_secret from public.push_config where id = 1))
  );
$cron$);
