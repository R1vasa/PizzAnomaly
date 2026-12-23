-- Initial customer-facing menu approved by the owner from the supplied image.
-- Price points were set at the owner's request. Product image URLs remain NULL
-- until suitable, approved product photos are supplied.

insert into public.categories (name, slug, sort_order)
values
  ('Pizza', 'pizza', 1),
  ('Pasta', 'pasta', 2),
  ('Side', 'side', 3),
  ('Minuman', 'minuman', 4)
on conflict (slug) do update
set name = excluded.name,
    sort_order = excluded.sort_order;

with catalog(name, slug, description, price, category_slug) as (
  values
    ('Truffle Mushroom Delight', 'truffle-mushroom-delight', 'Pasta creamy dengan jamur yang ditumis dan sentuhan aroma truffle.', 45000::bigint, 'pizza'),
    ('Pepperoni Pizza', 'pepperoni-pizza', 'Pizza klasik dengan irisan pepperoni gurih di atas saus tomat dan keju leleh.', 39000::bigint, 'pizza'),
    ('Anomaly Supreme', 'anomaly-supreme', 'Pizza dengan aneka topping bercita rasa gurih dalam satu sajian spesial.', 45000::bigint, 'pizza'),
    ('Spicy Tuna Pizza', 'spicy-tuna-pizza', 'Pizza tuna pedas dengan irisan cabai dan bawang bombai.', 40000::bigint, 'pizza'),
    ('Creamy Chicken Alfredo', 'creamy-chicken-alfredo', 'Fettuccine lembut dengan ayam dan saus Alfredo yang creamy.', 39000::bigint, 'pasta'),
    ('Spaghetti Bolognese', 'spaghetti-bolognese', 'Spaghetti dengan saus Bolognese kaya rasa yang melapisi setiap helainya.', 35000::bigint, 'pasta'),
    ('Mac N Cheese', 'mac-n-cheese', 'Makaroni dengan saus keju creamy untuk hidangan gurih dan mengenyangkan.', 28000::bigint, 'side'),
    ('Milk Shake', 'milk-shake', 'Milkshake dingin dengan tekstur creamy untuk menemani hidangan favoritmu.', 22000::bigint, 'minuman'),
    ('Sparkling Lemonade', 'sparkling-lemonade', 'Lemonade segar dengan sensasi soda yang ringan.', 18000::bigint, 'minuman')
)
insert into public.products (name, slug, description, price, category_id, is_available, is_featured)
select catalog.name, catalog.slug, catalog.description, catalog.price, categories.id, true, false
from catalog
join public.categories on categories.slug = catalog.category_slug
on conflict (slug) do update
set name = excluded.name,
    description = excluded.description,
    price = excluded.price,
    category_id = excluded.category_id,
    is_available = excluded.is_available,
    is_featured = excluded.is_featured;
