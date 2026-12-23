import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Category, CheckoutStoreSettings, Product } from "@/types";

export async function getCatalog() {
  const supabase = await createSupabaseServerClient();
  const [categoriesResult, productsResult] = await Promise.all([
    supabase.from("categories").select("id, name, slug, sort_order").order("sort_order").order("name"),
    supabase
      .from("products")
      .select("id, name, slug, description, price, image_url, is_available, is_featured, category_id")
      .eq("is_available", true)
      .order("name"),
  ]);

  if (categoriesResult.error) throw new Error("Kategori menu tidak dapat dimuat.");
  if (productsResult.error) throw new Error("Menu tidak dapat dimuat.");

  const categories: Category[] = categoriesResult.data ?? [];
  const products: Product[] = (productsResult.data ?? []).map((product) => ({
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description,
    price: Number(product.price),
    imageUrl: product.image_url,
    isAvailable: product.is_available,
    isFeatured: product.is_featured,
    categoryId: product.category_id,
  }));

  return { categories, products };
}

export async function getAvailableProductBySlug(slug: string): Promise<Product | null> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("products")
    .select("id, name, slug, description, price, image_url, is_available, is_featured, category_id")
    .eq("slug", slug)
    .eq("is_available", true)
    .maybeSingle();

  if (error) throw new Error("Detail produk tidak dapat dimuat.");
  if (!data) return null;

  return {
    id: data.id,
    name: data.name,
    slug: data.slug,
    description: data.description,
    price: Number(data.price),
    imageUrl: data.image_url,
    isAvailable: data.is_available,
    isFeatured: data.is_featured,
    categoryId: data.category_id,
  };
}

export async function getCheckoutStoreSettings(): Promise<CheckoutStoreSettings> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("store_settings")
    .select("address, pickup_instructions, delivery_fee, service_options")
    .eq("id", 1)
    .maybeSingle();

  if (error) throw new Error("Konfigurasi toko tidak dapat dimuat.");

  const serviceOptions = data?.service_options;
  const options = typeof serviceOptions === "object" && serviceOptions !== null
    ? serviceOptions as Record<string, unknown>
    : {};

  return {
    address: data?.address ?? null,
    pickupInstructions: data?.pickup_instructions ?? null,
    deliveryFee: data?.delivery_fee == null ? null : Number(data.delivery_fee),
    pickupEnabled: options.pickup !== false,
    deliveryEnabled: options.delivery !== false,
  };
}

