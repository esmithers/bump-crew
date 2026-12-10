-- The Ideas tab: feedback and wishes from the crew. Safe to run more than once.

create table if not exists public.ideas (
  id         uuid primary key default gen_random_uuid(),
  kind       text not null default 'wish' check (kind in ('wish','better','fun','broken')),
  body       text not null check (char_length(body) between 1 and 1000),
  private    boolean not null default false,
  status     text not null default 'new' check (status in ('new','planned','done','notnow')),
  email      text not null default lower(auth.jwt() ->> 'email'),
  created_at timestamptz not null default now()
);
create table if not exists public.idea_votes (
  idea_id uuid not null references public.ideas(id) on delete cascade,
  email   text not null default lower(auth.jwt() ->> 'email'),
  primary key (idea_id, email)
);
alter table public.ideas enable row level security;
alter table public.idea_votes enable row level security;
grant select, insert, update, delete on public.ideas, public.idea_votes to authenticated, service_role;
revoke all on public.ideas, public.idea_votes from anon;

-- Ideas: everyone reads shared ones; private ones are for the author and admins only.
drop policy if exists ideas_read   on public.ideas;
drop policy if exists ideas_insert on public.ideas;
drop policy if exists ideas_update on public.ideas;
drop policy if exists ideas_delete on public.ideas;
create policy ideas_read   on public.ideas for select to authenticated using (public.my_role() is not null and (not private or email = public.my_email() or public.my_role() = 'admin'));
create policy ideas_insert on public.ideas for insert to authenticated with check (public.my_role() is not null and email = public.my_email() and status = 'new');
create policy ideas_update on public.ideas for update to authenticated using (public.my_role() = 'admin') with check (public.my_role() = 'admin');
create policy ideas_delete on public.ideas for delete to authenticated using (email = public.my_email() or public.my_role() = 'admin');

drop policy if exists idea_votes_read   on public.idea_votes;
drop policy if exists idea_votes_insert on public.idea_votes;
drop policy if exists idea_votes_delete on public.idea_votes;
create policy idea_votes_read   on public.idea_votes for select to authenticated using (public.my_role() is not null);
create policy idea_votes_insert on public.idea_votes for insert to authenticated with check (public.my_role() is not null and email = public.my_email());
create policy idea_votes_delete on public.idea_votes for delete to authenticated using (email = public.my_email());

do $$ begin alter publication supabase_realtime add table public.ideas;      exception when duplicate_object then null; end $$;
do $$ begin alter publication supabase_realtime add table public.idea_votes; exception when duplicate_object then null; end $$;
