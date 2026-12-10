-- Tell people when their idea is planned or done.
alter table public.notif_prefs add column if not exists ideas_how text check (ideas_how in ('push','email','both','off'));

create or replace function public.idea_status_hook() returns trigger
language plpgsql security definer set search_path = public, extensions as $$
declare s text;
begin
  if NEW.status is distinct from OLD.status and NEW.status in ('planned','done') then
    select notify_secret into s from public.push_config where id = 1;
    perform net.http_post(
      url     := 'https://ovyhoxpbpezorbpupuiy.supabase.co/functions/v1/notify',
      body    := jsonb_build_object('type', 'UPDATE', 'table', 'ideas', 'record', to_jsonb(NEW)),
      headers := jsonb_build_object('Content-Type', 'application/json', 'x-bump-secret', s)
    );
  end if;
  return NEW;
end $$;
revoke all on function public.idea_status_hook() from public;
drop trigger if exists ideas_status_notify on public.ideas;
create trigger ideas_status_notify after update of status on public.ideas for each row execute function public.idea_status_hook();
