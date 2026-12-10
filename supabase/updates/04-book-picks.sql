-- Crew picks can be books as well as songs. Safe to run more than once.
alter table public.song_picks add column if not exists kind text not null default 'song' check (kind in ('song','book'));
