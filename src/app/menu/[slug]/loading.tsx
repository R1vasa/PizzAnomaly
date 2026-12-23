import { SiteHeader } from "@/components/site-header";

export default function ProductLoading() {
  return (
    <main className="min-h-screen bg-cream-50" aria-busy="true" aria-live="polite">
      <SiteHeader />
      <section className="mx-auto max-w-content px-5 py-8 md:px-8 md:py-12 lg:px-12">
        <span className="sr-only">Memuat detail produk...</span>
        <div className="h-4 w-48 animate-pulse rounded bg-cream-100" />
        <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12">
          <div className="aspect-[4/3] animate-pulse rounded-2xl bg-cream-100" />
          <div className="self-center space-y-4">
            <div className="h-10 w-3/4 animate-pulse rounded bg-cream-100" />
            <div className="h-20 animate-pulse rounded bg-cream-100" />
            <div className="h-8 w-1/3 animate-pulse rounded bg-cream-100" />
            <div className="h-12 w-48 animate-pulse rounded-xl bg-cream-100" />
          </div>
        </div>
      </section>
    </main>
  );
}
