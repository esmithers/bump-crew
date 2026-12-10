-- Private name ideas (Max's idea): a name can be kept between mom and dad.
-- Safe to run more than once. Nothing changes for existing names: they all stay shared.
--
-- Who counts as a parent is the same test the private posts and journal use:
-- public.my_relation() in ('mom','partner'). Being an admin does NOT let anyone see a private name.

alter table public.names add column if not exists private boolean not null default false;

-- names: shared ones for the whole crew; private ones only for mom and dad.
drop policy if exists names_read   on public.names;
drop policy if exists names_insert on public.names;
drop policy if exists names_update on public.names;
drop policy if exists names_delete on public.names;
create policy names_read on public.names for select to authenticated using (
  public.my_role() is not null
  and (not private or public.my_relation() in ('mom','partner')));
-- Only mom and dad can add a private name.
create policy names_insert on public.names for insert to authenticated with check (
  public.my_role() is not null and email = public.my_email()
  and (not private or public.my_relation() in ('mom','partner')));
-- Mom and dad can share a private name with the crew later. It only goes one way: a shared name can't be made private.
create policy names_update on public.names for update to authenticated
  using (private and public.my_relation() in ('mom','partner'))
  with check (public.my_relation() in ('mom','partner'));
-- Remove your own; admins can remove shared names, but only parents can touch private ones.
create policy names_delete on public.names for delete to authenticated using (
  email = public.my_email()
  or (public.my_role() = 'admin' and (not private or public.my_relation() in ('mom','partner'))));

-- name votes: a vote on a private name is as private as the name.
drop policy if exists votes_read   on public.name_votes;
drop policy if exists votes_insert on public.name_votes;
drop policy if exists votes_delete on public.name_votes;
create policy votes_read on public.name_votes for select to authenticated using (
  public.my_role() is not null
  and exists (select 1 from public.names n where n.id = name_votes.name_id and (not n.private or public.my_relation() in ('mom','partner'))));
create policy votes_insert on public.name_votes for insert to authenticated with check (
  public.my_role() is not null and email = public.my_email()
  and exists (select 1 from public.names n where n.id = name_votes.name_id and (not n.private or public.my_relation() in ('mom','partner'))));
create policy votes_delete on public.name_votes for delete to authenticated using (email = public.my_email());
