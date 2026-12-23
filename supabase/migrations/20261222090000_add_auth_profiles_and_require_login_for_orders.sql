create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null check (length(trim(full_name)) >= 2),
  phone text not null check (length(trim(phone)) >= 5),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
grant select, update on public.profiles to authenticated;

create policy "Users can read their own profile"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()));

create policy "Users can update their own profile"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  insert into public.profiles (id, full_name, phone)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), 'Pelanggan'),
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'phone'), ''), 'Belum diisi')
  )
  on conflict (id) do update
    set full_name = excluded.full_name,
        phone = excluded.phone;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

insert into public.profiles (id, full_name, phone)
select id,
       coalesce(nullif(trim(raw_user_meta_data ->> 'full_name'), ''), 'Pelanggan'),
       coalesce(nullif(trim(raw_user_meta_data ->> 'phone'), ''), 'Belum diisi')
from auth.users
on conflict (id) do nothing;

drop function if exists public.create_order(text, text, text, text, text, text, jsonb);
alter function public.create_guest_order(text, text, text, text, text, text, jsonb) rename to create_order;

create or replace function public.create_order(
  p_customer_name text,
  p_customer_phone text,
  p_fulfillment_type text,
  p_delivery_address text,
  p_notes text,
  p_payment_method text,
  p_items jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_order_id uuid;
  v_order_number text;
  v_subtotal bigint;
  v_delivery_fee bigint := 0;
  v_item_count integer;
  v_matched_count integer;
  v_user_id uuid := auth.uid();
begin
  if v_user_id is null then
    raise exception 'Login is required';
  end if;
  if length(trim(coalesce(p_customer_name, ''))) < 2
     or length(trim(coalesce(p_customer_phone, ''))) < 5 then
    raise exception 'Customer details are invalid';
  end if;
  if p_fulfillment_type not in ('pickup', 'delivery') then
    raise exception 'Fulfillment type is invalid';
  end if;
  if p_payment_method not in ('qris', 'cash', 'va') then
    raise exception 'Payment method is invalid';
  end if;
  if p_fulfillment_type = 'delivery' and length(trim(coalesce(p_delivery_address, ''))) < 8 then
    raise exception 'Delivery address is required';
  end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'Order items are required';
  end if;

  select count(*) into v_item_count
  from jsonb_to_recordset(p_items) as i(product_id uuid, quantity integer);
  if exists (
    select 1 from jsonb_to_recordset(p_items) as i(product_id uuid, quantity integer)
    where i.quantity is null or i.quantity < 1
  ) then
    raise exception 'Order quantity is invalid';
  end if;

  select count(*), coalesce(sum(p.price * i.quantity), 0)::bigint
    into v_matched_count, v_subtotal
  from jsonb_to_recordset(p_items) as i(product_id uuid, quantity integer)
  join public.products p on p.id = i.product_id and p.is_available = true;
  if v_matched_count <> v_item_count then
    raise exception 'One or more products are unavailable';
  end if;

  if p_fulfillment_type = 'delivery' then
    select delivery_fee into v_delivery_fee
    from public.store_settings where id = 1;
    if v_delivery_fee is null then
      raise exception 'Delivery fee is not configured';
    end if;
  end if;

  v_order_number := 'PA-' || to_char(now(), 'YYYYMMDD') || '-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
  insert into public.orders (
    order_number, user_id, customer_name, customer_phone, fulfillment_type,
    delivery_address, payment_method, payment_status, order_status,
    notes, subtotal, delivery_fee
  ) values (
    v_order_number, v_user_id, trim(p_customer_name), trim(p_customer_phone), p_fulfillment_type,
    case when p_fulfillment_type = 'delivery' then jsonb_build_object('address', trim(p_delivery_address)) else null end,
    p_payment_method, 'pending', 'pending', nullif(trim(coalesce(p_notes, '')), ''), v_subtotal, v_delivery_fee
  ) returning id into v_order_id;

  insert into public.order_items (order_id, product_id, product_name_snapshot, unit_price_snapshot, quantity)
  select v_order_id, p.id, p.name, p.price, i.quantity
  from jsonb_to_recordset(p_items) as i(product_id uuid, quantity integer)
  join public.products p on p.id = i.product_id and p.is_available = true;

  return jsonb_build_object('order_number', v_order_number);
end;
$$;

revoke all on function public.create_order(text, text, text, text, text, text, jsonb) from public, anon;
grant execute on function public.create_order(text, text, text, text, text, text, jsonb) to authenticated;
