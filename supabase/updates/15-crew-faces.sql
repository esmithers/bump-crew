-- Crew faces: a profile photo for everyone on the crew, plus photos of the people and pets they bring along
-- (kids, partners, dogs, cats...). Also lets each person say how they're related to the parents.
-- Photo files live in the existing private 'bump' storage bucket under faces/, read with signed URLs like bump photos.
-- Safe to run more than once. Everything here is visible to signed-in crew members and nobody else.

create table if not exists public.crew_faces (
  id         uuid primary key default gen_random_uuid(),
  email      text not null default lower(auth.jwt() ->> 'email'),
  kind       text not null default 'other' check (kind in ('me','kid','pet','partner','other')),
  name       text not null check (char_length(name) between 1 and 40),
  note       text check (char_length(note) <= 80),
  path       text not null check (path like 'faces/%'),
  created_at timestamptz not null default now()
);
-- At most one profile photo ('me') per person.
create unique index if not exists crew_faces_one_me on public.crew_faces (email) where kind = 'me';
create index if not exists crew_faces_email on public.crew_faces (email);

alter table public.crew_faces enable row level security;
grant select, insert, delete on public.crew_faces to authenticated, service_role;
revoke all on public.crew_faces from anon;

drop policy if exists faces_read   on public.crew_faces;
drop policy if exists faces_insert on public.crew_faces;
drop policy if exists faces_delete on public.crew_faces;
create policy faces_read   on public.crew_faces for select to authenticated using (public.my_role() is not null);
create policy faces_insert on public.crew_faces for insert to authenticated with check (public.my_role() is not null and email = public.my_email());
create policy faces_delete on public.crew_faces for delete to authenticated using (email = public.my_email() or public.my_role() = 'admin');

-- How each person is related to the parents, from the baby's point of view ("Grandma · Laura's side"),
-- and whether they have been through the short "tell us about you" welcome.
alter table public.members add column if not exists kin      text check (kin in ('grandma','grandpa','great_grandma','great_grandpa','aunt','uncle','cousin','godparent','friend','other'));
alter table public.members add column if not exists kin_side text check (kin_side in ('mom','dad','both'));
alter table public.members add column if not exists kin_note text check (char_length(kin_note) <= 40);
alter table public.members add column if not exists profile_done_at timestamptz;

-- Members can't edit the members table (only admins can, through members_write, and that still works for
-- renaming anyone or setting anyone's kin). These two functions let a person change only their OWN row:
-- their display name and how they're related to the baby. Nothing else on the row can be touched.
create or replace function public.set_my_profile(name text, side text, kin text, note text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if public.my_role() is null then raise exception 'not allowed'; end if;
  if set_my_profile.side is not null and set_my_profile.side not in ('mom','dad','both') then raise exception 'bad side'; end if;
  if set_my_profile.kin is not null and set_my_profile.kin not in ('grandma','grandpa','great_grandma','great_grandpa','aunt','uncle','cousin','godparent','friend','other') then raise exception 'bad kin'; end if;
  update public.members set
    display_name    = coalesce(nullif(left(trim(coalesce(set_my_profile.name, '')), 40), ''), display_name),
    kin_side        = set_my_profile.side,
    kin             = set_my_profile.kin,
    kin_note        = nullif(left(trim(coalesce(set_my_profile.note, '')), 40), ''),
    profile_done_at = coalesce(profile_done_at, now())
  where email = public.my_email();
end $$;
revoke all on function public.set_my_profile(text, text, text, text) from public;
grant execute on function public.set_my_profile(text, text, text, text) to authenticated;

-- "Skip for now" on the welcome: remember that this person has seen it.
create or replace function public.skip_my_profile() returns void
language plpgsql security definer set search_path = public as $$
begin
  update public.members set profile_done_at = coalesce(profile_done_at, now()) where email = public.my_email();
end $$;
revoke all on function public.skip_my_profile() from public;
grant execute on function public.skip_my_profile() to authenticated;
