import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { HomePhotoGrid } from "@/features/catalog/home-photo-grid";
import { SiteFooter } from "@/components/site-footer";
import { getCatalog } from "@/lib/catalog";
import type { Product } from "@/types";
import { LeafletMap } from "@/features/location/leaflet-map";

export const dynamic = "force-dynamic";

const HOME_RECOMMENDED_SLUGS = [
  "mac-n-cheese",
  "milk-shake",
  "sparkling-lemonade",
  "anomaly-supreme",
  "creamy-chicken-alfredo",
  "bbq-chicken-pizza",
  "four-cheese-pizza",
  "classic-margherita",
] as const;

export default async function HomePage() {
  let products: Product[] = [];
  try {
    ({ products } = await getCatalog());
  } catch {
    products = [];
  }
  const productsBySlug = new Map(products.map((product) => [product.slug, product]));
  const recommendedProducts = HOME_RECOMMENDED_SLUGS.flatMap((slug) => {
    const product = productsBySlug.get(slug);
    return product ? [product] : [];
  });

  return (
    <main className="min-h-screen bg-cream-50">
      <SiteHeader />
      <section className="w-full px-3 pb-14 pt-5 sm:px-4 md:px-5 md:pb-20 md:pt-8 lg:px-6">
        <div className="relative isolate flex min-h-[26rem] items-center overflow-hidden rounded-3xl bg-ink-900 md:min-h-[34rem] lg:min-h-[38rem]">
          <Image src="/hero.png" alt="Pizza pepperoni PizzAnomaly dengan tomat segar dan basil" fill priority sizes="(max-width: 1280px) 100vw, 1280px" className="-z-20 object-cover object-[34%_center] md:object-center" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/15 via-black/20 to-black/75" aria-hidden="true" />
          <div className="ml-auto max-w-2xl px-6 py-12 text-white sm:px-10 md:px-14 lg:px-16">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-white/80">PizzAnomaly</p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">Where every slice tastes Anomaly.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/85">Temukan pilihan menu PizzAnomaly dan jelajahi katalog yang tersedia.</p>
            <Link href="/menu" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-brand-600 px-6 font-semibold text-white hover:bg-brand-700">Lihat menu</Link>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-content px-5 pb-20 md:px-8 lg:px-12" aria-labelledby="home-menu-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-600">Pilihan untukmu</p>
            <h2 id="home-menu-heading" className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">Menu rekomendasi</h2>
          </div>
          <Link href="/menu" className="min-h-11 rounded-xl border border-border bg-white px-4 py-3 text-sm font-semibold hover:border-brand-600 hover:text-brand-600">Lihat semua menu</Link>
        </div>
        <HomePhotoGrid products={recommendedProducts} />
      </section>
      <section id="contact" className="mx-auto max-w-content scroll-mt-24 px-5 pb-16 md:px-8 lg:px-12" aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="mb-5 text-3xl font-bold tracking-tight md:text-4xl">Our Location</h2>
        <div className="grid gap-4 rounded-[1.75rem] bg-brand-600 p-4 text-white sm:p-6 lg:grid-cols-2 lg:gap-7 lg:p-8">
          <div>
            <div className="overflow-hidden rounded-2xl border-2 border-white/80 bg-white p-1">
              <LeafletMap />
            </div>
            <address className="mt-3 px-2 text-sm leading-6 not-italic sm:px-3">Jl. Cengkeh No. 8, Tulusrejo, Kec. Lowokwaru, Kota Malang, Jawa Timur 65141</address>
          </div>
          <div className="flex flex-col justify-center gap-3 py-2 sm:gap-4 sm:py-4">
            <div>
              <p className="mb-2 font-semibold">No. Telepon</p>
              <a href="tel:+6283870577358" className="block min-h-11 rounded-xl bg-white px-4 py-3 font-bold text-ink-900 hover:bg-cream-100">+62 838-7057-7358</a>
            </div>
            <div>
              <p className="mb-2 font-semibold">Instagram</p>
              <a href="https://www.instagram.com/PizzAnomaly/" target="_blank" rel="noreferrer" className="block min-h-11 rounded-xl bg-white px-4 py-3 font-bold text-ink-900 hover:bg-cream-100">@PizzAnomaly</a>
            </div>
            <div>
              <p className="mb-2 font-semibold">Email</p>
              <a href="mailto:PizzNomal@gmail.com" className="block min-h-11 break-all rounded-xl bg-white px-4 py-3 font-bold text-ink-900 hover:bg-cream-100">PizzNomal@gmail.com</a>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
