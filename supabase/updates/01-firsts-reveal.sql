-- Baby's firsts and the big reveal. Safe to run more than once.

alter table public.settings add column if not exists reveal_text text check (char_length(reveal_text) <= 120);
alter table public.settings add column if not exists reveal_at   timestamptz;

create table if not exists public.firsts (
  id         uuid primary key default gen_random_uuid(),
  title      text not null check (char_length(title) between 1 and 80),
  happened_on date not null,
  note       text check (char_length(note) <= 280),
  email      text not null default lower(auth.jwt() ->> 'email'),
  created_at timestamptz not null default now()
);
alter table public.firsts enable row level security;
grant select, insert, update, delete on public.firsts to authenticated, service_role;
revoke all on public.firsts from anon;

-- firsts: the crew reads and adds; remove your own (admins can remove any).
drop policy if exists firsts_read   on public.firsts;
drop policy if exists firsts_insert on public.firsts;
drop policy if exists firsts_delete on public.firsts;
create policy firsts_read   on public.firsts for select to authenticated using (public.my_role() is not null);
create policy firsts_insert on public.firsts for insert to authenticated with check (public.my_role() is not null and email = public.my_email());
create policy firsts_delete on public.firsts for delete to authenticated using (email = public.my_email() or public.my_role() = 'admin');

do $$ begin
  alter publication supabase_realtime add table public.firsts;
exception when duplicate_object then null; end $$;
