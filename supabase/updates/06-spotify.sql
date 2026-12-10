-- Spotify playlist: the private connection, what's been synced, and invite requests. Safe to run more than once.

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
