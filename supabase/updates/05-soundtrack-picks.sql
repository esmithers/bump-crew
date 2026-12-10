-- Anyone can add a song to the soundtrack, no number needed. Safe to run more than once.
alter table public.song_picks drop constraint if exists song_picks_kind_check;
alter table public.song_picks add constraint song_picks_kind_check check (kind in ('song','book','track'));
