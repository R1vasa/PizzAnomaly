import { SiteHeader } from "@/components/site-header";

export default function CheckoutLoading() {
  return (
    <main className="min-h-screen bg-cream-50" aria-busy="true" aria-live="polite">
      <SiteHeader />
      <section className="mx-auto max-w-content px-5 py-12 md:px-8 md:py-16 lg:px-12">
        <span className="sr-only">Memuat checkout...</span>
        <div className="h-4 w-36 animate-pulse rounded bg-cream-100" />
        <div className="mt-4 h-12 w-64 animate-pulse rounded bg-cream-100" />
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-6">
            <div className="h-56 animate-pulse rounded-2xl bg-white" />
            <div className="h-72 animate-pulse rounded-2xl bg-white" />
          </div>
          <div className="h-96 animate-pulse rounded-2xl bg-white" />
        </div>
      </section>
    </main>
  );
}
