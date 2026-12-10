-- Laura's weekly list (cravings, can't-stands...) and the parents' journal. Safe to run more than once.

create table if not exists public.mom_week (
  id         uuid primary key default gen_random_uuid(),
  week       int not null check (week between 1 and 45),
  kind       text not null check (kind in ('craving','cant','symptom','mood','loving','sleep','weird')),
  text       text not null check (char_length(text) between 1 and 120),
  email      text not null default lower(auth.jwt() ->> 'email'),
  created_at timestamptz not null default now()
);
alter table public.mom_week enable row level security;
grant select, insert, update, delete on public.mom_week to authenticated, service_role;
revoke all on public.mom_week from anon;
-- Everyone reads; only mom adds and removes.
drop policy if exists mom_week_read   on public.mom_week;
drop policy if exists mom_week_insert on public.mom_week;
drop policy if exists mom_week_delete on public.mom_week;
create policy mom_week_read   on public.mom_week for select to authenticated using (public.my_role() is not null);
create policy mom_week_insert on public.mom_week for insert to authenticated with check (public.my_relation() = 'mom' and email = public.my_email());
create policy mom_week_delete on public.mom_week for delete to authenticated using (email = public.my_email());

create table if not exists public.journal (
  id         uuid primary key default gen_random_uuid(),
  email      text not null default lower(auth.jwt() ->> 'email'),
  day        date not null default current_date,
  body       text not null check (char_length(body) between 1 and 5000),
  share      text not null default 'me' check (share in ('me','parents','crew')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.journal enable row level security;
grant select, insert, update, delete on public.journal to authenticated, service_role;
revoke all on public.journal from anon;
-- Only mom and dad write. Each entry is private, shared between the two of them, or shared with the crew.
drop policy if exists journal_read   on public.journal;
drop policy if exists journal_insert on public.journal;
drop policy if exists journal_update on public.journal;
drop policy if exists journal_delete on public.journal;
create policy journal_read on public.journal for select to authenticated using (
  email = public.my_email()
  or (share = 'parents' and public.my_relation() in ('mom','partner'))
  or (share = 'crew' and public.my_role() is not null));
create policy journal_insert on public.journal for insert to authenticated with check (public.my_relation() in ('mom','partner') and email = public.my_email());
create policy journal_update on public.journal for update to authenticated using (email = public.my_email()) with check (email = public.my_email());
create policy journal_delete on public.journal for delete to authenticated using (email = public.my_email());

do $$ begin alter publication supabase_realtime add table public.mom_week; exception when duplicate_object then null; end $$;
do $$ begin alter publication supabase_realtime add table public.journal;  exception when duplicate_object then null; end $$;
