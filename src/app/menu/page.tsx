import { SiteHeader } from "@/components/site-header";
import { MenuExplorer } from "@/features/catalog/menu-explorer";
import { getCatalog } from "@/lib/catalog";
import Link from "next/link";

export const metadata = {
  title: "Menu | PizzAnomaly",
  description: "Jelajahi menu PizzAnomaly.",
};

export const dynamic = "force-dynamic";

export default async function MenuPage() {
  let catalog;
  let hasError = false;

  try {
    catalog = await getCatalog();
  } catch {
    hasError = true;
  }

  return (
    <main className="min-h-screen bg-cream-50">
      <SiteHeader />
      <section className="mx-auto max-w-content px-5 py-12 md:px-8 md:py-16 lg:px-12">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-600">PizzAnomaly menu</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Cari slice favoritmu.</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-700">Jelajahi menu dan temukan pilihan yang pas untukmu.</p>
        {hasError || !catalog ? (
          <div role="alert" className="mt-8 rounded-2xl border border-danger/30 bg-white p-6">
            <h2 className="font-bold">Menu belum dapat dimuat</h2>
            <p className="mt-2 text-ink-700">Coba muat ulang halaman. Jika masalah berlanjut, periksa koneksi Supabase.</p>
            <Link href="/menu" className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-brand-600 px-5 font-semibold text-white hover:bg-brand-700 focus-visible:ring-2 focus-visible:ring-brand-600">
              Coba muat ulang
            </Link>
          </div>
        ) : (
          <MenuExplorer categories={catalog.categories} products={catalog.products} />
        )}
      </section>
    </main>
  );
}
