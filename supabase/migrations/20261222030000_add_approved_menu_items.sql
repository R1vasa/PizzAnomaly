-- Draft menu additions approved by the owner and added to the live catalog.
-- Product photo URLs remain NULL until approved high-resolution photos exist.

with catalog(name, slug, description, price, category_slug) as (
  values
    ('Classic Margherita', 'classic-margherita', 'Pizza Margherita dengan saus tomat, keju mozzarella, dan basil.', 35000::bigint, 'pizza'),
    ('BBQ Chicken Pizza', 'bbq-chicken-pizza', 'Pizza ayam dengan saus barbeku, keju mozzarella, dan bawang.', 42000::bigint, 'pizza'),
    ('Four Cheese Pizza', 'four-cheese-pizza', 'Pizza dengan perpaduan empat jenis keju di atas dasar yang dipanggang.', 45000::bigint, 'pizza'),
    ('Creamy Mushroom Pasta', 'creamy-mushroom-pasta', 'Pasta dengan jamur tumis dalam saus creamy.', 38000::bigint, 'pasta'),
    ('Garlic Bread', 'garlic-bread', 'Roti panggang dengan mentega bawang putih dan rempah.', 18000::bigint, 'side'),
    ('Chicken Wings', 'chicken-wings', 'Sayap ayam berbumbu dengan lapisan saus gurih.', 29000::bigint, 'side'),
    ('Iced Lemon Tea', 'iced-lemon-tea', 'Teh dingin dengan sentuhan lemon yang menyegarkan.', 15000::bigint, 'minuman'),
    ('Mineral Water', 'mineral-water', 'Air mineral dalam kemasan untuk menemani pesananmu.', 8000::bigint, 'minuman')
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
