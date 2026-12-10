-- Helping hands: the crew signs up to help in the first weeks home (dinner, groceries, the pets, chores, a visit).
-- Days are counted from the birth: day 1 is the day the baby is born. Before the birth the app shows
-- dates estimated from the due date, and they move by themselves once the birth date is entered.
-- Safe to run more than once. Everything here is visible to the whole crew and nobody else.

create table if not exists public.help_slots (
  id         uuid primary key default gen_random_uuid(),
  day        int  not null check (day between 1 and 42),
  kind       text not null default 'meal' check (kind in ('meal','groceries','pets','chores','visit')),
  note       text check (char_length(note) <= 140),
  email      text not null default lower(auth.jwt() ->> 'email'),
  created_at timestamptz not null default now()
);
-- One dinner per day, so nobody ends up with three lasagnas.
create unique index if not exists help_slots_one_meal on public.help_slots (day) where kind = 'meal';

alter table public.help_slots enable row level security;
grant select, insert, delete on public.help_slots to authenticated, service_role;
revoke all on public.help_slots from anon;

drop policy if exists help_read   on public.help_slots;
drop policy if exists help_insert on public.help_slots;
drop policy if exists help_delete on public.help_slots;
create policy help_read   on public.help_slots for select to authenticated using (public.my_role() is not null);
create policy help_insert on public.help_slots for insert to authenticated with check (public.my_role() is not null and email = public.my_email());
create policy help_delete on public.help_slots for delete to authenticated using (email = public.my_email() or public.my_role() = 'admin' or public.my_relation() in ('mom','partner'));

-- A note from mom and dad shown above the sign-up ("No visitors before day 5, please").
alter table public.settings add column if not exists help_note text check (char_length(help_note) <= 280);

-- Mom, dad and admins can set that note. (Settings are otherwise admin-only, and mom and dad may not be admins.)
create or replace function public.set_help_note(t text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not (public.my_role() = 'admin' or public.my_relation() in ('mom','partner')) then
    raise exception 'not allowed';
  end if;
  update public.settings set help_note = nullif(left(trim(t), 280), ''), updated_at = now() where id = 1;
end $$;
revoke all on function public.set_help_note(text) from public;
grant execute on function public.set_help_note(text) to authenticated;
