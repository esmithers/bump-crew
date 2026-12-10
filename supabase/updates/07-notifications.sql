-- Notifications without hand-copied secrets: the server makes and keeps its own keys. Safe to run more than once.
create extension if not exists pg_net;
create extension if not exists pg_cron;

create table if not exists public.push_config (
  id            int primary key default 1 check (id = 1),
  vapid_public  text,
  vapid_private text,
  notify_secret text not null default encode(extensions.gen_random_bytes(24), 'hex')
);
alter table public.push_config enable row level security;
revoke all on public.push_config from anon, authenticated;
grant all on public.push_config to service_role;
insert into public.push_config (id) values (1) on conflict (id) do nothing;

-- The app reads the public key (it's meant to be public).
create or replace function public.vapid_public() returns text
language sql stable security definer set search_path = public as $$
  select vapid_public from public.push_config where id = 1
$$;
revoke all on function public.vapid_public() from public;
grant execute on function public.vapid_public() to authenticated;

-- New posts and photos tell the notify function.
create or replace function public.notify_hook() returns trigger
language plpgsql security definer set search_path = public, extensions as $$
declare s text;
begin
  select notify_secret into s from public.push_config where id = 1;
  perform net.http_post(
    url     := 'https://ovyhoxpbpezorbpupuiy.supabase.co/functions/v1/notify',
    body    := jsonb_build_object('type', 'INSERT', 'table', TG_TABLE_NAME, 'record', to_jsonb(NEW)),
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-bump-secret', s)
  );
  return NEW;
end $$;
revoke all on function public.notify_hook() from public;
drop trigger if exists posts_notify  on public.posts;
drop trigger if exists photos_notify on public.photos;
create trigger posts_notify  after insert on public.posts  for each row execute function public.notify_hook();
create trigger photos_notify after insert on public.photos for each row execute function public.notify_hook();

-- Daily: appointment reminders and "new week" notes, 8 am Central in winter.
select cron.unschedule('bump-crew-daily') where exists (select 1 from cron.job where jobname = 'bump-crew-daily');
select cron.schedule('bump-crew-daily', '0 14 * * *', $cron$
  select net.http_post(
    url     := 'https://ovyhoxpbpezorbpupuiy.supabase.co/functions/v1/notify',
    body    := '{"type":"daily"}'::jsonb,
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-bump-secret', (select notify_secret from public.push_config where id = 1))
  );
$cron$);
