-- Bump Crew database setup
-- Run this once in Supabase: SQL Editor > New query > paste > Run.
-- BEFORE RUNNING: change the email in the last section to your own.

-- ---------- Tables ----------

-- Who is allowed in. Only emails in this table can read or write anything.
create table if not exists public.members (
  email        text primary key check (email = lower(email)),
  role         text not null default 'member' check (role in ('admin','member')),
  display_name text check (char_length(display_name) <= 40),
  -- Who they are to mom; picks which "how can I support her" ideas they see.
  relation     text not null default 'crew' check (relation in ('partner','mom','crew')),
  added_at     timestamptz not null default now()
);
-- (Safe to re-run on a database made with an earlier version of this file.)
alter table public.members add column if not exists relation text not null default 'crew' check (relation in ('partner','mom','crew'));

-- One row only: the pregnancy details.
create table if not exists public.settings (
  id         int primary key default 1 check (id = 1),
  mom        text check (char_length(mom) <= 40),
  partner    text check (char_length(partner) <= 40),
  due        date not null,
  nick       text check (char_length(nick) <= 40),
  born       date,
  updated_at timestamptz not null default now()
);

create table if not exists public.posts (
  id           uuid primary key default gen_random_uuid(),
  kind         text not null check (kind in ('update','appt','first','craving')),
  date         date not null,
  text         text not null check (char_length(text) between 1 and 1000),
  author_email text not null default lower(auth.jwt() ->> 'email'),
  created_at   timestamptz not null default now()
);

-- One guess per person.
create table if not exists public.guesses (
  email      text primary key default lower(auth.jwt() ->> 'email'),
  date       date not null,
  lb         int not null check (lb between 1 and 14),
  oz         int not null default 0 check (oz between 0 and 15),
  extra      text check (char_length(extra) <= 80),
  updated_at timestamptz not null default now()
);

-- Emoji reactions on posts (one of each kind per person per post).
create table if not exists public.reactions (
  post_id    uuid not null references public.posts(id) on delete cascade,
  email      text not null default lower(auth.jwt() ->> 'email'),
  kind       text not null check (kind in ('heart','laugh','aww','party')),
  created_at timestamptz not null default now(),
  primary key (post_id, email, kind)
);

-- Bump photos, one or more per week. The image files live in the private 'bump' storage bucket.
create table if not exists public.photos (
  id           uuid primary key default gen_random_uuid(),
  week         int not null check (week between 1 and 45),
  path         text not null unique,
  author_email text not null default lower(auth.jwt() ->> 'email'),
  created_at   timestamptz not null default now()
);

-- Baby name ideas and votes.
create table if not exists public.names (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 1 and 40),
  kind       text not null default 'any' check (kind in ('any','girl','boy')),
  email      text not null default lower(auth.jwt() ->> 'email'),
  created_at timestamptz not null default now()
);
-- Private names: only mom and dad see them (update 12).
alter table public.names add column if not exists private boolean not null default false;
create table if not exists public.name_votes (
  name_id uuid not null references public.names(id) on delete cascade,
  email   text not null default lower(auth.jwt() ->> 'email'),
  primary key (name_id, email)
);

-- Shared to-do list and registry. Anyone can claim an item or check it off.
create table if not exists public.todos (
  id         uuid primary key default gen_random_uuid(),
  list       text not null check (list in ('todo','registry')),
  title      text not null check (char_length(title) between 1 and 120),
  link       text check (link is null or (link ~ '^https://' and char_length(link) <= 500)),
  claimed_by text,
  done       boolean not null default false,
  email      text not null default lower(auth.jwt() ->> 'email'),
  created_at timestamptz not null default now()
);

-- Songs the crew suggests for a week number.
create table if not exists public.song_picks (
  id         uuid primary key default gen_random_uuid(),
  week       int not null check (week between 1 and 45),
  title      text not null check (char_length(title) between 1 and 100),
  artist     text not null check (char_length(artist) between 1 and 100),
  email      text not null default lower(auth.jwt() ->> 'email'),
  created_at timestamptz not null default now()
);

-- Letters to the baby. Sealed: only the writer can read one until the birth date is entered.
create table if not exists public.letters (
  id         uuid primary key default gen_random_uuid(),
  body       text not null check (char_length(body) between 1 and 5000),
  email      text not null default lower(auth.jwt() ->> 'email'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Notes for mom, each set for a week. She sees a note only once its week arrives.
create table if not exists public.notes (
  id         uuid primary key default gen_random_uuid(),
  week       int not null check (week between 1 and 45),
  body       text not null check (char_length(body) between 1 and 1000),
  email      text not null default lower(auth.jwt() ->> 'email'),
  created_at timestamptz not null default now()
);

-- Notifications: each person's choices, and the phones they turned notifications on for.
create table if not exists public.notif_prefs (
  email   text primary key default lower(auth.jwt() ->> 'email'),
  updates boolean not null default true,
  photos  boolean not null default true,
  appts   boolean not null default true,
  weekly  boolean not null default true
);
create table if not exists public.push_subs (
  endpoint   text primary key,
  email      text not null default lower(auth.jwt() ->> 'email'),
  p256dh     text not null,
  auth       text not null,
  created_at timestamptz not null default now()
);

-- Who gets notified about each post, and the family-wide rules and couple photo on the settings row.
alter table public.posts    add column if not exists notify text not null default 'everyone' check (notify in ('everyone','parents','none'));
alter table public.settings add column if not exists fam_photos  boolean not null default true;
alter table public.settings add column if not exists fam_appts   boolean not null default true;
alter table public.settings add column if not exists couple_path text;
-- Fur siblings, e.g. [{"name":"Duncan","kind":"dog"},{"name":"Stan","kind":"cat"}], and each person's baby-pool pick.
alter table public.settings add column if not exists pets jsonb not null default '[]'::jsonb;
-- Birth details, filled in when the baby arrives.
alter table public.settings add column if not exists baby_name   text check (char_length(baby_name) <= 60);
alter table public.settings add column if not exists birth_time  text check (char_length(birth_time) <= 20);
alter table public.settings add column if not exists birth_lb    int  check (birth_lb between 0 and 20);
alter table public.settings add column if not exists birth_oz    int  check (birth_oz between 0 and 15);
alter table public.settings add column if not exists birth_len   numeric(4,1) check (birth_len between 0 and 40);
alter table public.settings add column if not exists birth_photo text;
alter table public.guesses  add column if not exists pet_pick text check (char_length(pet_pick) <= 40);

-- ---------- Helper functions ----------

create or replace function public.my_email() returns text
language sql stable as $$ select lower(auth.jwt() ->> 'email') $$;

-- The signed-in person's role, or null if they are not on the list.
create or replace function public.my_role() returns text
language sql stable security definer set search_path = public as $$
  select role from public.members where email = public.my_email()
$$;

-- Lets the sign-in screen check an email before sending a code,
-- so uninvited people get a clear message and no code.
create or replace function public.is_invited(e text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.members where email = lower(trim(e)))
$$;

-- Who the signed-in person is to mom ('partner', 'mom' or 'crew').
create or replace function public.my_relation() returns text
language sql stable security definer set search_path = public as $$
  select relation from public.members where email = public.my_email()
$$;

-- The current week of pregnancy, from the due date.
create or replace function public.current_week() returns int
language sql stable security definer set search_path = public as $$
  select floor((current_date - (due - 280)) / 7.0)::int from public.settings where id = 1
$$;

-- True once the birth date is entered.
create or replace function public.is_born() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select born is not null from public.settings where id = 1), false)
$$;

-- Who has written a sealed letter, without the letters themselves.
create or replace function public.letter_envelopes() returns table (id uuid, email text, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select l.id, l.email, l.created_at from public.letters l where public.my_role() is not null order by l.created_at
$$;

revoke all on function public.my_relation() from public;
revoke all on function public.current_week() from public;
revoke all on function public.is_born() from public;
revoke all on function public.letter_envelopes() from public;
grant execute on function public.my_relation(), public.current_week(), public.is_born(), public.letter_envelopes() to authenticated;

revoke all on function public.my_role() from public;
revoke all on function public.is_invited(text) from public;
grant execute on function public.my_role() to authenticated;
grant execute on function public.is_invited(text) to anon, authenticated;

-- ---------- Row-level security ----------

alter table public.members  enable row level security;
alter table public.settings enable row level security;
alter table public.posts    enable row level security;
alter table public.guesses  enable row level security;
alter table public.reactions enable row level security;
alter table public.photos    enable row level security;
alter table public.names       enable row level security;
alter table public.name_votes  enable row level security;
alter table public.todos       enable row level security;
alter table public.song_picks  enable row level security;
alter table public.letters     enable row level security;
alter table public.notes       enable row level security;
alter table public.notif_prefs enable row level security;
alter table public.push_subs   enable row level security;

-- Table access for signed-in people (the policies below still decide which
-- rows) and for the notification function. Explicit, so the app works even
-- when the project doesn't grant API access to new tables automatically.
grant usage on schema public to authenticated, service_role;
grant select, insert, update, delete on all tables in schema public to authenticated, service_role;
grant usage, select on all sequences in schema public to authenticated, service_role;

-- members: everyone on the list can see the list; only admins change it.
drop policy if exists members_read  on public.members;
drop policy if exists members_write on public.members;
create policy members_read  on public.members for select to authenticated using (public.my_role() is not null);
create policy members_write on public.members for all    to authenticated using (public.my_role() = 'admin') with check (public.my_role() = 'admin');

-- settings: everyone reads; admins edit.
drop policy if exists settings_read  on public.settings;
drop policy if exists settings_write on public.settings;
create policy settings_read  on public.settings for select to authenticated using (public.my_role() is not null);
create policy settings_write on public.settings for all    to authenticated using (public.my_role() = 'admin') with check (public.my_role() = 'admin');

-- posts: everyone reads and posts as themselves; delete your own (admins can delete any).
drop policy if exists posts_read   on public.posts;
drop policy if exists posts_insert on public.posts;
drop policy if exists posts_update on public.posts;
drop policy if exists posts_delete on public.posts;
create policy posts_read   on public.posts for select to authenticated using (public.my_role() is not null);
create policy posts_insert on public.posts for insert to authenticated with check (public.my_role() is not null and author_email = public.my_email());
create policy posts_update on public.posts for update to authenticated using (author_email = public.my_email()) with check (author_email = public.my_email());
create policy posts_delete on public.posts for delete to authenticated using (author_email = public.my_email() or public.my_role() = 'admin');

-- guesses: everyone reads; you only write your own.
drop policy if exists guesses_read   on public.guesses;
drop policy if exists guesses_insert on public.guesses;
drop policy if exists guesses_update on public.guesses;
drop policy if exists guesses_delete on public.guesses;
create policy guesses_read   on public.guesses for select to authenticated using (public.my_role() is not null);
create policy guesses_insert on public.guesses for insert to authenticated with check (public.my_role() is not null and email = public.my_email());
create policy guesses_update on public.guesses for update to authenticated using (email = public.my_email()) with check (email = public.my_email());
create policy guesses_delete on public.guesses for delete to authenticated using (email = public.my_email() or public.my_role() = 'admin');

-- reactions: everyone reads; you add or remove only your own.
drop policy if exists reactions_read   on public.reactions;
drop policy if exists reactions_insert on public.reactions;
drop policy if exists reactions_delete on public.reactions;
create policy reactions_read   on public.reactions for select to authenticated using (public.my_role() is not null);
create policy reactions_insert on public.reactions for insert to authenticated with check (public.my_role() is not null and email = public.my_email());
create policy reactions_delete on public.reactions for delete to authenticated using (email = public.my_email());

-- photos: everyone reads and adds; remove your own (admins can remove any).
drop policy if exists photos_read   on public.photos;
drop policy if exists photos_insert on public.photos;
drop policy if exists photos_delete on public.photos;
create policy photos_read   on public.photos for select to authenticated using (public.my_role() is not null);
create policy photos_insert on public.photos for insert to authenticated with check (public.my_role() is not null and author_email = public.my_email());
create policy photos_delete on public.photos for delete to authenticated using (author_email = public.my_email() or public.my_role() = 'admin');

-- names: shared ones for the whole crew; private ones (names.private, added in update 12) only for mom and dad.
-- Being an admin does NOT let anyone see a private name.
drop policy if exists names_read   on public.names;
drop policy if exists names_insert on public.names;
drop policy if exists names_update on public.names;
drop policy if exists names_delete on public.names;
create policy names_read   on public.names for select to authenticated using (public.my_role() is not null and (not private or public.my_relation() in ('mom','partner')));
create policy names_insert on public.names for insert to authenticated with check (public.my_role() is not null and email = public.my_email() and (not private or public.my_relation() in ('mom','partner')));
-- Mom and dad can share a private name with the crew later (one way only).
create policy names_update on public.names for update to authenticated using (private and public.my_relation() in ('mom','partner')) with check (public.my_relation() in ('mom','partner'));
create policy names_delete on public.names for delete to authenticated using (email = public.my_email() or (public.my_role() = 'admin' and (not private or public.my_relation() in ('mom','partner'))));

-- name votes: one per person per name; you add or remove only your own. A vote on a private name is as private as the name.
drop policy if exists votes_read   on public.name_votes;
drop policy if exists votes_insert on public.name_votes;
drop policy if exists votes_delete on public.name_votes;
create policy votes_read   on public.name_votes for select to authenticated using (public.my_role() is not null and exists (select 1 from public.names n where n.id = name_votes.name_id and (not n.private or public.my_relation() in ('mom','partner'))));
create policy votes_insert on public.name_votes for insert to authenticated with check (public.my_role() is not null and email = public.my_email() and exists (select 1 from public.names n where n.id = name_votes.name_id and (not n.private or public.my_relation() in ('mom','partner'))));
create policy votes_delete on public.name_votes for delete to authenticated using (email = public.my_email());

-- todos: everyone reads, adds, claims and checks off; remove your own (admins can remove any).
drop policy if exists todos_read   on public.todos;
drop policy if exists todos_insert on public.todos;
drop policy if exists todos_update on public.todos;
drop policy if exists todos_delete on public.todos;
create policy todos_read   on public.todos for select to authenticated using (public.my_role() is not null);
create policy todos_insert on public.todos for insert to authenticated with check (public.my_role() is not null and email = public.my_email());
create policy todos_update on public.todos for update to authenticated using (public.my_role() is not null) with check (public.my_role() is not null);
create policy todos_delete on public.todos for delete to authenticated using (email = public.my_email() or public.my_role() = 'admin');

-- song picks: everyone reads and adds; remove your own (admins can remove any).
drop policy if exists picks_read   on public.song_picks;
drop policy if exists picks_insert on public.song_picks;
drop policy if exists picks_delete on public.song_picks;
create policy picks_read   on public.song_picks for select to authenticated using (public.my_role() is not null);
create policy picks_insert on public.song_picks for insert to authenticated with check (public.my_role() is not null and email = public.my_email());
create policy picks_delete on public.song_picks for delete to authenticated using (email = public.my_email() or public.my_role() = 'admin');

-- letters: you can always read and edit your own; everyone can read them all once the baby is born.
drop policy if exists letters_read   on public.letters;
drop policy if exists letters_insert on public.letters;
drop policy if exists letters_update on public.letters;
drop policy if exists letters_delete on public.letters;
create policy letters_read   on public.letters for select to authenticated using (email = public.my_email() or (public.my_role() is not null and public.is_born()));
create policy letters_insert on public.letters for insert to authenticated with check (public.my_role() is not null and email = public.my_email());
create policy letters_update on public.letters for update to authenticated using (email = public.my_email()) with check (email = public.my_email());
create policy letters_delete on public.letters for delete to authenticated using (email = public.my_email());

-- notes for mom: the writer sees their own; mom sees each one once its week arrives.
drop policy if exists notes_read   on public.notes;
drop policy if exists notes_insert on public.notes;
drop policy if exists notes_update on public.notes;
drop policy if exists notes_delete on public.notes;
create policy notes_read   on public.notes for select to authenticated using (email = public.my_email() or (public.my_relation() = 'mom' and week <= coalesce(public.current_week(), 0)));
create policy notes_insert on public.notes for insert to authenticated with check (public.my_role() is not null and email = public.my_email());
create policy notes_update on public.notes for update to authenticated using (email = public.my_email()) with check (email = public.my_email());
create policy notes_delete on public.notes for delete to authenticated using (email = public.my_email());

-- notification choices and phones: each person sees and changes only their own.
drop policy if exists prefs_own on public.notif_prefs;
drop policy if exists subs_own  on public.push_subs;
create policy prefs_own on public.notif_prefs for all to authenticated using (email = public.my_email()) with check (email = public.my_email() and public.my_role() is not null);
create policy subs_own  on public.push_subs   for all to authenticated using (email = public.my_email()) with check (email = public.my_email() and public.my_role() is not null);

-- Photo files: a private bucket. Only people on the list can see or upload; links expire after an hour.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('bump', 'bump', false, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = false;
drop policy if exists bump_read   on storage.objects;
drop policy if exists bump_insert on storage.objects;
drop policy if exists bump_delete on storage.objects;
create policy bump_read   on storage.objects for select to authenticated using (bucket_id = 'bump' and public.my_role() is not null);
create policy bump_insert on storage.objects for insert to authenticated with check (bucket_id = 'bump' and public.my_role() is not null);
create policy bump_delete on storage.objects for delete to authenticated using (bucket_id = 'bump' and (owner_id = auth.uid()::text or public.my_role() = 'admin'));

-- ---------- Baby's firsts and the big reveal ----------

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

-- ---------- Mom's weekly list and the parents' journal ----------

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

-- ---------- The Ideas tab ----------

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

-- ---------- Book picks ----------
alter table public.song_picks add column if not exists kind text not null default 'song' check (kind in ('song','book'));
alter table public.song_picks drop constraint if exists song_picks_kind_check;
alter table public.song_picks add constraint song_picks_kind_check check (kind in ('song','book','track'));

-- ---------- Spotify playlist ----------

alter table public.settings add column if not exists playlist_url          text;
alter table public.settings add column if not exists playlist_invite_url   text check (playlist_invite_url is null or playlist_invite_url ~ '^https://');
alter table public.settings add column if not exists playlist_invite_until timestamptz;

-- Only the server function can read these (no grants to signed-in people).
create table if not exists public.spotify_state (
  id            int primary key default 1 check (id = 1),
  refresh_token text,
  playlist_id   text,
  oauth_state   text,
  oauth_state_at timestamptz
);
create table if not exists public.spotify_synced (
  key      text primary key,
  uri      text,
  added_at timestamptz not null default now()
);
alter table public.spotify_state  enable row level security;
alter table public.spotify_synced enable row level security;
revoke all on public.spotify_state, public.spotify_synced from anon, authenticated;
grant all on public.spotify_state, public.spotify_synced to service_role;

-- "Invite me to the playlist" requests.
create table if not exists public.playlist_requests (
  email      text primary key default lower(auth.jwt() ->> 'email'),
  created_at timestamptz not null default now()
);
alter table public.playlist_requests enable row level security;
grant select, insert, delete on public.playlist_requests to authenticated, service_role;
revoke all on public.playlist_requests from anon;
drop policy if exists plreq_read   on public.playlist_requests;
drop policy if exists plreq_insert on public.playlist_requests;
drop policy if exists plreq_delete on public.playlist_requests;
create policy plreq_read   on public.playlist_requests for select to authenticated using (email = public.my_email() or public.my_role() = 'admin');
create policy plreq_insert on public.playlist_requests for insert to authenticated with check (public.my_role() is not null and email = public.my_email());
create policy plreq_delete on public.playlist_requests for delete to authenticated using (email = public.my_email() or public.my_role() = 'admin');

do $$ begin alter publication supabase_realtime add table public.playlist_requests; exception when duplicate_object then null; end $$;

-- ---------- Private posts ----------
alter table public.posts add column if not exists visibility text not null default 'everyone' check (visibility in ('everyone','parents','me'));
drop policy if exists posts_read on public.posts;
create policy posts_read on public.posts for select to authenticated using (
  public.my_role() is not null and (
    visibility = 'everyone'
    or author_email = public.my_email()
    or (visibility = 'parents' and public.my_relation() in ('mom','partner'))));

-- ---------- Email options ----------
alter table public.notif_prefs add column if not exists email_weekly  boolean not null default true;
alter table public.notif_prefs add column if not exists email_instant boolean not null default false;

-- ---------- Helping hands: the first weeks home (update 14) ----------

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

-- Nothing is readable without signing in.
revoke all on public.members, public.settings, public.posts, public.guesses, public.reactions, public.photos from anon;
revoke all on public.names, public.name_votes, public.todos, public.song_picks, public.letters, public.notes, public.notif_prefs, public.push_subs from anon;

-- ---------- Live updates ----------
-- Lets the app refresh by itself when anyone posts or edits.
do $$ declare t text; begin
  foreach t in array array['posts','guesses','settings','members','reactions','photos','names','name_votes','todos','song_picks','letters','notes'] loop
    begin execute format('alter publication supabase_realtime add table public.%I', t);
    exception when duplicate_object then null; end;
  end loop;
end $$;

-- ---------- You: the first admin ----------
-- CHANGE THIS EMAIL to the one you'll sign in with (all lowercase).
insert into public.members (email, role, display_name, relation)
values ('you@example.com', 'admin', 'Ellie', 'crew')
on conflict (email) do update set role = 'admin';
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

-- ---------- Crew faces (update 15) ----------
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
