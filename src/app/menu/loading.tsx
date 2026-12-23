import { SiteHeader } from "@/components/site-header";

export default function MenuLoading() {
  return (
    <main className="min-h-screen bg-cream-50" aria-busy="true" aria-live="polite">
      <SiteHeader />
      <section className="mx-auto max-w-content px-5 py-12 md:px-8 md:py-16 lg:px-12">
        <span className="sr-only">Memuat katalog menu...</span>
        <div className="h-4 w-40 animate-pulse rounded bg-cream-100" />
        <div className="mt-4 h-12 max-w-xl animate-pulse rounded bg-cream-100" />
        <div className="mt-4 h-6 max-w-2xl animate-pulse rounded bg-cream-100" />
        <div className="mt-8 grid gap-4 rounded-2xl border border-border bg-white p-4 md:grid-cols-[minmax(0,1fr)_220px] md:p-5">
          <div className="h-16 animate-pulse rounded-xl bg-cream-100" />
          <div className="h-16 animate-pulse rounded-xl bg-cream-100" />
          <div className="h-10 animate-pulse rounded-xl bg-cream-100 md:col-span-2" />
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }, (_, index) => (
            <div key={index} className="overflow-hidden rounded-2xl border border-border bg-white">
              <div className="aspect-[4/3] animate-pulse bg-cream-100" />
              <div className="space-y-3 p-5">
                <div className="h-5 w-3/4 animate-pulse rounded bg-cream-100" />
                <div className="h-4 animate-pulse rounded bg-cream-100" />
                <div className="h-4 w-1/2 animate-pulse rounded bg-cream-100" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
