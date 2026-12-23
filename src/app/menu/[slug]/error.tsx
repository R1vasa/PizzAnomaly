"use client";

import Link from "next/link";

export default function ProductError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="min-h-screen bg-cream-50 px-5 py-16">
      <section role="alert" className="mx-auto max-w-xl rounded-2xl border border-danger/30 bg-white p-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-danger">Gangguan katalog</p>
        <h1 className="mt-3 text-3xl font-bold">Detail produk belum dapat dimuat</h1>
        <p className="mt-3 text-ink-700">Koneksi katalog sedang bermasalah. Coba muat ulang detail produk.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="min-h-11 rounded-xl bg-brand-600 px-5 font-semibold text-white hover:bg-brand-700 focus-visible:ring-2 focus-visible:ring-brand-600">
            Coba lagi
          </button>
          <Link href="/menu" className="inline-flex min-h-11 items-center rounded-xl border border-border px-5 font-semibold hover:border-brand-600">
            Kembali ke menu
          </Link>
        </div>
      </section>
    </main>
  );
}
