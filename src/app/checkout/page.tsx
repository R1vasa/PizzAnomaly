import { SiteHeader } from "@/components/site-header";
import { CheckoutForm } from "@/features/checkout/checkout-form";
import { getCatalog, getCheckoutStoreSettings } from "@/lib/catalog";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";
export const metadata = { title: "Checkout | PizzAnomaly", description: "Periksa pesanan dan pilih metode pemenuhan." };

export default async function CheckoutPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=%2Fcheckout");
  try {
    const [catalog, storeSettings] = await Promise.all([getCatalog(), getCheckoutStoreSettings()]);
    return (
      <main className="min-h-screen bg-cream-50">
        <SiteHeader />
        <section className="mx-auto max-w-content px-5 py-12 md:px-8 md:py-16 lg:px-12">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-600">Satu langkah lagi</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Checkout</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-700">Periksa item, isi detail kontak, lalu pilih cara menerima pesanan.</p>
          <CheckoutForm products={catalog.products} settings={storeSettings} />
        </section>
      </main>
    );
  } catch {
    return (
      <main className="min-h-screen bg-cream-50">
        <SiteHeader />
        <section className="mx-auto max-w-content px-5 py-12 md:px-8 md:py-16 lg:px-12">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-600">Satu langkah lagi</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">Checkout</h1>
          <div role="alert" className="mt-8 rounded-2xl border border-danger/30 bg-white p-6">
            <h2 className="font-bold">Checkout belum dapat dimuat</h2>
            <p className="mt-2 text-ink-700">Katalog atau konfigurasi toko sedang tidak tersedia. Coba muat ulang halaman.</p>
          </div>
        </section>
      </main>
    );
  }
}
