import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { AddToCartButton } from "@/features/cart/add-to-cart-button";
import { getAvailableProductBySlug } from "@/lib/catalog";
import { formatRupiah } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  try {
    const product = await getAvailableProductBySlug(slug);
    return { title: product ? `${product.name} | PizzAnomaly` : "Produk tidak ditemukan | PizzAnomaly" };
  } catch {
    return { title: "Menu | PizzAnomaly" };
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let product;
  try {
    product = await getAvailableProductBySlug(slug);
  } catch {
    return (
      <main className="min-h-screen bg-cream-50">
        <SiteHeader />
        <section className="mx-auto max-w-content px-5 py-16 md:px-8 lg:px-12">
          <h1 className="text-3xl font-bold">Detail menu belum dapat dimuat</h1>
          <p className="mt-3 text-ink-700">Periksa koneksi Supabase, lalu coba lagi.</p>
          <Link href="/menu" className="mt-6 inline-flex min-h-11 items-center rounded-xl border border-border px-5 font-semibold">Kembali ke menu</Link>
        </section>
      </main>
    );
  }

  if (!product) notFound();

  return (
    <main className="min-h-screen bg-cream-50">
      <SiteHeader />
      <section className="mx-auto max-w-content px-5 py-8 md:px-8 md:py-12 lg:px-12">
        <nav aria-label="Breadcrumb" className="text-sm text-ink-700">
          <Link href="/menu" className="underline decoration-border underline-offset-4 hover:text-brand-600">Menu</Link>
          <span aria-hidden="true"> / </span>
          <span>{product.name}</span>
        </nav>
        <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-cream-100">
            {product.imageUrl ? (
              <Image src={product.imageUrl} alt={product.name} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-cover" priority />
            ) : (
              <div className="flex h-full items-center justify-center px-6 text-center text-ink-500" role="img" aria-label={`Foto ${product.name} belum tersedia`}>Foto produk belum tersedia</div>
            )}
          </div>
          <div className="self-center">
            {product.isFeatured && <span className="inline-flex rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">Favorit</span>}
            <h1 className="mt-3 text-4xl font-bold tracking-tight">{product.name}</h1>
            <p className="mt-4 text-lg leading-8 text-ink-700">{product.description || "Detail produk belum tersedia."}</p>
            <p className="mt-6 text-2xl font-bold text-brand-700">{formatRupiah(product.price)}</p>
            <AddToCartButton productId={product.id} />
            <p className="mt-6 rounded-xl border border-border bg-white p-4 text-sm leading-6 text-ink-700">
              Pilihan ukuran atau tambahan belum ditampilkan karena data variasi produk belum tersedia.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
