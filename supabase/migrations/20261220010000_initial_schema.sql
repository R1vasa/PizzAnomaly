-- Initial PizzAnomaly schema derived from prd.md.
-- No business data is seeded: product/store values still require owner approval.

create extension if not exists pgcrypto with schema extensions;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) > 0),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger categories_set_updated_at
before update on public.categories
for each row execute function public.set_updated_at();

create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) > 0),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  description text not null default '',
  price bigint not null check (price >= 0),
  image_url text,
  category_id uuid references public.categories(id) on delete set null,
  is_available boolean not null default false,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index products_category_available_idx
  on public.products (category_id, is_available, name);
create index products_featured_available_idx
  on public.products (is_featured, name)
  where is_available = true;

create trigger products_set_updated_at
before update on public.products
for each row execute function public.set_updated_at();

-- One row (id = 1) stores the public store configuration. An unset delivery_fee
-- intentionally means Delivery checkout is not configured and must be blocked.
create table public.store_settings (
  id smallint primary key default 1 check (id = 1),
  address text,
  phone text,
  email text,
  social_links jsonb not null default '{}'::jsonb,
  opening_hours jsonb not null default '{}'::jsonb,
  service_options jsonb not null default '{"pickup": true, "delivery": true}'::jsonb,
  pickup_instructions text,
  delivery_fee bigint check (delivery_fee is null or delivery_fee >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger store_settings_set_updated_at
before update on public.store_settings
for each row execute function public.set_updated_at();

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique check (length(trim(order_number)) > 0),
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null check (length(trim(customer_name)) > 0),
  customer_email text,
  customer_phone text not null check (length(trim(customer_phone)) > 0),
  fulfillment_type text not null check (fulfillment_type in ('pickup', 'delivery')),
  delivery_address jsonb,
  payment_method text,
  payment_status text not null default 'pending'
    check (payment_status in ('pending', 'paid', 'failed', 'refunded')),
  order_status text not null default 'pending'
    check (order_status in ('pending', 'confirmed', 'preparing', 'ready_for_pickup', 'out_for_delivery', 'completed', 'cancelled')),
  notes text,
  subtotal bigint not null check (subtotal >= 0),
  delivery_fee bigint not null default 0 check (delivery_fee >= 0),
  total bigint generated always as (subtotal + delivery_fee) stored,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint pickup_has_no_delivery_fee check (
    fulfillment_type <> 'pickup' or delivery_fee = 0
  ),
  constraint delivery_requires_address check (
    fulfillment_type <> 'delivery' or delivery_address is not null
  )
);

create index orders_user_created_idx on public.orders (user_id, created_at desc);
create index orders_status_created_idx on public.orders (order_status, created_at desc);

create trigger orders_set_updated_at
before update on public.orders
for each row execute function public.set_updated_at();

-- Item names/prices/options are immutable order-time snapshots. line_total is
-- derived in PostgreSQL so it cannot drift from the stored unit price/quantity.
create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name_snapshot text not null check (length(trim(product_name_snapshot)) > 0),
  unit_price_snapshot bigint not null check (unit_price_snapshot >= 0),
  quantity integer not null check (quantity > 0),
  selected_options jsonb not null default '[]'::jsonb,
  line_total bigint generated always as (unit_price_snapshot * quantity) stored,
  created_at timestamptz not null default now()
);

create index order_items_order_idx on public.order_items (order_id);

-- Public clients can read available catalogue items and public store settings.
-- There are no client write policies. Mutations must go through validated
-- server Route Handlers; a service-role key, if used, must remain server-only.
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.store_settings enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "Public can read categories"
  on public.categories for select to anon, authenticated
  using (true);

create policy "Public can read available products"
  on public.products for select to anon, authenticated
  using (is_available = true);

create policy "Public can read store settings"
  on public.store_settings for select to anon, authenticated
  using (true);

create policy "Customers can read their own orders"
  on public.orders for select to authenticated
  using (user_id = (select auth.uid()));

create policy "Customers can read items from their own orders"
  on public.order_items for select to authenticated
  using (
    exists (
      select 1
      from public.orders
      where orders.id = order_items.order_id
        and orders.user_id = (select auth.uid())
    )
  );

comment on column public.products.price is 'Whole IDR rupiah; transaction pricing must be revalidated server-side.';
comment on column public.store_settings.delivery_fee is 'Configured flat Delivery fee in whole IDR rupiah; NULL means Delivery checkout is not configured.';
comment on column public.orders.delivery_fee is 'Order-time snapshot of the configured flat delivery fee; Pickup must be zero.';
comment on column public.orders.payment_status is 'Payment lifecycle, intentionally independent from order_status.';
