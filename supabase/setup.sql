-- ═══════════════════════════════════════════════════════
-- AVEN DATABASE SETUP
-- Run this ONCE in your Supabase SQL Editor
-- Project → SQL Editor → New Query → paste this → Run
-- ═══════════════════════════════════════════════════════

-- 1. PROFILES TABLE (stores name + metadata per user)
create table if not exists profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  name text not null default '',
  email text,
  created_at timestamptz default now()
);

-- 2. ORDERS TABLE
create table if not exists orders (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  order_number text not null unique,
  status text not null default 'Processing'
    check (status in ('Processing','Shipped','Delivered','Cancelled')),
  total integer not null,
  address text not null default '',
  created_at timestamptz default now()
);

-- 3. ORDER ITEMS TABLE
create table if not exists order_items (
  id uuid default gen_random_uuid() primary key,
  order_id uuid references orders(id) on delete cascade not null,
  name text not null,
  size text not null,
  color_name text not null,
  quantity integer not null default 1,
  price integer not null,
  image text not null default ''
);

-- ─────────────────────────────────────────────────────
-- ROW LEVEL SECURITY (RLS)
-- Makes sure users can only see THEIR OWN data
-- ─────────────────────────────────────────────────────

alter table profiles enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;

-- Profiles: users can read and update only their own row
create policy "Users can view own profile"
  on profiles for select using (auth.uid() = id);

create policy "Users can update own profile"
  on profiles for update using (auth.uid() = id);

create policy "Users can insert own profile"
  on profiles for insert with check (auth.uid() = id);

-- Orders: users can only see their own orders
create policy "Users can view own orders"
  on orders for select using (auth.uid() = user_id);

create policy "Users can create own orders"
  on orders for insert with check (auth.uid() = user_id);

-- Order items: users can see items from their own orders
create policy "Users can view own order items"
  on order_items for select
  using (
    exists (
      select 1 from orders
      where orders.id = order_items.order_id
      and orders.user_id = auth.uid()
    )
  );

create policy "Users can insert own order items"
  on order_items for insert
  with check (
    exists (
      select 1 from orders
      where orders.id = order_items.order_id
      and orders.user_id = auth.uid()
    )
  );

-- ─────────────────────────────────────────────────────
-- AUTO-CREATE PROFILE on signup
-- ─────────────────────────────────────────────────────
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, created_at)
  values (new.id, new.email, now())
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─────────────────────────────────────────────────────
-- DONE ✓
-- Your database is ready for AVEN accounts.
-- ─────────────────────────────────────────────────────

-- 4. REVIEWS TABLE
create table if not exists reviews (
  id uuid default gen_random_uuid() primary key,
  product_id text not null,
  user_id uuid references auth.users(id) on delete set null,
  name text not null,
  rating integer not null check (rating between 1 and 5),
  size text,
  body text not null,
  verified boolean default false,
  created_at timestamptz default now()
);

alter table reviews enable row level security;

create policy "Anyone can view reviews"
  on reviews for select using (true);

create policy "Authenticated users can insert reviews"
  on reviews for insert with check (auth.uid() is not null);

-- Add videos column to products table (run if table already exists)
alter table products add column if not exists videos text[] default '{}';

-- Allow admin to join orders with profiles (for customer email/name in admin)
create policy "Service can view all profiles"
  on profiles for select using (true);
