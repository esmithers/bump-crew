-- Bump Crew: daily reminders (appointments tomorrow + "new week" notes).
-- Optional. Run this once in the SQL Editor AFTER you deploy the notify function (SETUP.md step 6).
-- Replace the two placeholders first:
--   YOUR-PROJECT-ID      your Supabase project id (the part before .supabase.co)
--   YOUR-NOTIFY-SECRET   the same NOTIFY_SECRET you set on the function

create extension if not exists pg_cron;
create extension if not exists pg_net;

-- Runs every day at 14:00 UTC (8:00 am in Iowa in winter, 9:00 am in summer).
select cron.unschedule('bump-crew-daily') where exists (select 1 from cron.job where jobname = 'bump-crew-daily');
select cron.schedule('bump-crew-daily', '0 14 * * *', $$
  select net.http_post(
    url     := 'https://YOUR-PROJECT-ID.supabase.co/functions/v1/notify',
    headers := '{"Content-Type":"application/json","x-bump-secret":"YOUR-NOTIFY-SECRET"}'::jsonb,
    body    := '{"type":"daily"}'::jsonb
  );
$$);
