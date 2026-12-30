-- ============================================================================
-- SDT Store — సనాతన దివ్య తత్త్వం (Sanatana Divya Tattvam)
-- Open-Source Supabase Free Tier Schema & Row-Level Security (RLS)
-- ============================================================================

create extension if not exists "uuid-ossp";

-- 1. PROFILES
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  email text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  preferred_lang text not null default 'mixed' check (preferred_lang in ('mixed', 'te', 'en')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);
create policy "Admins can view all profiles" on public.profiles
  for select using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- 2. ADDRESSES
create table if not exists public.addresses (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  full_name text not null,
  phone text not null,
  address_line text not null,
  city text not null,
  state text not null,
  pincode text not null,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.addresses enable row level security;

create policy "Users manage own addresses" on public.addresses
  for all using (auth.uid() = user_id);

-- 3. PRODUCTS
create table if not exists public.products (
  id text primary key,
  slug text unique not null,
  sku text unique not null,
  name_te text not null,
  name_en text not null,
  price integer not null,
  sale_price integer,
  category text not null,
  in_stock boolean not null default true,
  stock_qty integer not null default 50,
  hsn_code text not null default '33074100',
  gst_rate numeric not null default 5,
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;

create policy "Public can read products" on public.products
  for select using (true);
create policy "Admins manage products" on public.products
  for all using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- 4. COUPONS
create table if not exists public.coupons (
  code text primary key,
  discount_percent integer not null check (discount_percent between 1 and 90),
  min_order_inr integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.coupons enable row level security;

create policy "Public can read active coupons" on public.coupons
  for select using (is_active = true);
create policy "Admins manage coupons" on public.coupons
  for all using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- 5. ORDERS
create table if not exists public.orders (
  id text primary key,
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  phone text not null,
  email text,
  shipping_address jsonb not null,
  gift_note text,
  gstin text,
  payment_method text not null check (payment_method in ('upi', 'cod')),
  payment_status text not null default 'PENDING_UPI_VERIFICATION'
    check (payment_status in ('PENDING_UPI_VERIFICATION', 'PAID', 'COD_PENDING', 'REFUNDED')),
  upi_utr text,
  upi_screenshot_name text,
  order_status text not null default 'PLACED'
    check (order_status in ('PLACED', 'CONFIRMED', 'PACKED', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'RETURN_REQUESTED')),
  courier_name text,
  tracking_id text,
  tracking_url text,
  subtotal integer not null,
  discount_amount integer not null default 0,
  shipping_fee integer not null default 0,
  total_payable integer not null,
  promo_code text,
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;

create policy "Users view own orders" on public.orders
  for select using (auth.uid() = user_id);
create policy "Anyone can insert order (guest checkout)" on public.orders
  for insert with check (true);
create policy "Admins manage all orders" on public.orders
  for all using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- 6. ORDER ITEMS
create table if not exists public.order_items (
  id uuid primary key default uuid_generate_v4(),
  order_id text references public.orders(id) on delete cascade not null,
  product_id text not null,
  variant_id text not null,
  name_te text not null,
  name_en text not null,
  variant_label text not null,
  unit_price integer not null,
  quantity integer not null
);

alter table public.order_items enable row level security;

create policy "Users view own order items" on public.order_items
  for select using (
    exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid())
  );
create policy "Anyone can insert order items" on public.order_items
  for insert with check (true);
create policy "Admins manage all order items" on public.order_items
  for all using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- 7. REVIEWS
create table if not exists public.reviews (
  id uuid primary key default uuid_generate_v4(),
  product_id text not null,
  author_name text not null,
  city text,
  rating integer not null check (rating between 1 and 5),
  comment text not null,
  is_approved boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;

create policy "Public read approved reviews" on public.reviews
  for select using (is_approved = true);
create policy "Public can submit review" on public.reviews
  for insert with check (true);
create policy "Admins moderate reviews" on public.reviews
  for all using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- 8. BULK / TAMBULAM INQUIRIES
create table if not exists public.bulk_inquiries (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  phone text not null,
  occasion text not null,
  quantity integer not null,
  event_date text,
  notes text,
  status text not null default 'NEW' check (status in ('NEW', 'CONTACTED', 'QUOTED', 'CLOSED')),
  created_at timestamptz not null default now()
);

alter table public.bulk_inquiries enable row level security;

create policy "Public can submit bulk inquiry" on public.bulk_inquiries
  for insert with check (true);
create policy "Admins manage bulk inquiries" on public.bulk_inquiries
  for all using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );
