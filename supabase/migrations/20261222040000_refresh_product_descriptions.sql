-- Align customer-facing product descriptions with each menu item's name.
with descriptions(slug, description) as (
  values
    ('truffle-mushroom-delight', 'Pasta creamy dengan jamur yang ditumis dan sentuhan aroma truffle.'),
    ('pepperoni-pizza', 'Pizza klasik dengan irisan pepperoni gurih di atas saus tomat dan keju leleh.'),
    ('anomaly-supreme', 'Pizza dengan aneka topping bercita rasa gurih dalam satu sajian spesial.'),
    ('spicy-tuna-pizza', 'Pizza tuna pedas dengan irisan cabai dan bawang bombai.'),
    ('creamy-chicken-alfredo', 'Fettuccine lembut dengan ayam dan saus Alfredo yang creamy.'),
    ('spaghetti-bolognese', 'Spaghetti dengan saus Bolognese kaya rasa yang melapisi setiap helainya.'),
    ('mac-n-cheese', 'Makaroni dengan saus keju creamy untuk hidangan gurih dan mengenyangkan.'),
    ('milk-shake', 'Milkshake dingin dengan tekstur creamy untuk menemani hidangan favoritmu.'),
    ('sparkling-lemonade', 'Lemonade segar dengan sensasi soda yang ringan.'),
    ('classic-margherita', 'Pizza Margherita dengan saus tomat, keju mozzarella, dan basil.'),
    ('bbq-chicken-pizza', 'Pizza ayam dengan saus barbeku, keju mozzarella, dan bawang.'),
    ('four-cheese-pizza', 'Pizza dengan perpaduan empat jenis keju di atas dasar yang dipanggang.'),
    ('creamy-mushroom-pasta', 'Pasta dengan jamur tumis dalam saus creamy.'),
    ('garlic-bread', 'Roti panggang dengan mentega bawang putih dan rempah.'),
    ('chicken-wings', 'Sayap ayam berbumbu dengan lapisan saus gurih.'),
    ('iced-lemon-tea', 'Teh dingin dengan sentuhan lemon yang menyegarkan.'),
    ('mineral-water', 'Air mineral dalam kemasan untuk menemani pesananmu.')
)
update public.products as product
set description = descriptions.description
from descriptions
where product.slug = descriptions.slug;
