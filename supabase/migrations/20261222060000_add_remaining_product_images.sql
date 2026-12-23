-- Set the two product image paths added after the initial image mapping.
update public.products
set image_url = case slug
  when 'mac-n-cheese' then '/mac-n-cheese.jpg'
  when 'spaghetti-bolognese' then '/spaghetti-bolognese.jpg'
end
where slug in ('mac-n-cheese', 'spaghetti-bolognese');
