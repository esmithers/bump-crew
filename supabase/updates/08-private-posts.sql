-- Posts can be for everyone, just mom & dad, or just the author (Max's idea). Safe to run more than once.
alter table public.posts add column if not exists visibility text not null default 'everyone' check (visibility in ('everyone','parents','me'));
drop policy if exists posts_read on public.posts;
create policy posts_read on public.posts for select to authenticated using (
  public.my_role() is not null and (
    visibility = 'everyone'
    or author_email = public.my_email()
    or (visibility = 'parents' and public.my_relation() in ('mom','partner'))));
