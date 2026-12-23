-- Use matching local product images from the public directory.
with images(slug, image_url) as (
  values
    ('anomaly-supreme', '/anomaly-supreme.jpg'),
    ('bbq-chicken-pizza', '/bbq-pizza.jpg'),
    ('chicken-wings', '/chicken-wing.jpg'),
    ('classic-margherita', '/margherita-pizza.jpg'),
    ('creamy-chicken-alfredo', '/chicken-alfredo.jpg'),
    ('creamy-mushroom-pasta', '/mushroom-pasta.jpg'),
    ('four-cheese-pizza', '/four-cheese-pizza.jpg'),
    ('garlic-bread', '/garlic-bread.jpg'),
    ('iced-lemon-tea', '/lemon-tea.jpg'),
    ('milk-shake', '/milk-shake.jpg'),
    ('mineral-water', '/mineral-water.jpg'),
    ('truffle-mushroom-delight', '/mushroom-pizza.jpg'),
    ('pepperoni-pizza', '/papperoni-pizza.jpg'),
    ('sparkling-lemonade', '/spark-lemonade.jpg'),
    ('spicy-tuna-pizza', '/spicy-tuna-pizza.jpg')
)
update public.products as product
set image_url = images.image_url
from images
where product.slug = images.slug;
