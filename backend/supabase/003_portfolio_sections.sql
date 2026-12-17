create table if not exists public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  section text not null check (section in ('major_projects', 'all_projects', 'experiences', 'books')),
  slug text not null,
  payload jsonb not null default '{}'::jsonb,
  status text not null default 'published' check (status in ('draft', 'published', 'archived')),
  sort_order integer not null default 0,
  author_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (section, slug)
);

alter table public.portfolio_items enable row level security;

drop policy if exists "Read portfolio items" on public.portfolio_items;
drop policy if exists "Admin can insert portfolio items" on public.portfolio_items;
drop policy if exists "Admin can update portfolio items" on public.portfolio_items;
drop policy if exists "Admin can delete portfolio items" on public.portfolio_items;

create policy "Read portfolio items" on public.portfolio_items for select to anon, authenticated
  using (status = 'published' or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
create policy "Admin can insert portfolio items" on public.portfolio_items for insert to authenticated
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin' and author_id = (select auth.uid()));
create policy "Admin can update portfolio items" on public.portfolio_items for update to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin' and author_id = (select auth.uid()));
create policy "Admin can delete portfolio items" on public.portfolio_items for delete to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

create index if not exists portfolio_items_section_order_idx on public.portfolio_items (section, sort_order, created_at desc);
create index if not exists portfolio_items_author_id_idx on public.portfolio_items (author_id);

grant select on public.portfolio_items to anon, authenticated;
grant insert, update, delete on public.portfolio_items to authenticated;
