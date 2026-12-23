import { SiteHeader } from "@/components/site-header";
import { AuthForm } from "@/features/auth/auth-form";

export const metadata = { title: "Masuk | PizzAnomaly", description: "Masuk untuk menyimpan menu ke keranjang PizzAnomaly." };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const nextPath = next?.startsWith("/") && !next.startsWith("//") ? next : "/menu";
  return <main className="min-h-screen bg-cream-50"><SiteHeader /><section className="mx-auto max-w-md px-5 py-12 md:py-16">
    <div className="rounded-2xl border border-border bg-white p-6 md:p-8"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-600">Selamat datang kembali</p><h1 className="mt-2 text-3xl font-bold">Masuk ke akun</h1><p className="mt-2 text-ink-700">Masuk untuk menambahkan menu ke keranjang.</p><AuthForm mode="login" nextPath={nextPath} /></div>
  </section></main>;
}
