-- Configure the checkout values explicitly provided for PizzAnomaly.
insert into public.store_settings (id, address, delivery_fee)
values (1, 'Jalan Cengkeh', 7000)
on conflict (id) do update
set address = excluded.address,
    delivery_fee = excluded.delivery_fee;
