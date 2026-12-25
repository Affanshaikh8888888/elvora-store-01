-- ELVORA starter schema. Review before running in a real project.
-- Every exposed table has RLS enabled. No public write policies are created.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null default '',
  category text not null check (category in ('DRIVE','VOYAGE')),
  price_paise integer not null check (price_paise >= 0),
  stock integer not null default 0 check (stock >= 0),
  image_url text,
  is_active boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  customer_email text not null,
  customer_name text not null,
  status text not null default 'pending' check (status in ('pending','paid','processing','shipped','delivered','cancelled','refunded')),
  currency text not null default 'INR' check (currency = 'INR'),
  subtotal_paise integer not null check (subtotal_paise >= 0),
  shipping_paise integer not null default 0 check (shipping_paise >= 0),
  total_paise integer not null check (total_paise >= 0),
  payment_provider text,
  payment_reference text,
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  unit_price_paise integer not null check (unit_price_paise >= 0),
  quantity integer not null check (quantity between 1 and 20),
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists orders_user_id_idx on public.orders(user_id);
create index if not exists orders_created_at_idx on public.orders(created_at desc);
create index if not exists order_items_order_id_idx on public.order_items(order_id);
create index if not exists products_category_active_idx on public.products(category,is_active);

alter table public.profiles enable row level security;
alter table public.admin_users enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.contact_messages enable row level security;

-- Remove broad defaults if present. Grant only the minimum needed by this starter.
revoke all on table public.profiles, public.admin_users, public.products, public.orders, public.order_items, public.contact_messages from anon, authenticated;
grant select on public.products to anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select on public.orders, public.order_items to authenticated;
grant insert on public.contact_messages to anon, authenticated;

-- Public can only read active catalogue entries.
drop policy if exists "Public can view active products" on public.products;
create policy "Public can view active products" on public.products for select to anon, authenticated using (is_active = true);

-- Profiles are self-readable and self-editable.
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile" on public.profiles for select to authenticated using ((select auth.uid()) = id);
drop policy if exists "Users create own profile" on public.profiles;
create policy "Users create own profile" on public.profiles for insert to authenticated with check ((select auth.uid()) = id);
drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- Admin membership table is deliberately inaccessible to browser roles.
-- Manage it only from a trusted server/SQL console; do not grant users self-enrolment.

-- Buyers can read only their own orders and line items.
drop policy if exists "Buyers read own orders" on public.orders;
create policy "Buyers read own orders" on public.orders for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Buyers read own order items" on public.order_items;
create policy "Buyers read own order items" on public.order_items for select to authenticated using (
  exists (select 1 from public.orders o where o.id = order_id and o.user_id = (select auth.uid()))
);

-- Contact form is insert-only. It cannot read submitted messages.
drop policy if exists "Visitors can submit contact message" on public.contact_messages;
create policy "Visitors can submit contact message" on public.contact_messages for insert to anon, authenticated with check (
  char_length(name) between 1 and 120 and
  char_length(email) between 3 and 254 and
  char_length(message) between 1 and 4000 and
  (user_id is null or user_id = (select auth.uid()))
);

-- Product/order writes and all admin reads/writes are intentionally server-only
-- until trusted admin authorization and audited server endpoints are implemented.
