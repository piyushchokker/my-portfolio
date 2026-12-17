create extension if not exists pgcrypto;

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text,
  content text,
  category text not null default 'General',
  tags text[] not null default '{}',
  image_url text,
  github_url text,
  live_url text,
  metadata jsonb not null default '{}'::jsonb,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  author_id uuid not null references auth.users(id) on delete cascade,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.daily_updates (
  id uuid primary key default gen_random_uuid(),
  text text not null,
  tag text,
  status text not null default 'published' check (status in ('draft', 'published', 'archived')),
  author_id uuid not null references auth.users(id) on delete cascade,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

alter table public.posts add column if not exists metadata jsonb not null default '{}'::jsonb;

alter table public.posts enable row level security;
alter table public.daily_updates enable row level security;
alter table public.site_settings enable row level security;

drop policy if exists "Public can read published posts" on public.posts;
drop policy if exists "Admin can manage posts" on public.posts;
create policy "Public can read published posts" on public.posts for select to anon, authenticated using (status = 'published');
create policy "Admin can manage posts" on public.posts for all to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin' and author_id = (select auth.uid()));

drop policy if exists "Public can read published updates" on public.daily_updates;
drop policy if exists "Admin can manage updates" on public.daily_updates;
create policy "Public can read published updates" on public.daily_updates for select to anon, authenticated using (status = 'published');
create policy "Admin can manage updates" on public.daily_updates for all to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin' and author_id = (select auth.uid()));

drop policy if exists "Public can read site settings" on public.site_settings;
drop policy if exists "Admin can manage site settings" on public.site_settings;
create policy "Public can read site settings" on public.site_settings for select to anon, authenticated using (key = 'status');
create policy "Admin can manage site settings" on public.site_settings for all to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin' and updated_by = (select auth.uid()));

insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do update set public = true, file_size_limit = 10485760, allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/gif']::text[];

update storage.buckets
set file_size_limit = 10485760,
    allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/gif']::text[]
where id = 'portfolio-media';

drop policy if exists "Public can read portfolio media" on storage.objects;
drop policy if exists "Admin can upload portfolio media" on storage.objects;
drop policy if exists "Admin can update portfolio media" on storage.objects;
drop policy if exists "Admin can delete portfolio media" on storage.objects;
create policy "Public can read portfolio media" on storage.objects for select to anon, authenticated
  using (bucket_id = 'portfolio-media');
create policy "Admin can upload portfolio media" on storage.objects for insert to authenticated
  with check (bucket_id = 'portfolio-media' and (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
create policy "Admin can update portfolio media" on storage.objects for update to authenticated
  using (bucket_id = 'portfolio-media' and (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check (bucket_id = 'portfolio-media' and (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
create policy "Admin can delete portfolio media" on storage.objects for delete to authenticated
  using (bucket_id = 'portfolio-media' and (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
grant usage on schema public to anon, authenticated;
grant select on public.posts, public.daily_updates, public.site_settings to anon, authenticated;
grant insert, update, delete on public.posts, public.daily_updates, public.site_settings to authenticated;

create index if not exists posts_published_at_idx on public.posts (published_at desc);
create index if not exists daily_updates_published_at_idx on public.daily_updates (published_at desc);
