import { SiteHeader } from "@/components/site-header";
import { AuthForm } from "@/features/auth/auth-form";

export const metadata = { title: "Daftar | PizzAnomaly", description: "Buat akun PizzAnomaly dengan nama, email, dan nomor HP." };

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const nextPath = next?.startsWith("/") && !next.startsWith("//") ? next : "/menu";
  return <main className="min-h-screen bg-cream-50"><SiteHeader /><section className="mx-auto max-w-md px-5 py-12 md:py-16">
    <div className="mt-5 rounded-2xl border border-border bg-white p-6 md:p-8"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-600">Bergabung dengan kami</p><h1 className="mt-2 text-3xl font-bold">Buat akun</h1><p className="mt-2 text-ink-700">Nama, email, dan nomor HP digunakan untuk akun serta pesananmu.</p><AuthForm mode="register" nextPath={nextPath} /></div>
  </section></main>;
}
