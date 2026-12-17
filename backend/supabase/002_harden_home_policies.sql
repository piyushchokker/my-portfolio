drop policy if exists "Public can read published posts" on public.posts;
drop policy if exists "Admin can manage posts" on public.posts;
create policy "Read home posts" on public.posts for select to anon, authenticated
  using (status = 'published' or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
create policy "Admin can insert posts" on public.posts for insert to authenticated
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin' and author_id = (select auth.uid()));
create policy "Admin can update posts" on public.posts for update to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin' and author_id = (select auth.uid()));
create policy "Admin can delete posts" on public.posts for delete to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Public can read published updates" on public.daily_updates;
drop policy if exists "Admin can manage updates" on public.daily_updates;
create policy "Read home updates" on public.daily_updates for select to anon, authenticated
  using (status = 'published' or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
create policy "Admin can insert updates" on public.daily_updates for insert to authenticated
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin' and author_id = (select auth.uid()));
create policy "Admin can update updates" on public.daily_updates for update to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin' and author_id = (select auth.uid()));
create policy "Admin can delete updates" on public.daily_updates for delete to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Public can read site settings" on public.site_settings;
drop policy if exists "Admin can manage site settings" on public.site_settings;
create policy "Read public site settings" on public.site_settings for select to anon, authenticated
  using (key = 'status' or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
create policy "Admin can insert site settings" on public.site_settings for insert to authenticated
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin' and updated_by = (select auth.uid()));
create policy "Admin can update site settings" on public.site_settings for update to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin' and updated_by = (select auth.uid()));
create policy "Admin can delete site settings" on public.site_settings for delete to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

create index if not exists posts_author_id_idx on public.posts (author_id);
create index if not exists daily_updates_author_id_idx on public.daily_updates (author_id);
create index if not exists site_settings_updated_by_idx on public.site_settings (updated_by);
