import { SiteHeader } from "@/components/site-header";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { CartContent } from "@/features/cart/cart-content";
import { getCatalog } from "@/lib/catalog";

export const dynamic = "force-dynamic";
export const metadata = { title: "Keranjang | PizzAnomaly" };

export default async function CartPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=%2Fcart");
  let products;
  try {
    ({ products } = await getCatalog());
  } catch {
    products = null;
  }

  return (
    <main className="min-h-screen bg-cream-50">
      <SiteHeader />
      <section className="mx-auto max-w-content px-5 py-12 md:px-8 md:py-16 lg:px-12">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-600">Pesananmu</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight">Keranjang</h1>
        {products ? <CartContent products={products} /> : <p role="alert" className="mt-8 rounded-2xl border border-danger/30 bg-white p-6">Keranjang tidak dapat dimuat. Periksa koneksi Supabase, lalu coba lagi.</p>}
      </section>
    </main>
  );
}
