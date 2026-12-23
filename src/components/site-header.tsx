"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/use-cart";
import { writeCart } from "@/lib/cart-storage";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { useAuth } from "@/features/auth/auth-provider";

export function SiteHeader() {
  const { totalQuantity, isReady } = useCart();
  const { user, isLoading } = useAuth();
  const router = useRouter();

  async function signOut() {
    writeCart([]);
    await createSupabaseBrowserClient().auth.signOut();
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-cream-50/95 backdrop-blur">
      <div className="mx-auto flex min-h-20 max-w-content items-center justify-between px-5 md:px-8 lg:px-12">
        <Link href="/" className="text-xl font-bold tracking-tight" aria-label="PizzAnomaly home">
          Pizz<span className="text-brand-600">Anomaly</span>
        </Link>
        <nav aria-label="Navigasi utama" className="flex items-center gap-2 text-sm font-medium sm:gap-4">
          <Link className="min-h-11 rounded-lg px-3 py-3 hover:text-brand-600" href="/">Home</Link>
          <Link className="min-h-11 rounded-lg px-3 py-3 hover:text-brand-600" href="/menu">Menu</Link>
          <Link className="relative inline-flex min-h-11 items-center gap-2 rounded-lg px-3 py-3 hover:text-brand-600" href="/cart" aria-label={user && isReady && totalQuantity > 0 ? `Keranjang, ${totalQuantity} barang` : "Keranjang"}>
            Keranjang
            {user && isReady && totalQuantity > 0 && <span className="inline-flex min-h-6 min-w-6 items-center justify-center rounded-full bg-brand-600 px-1.5 text-xs font-bold text-white" aria-hidden="true">{totalQuantity > 99 ? "99+" : totalQuantity}</span>}
          </Link>
          {isLoading ? <span className="px-3 text-ink-500">Akun...</span> : user ? <button type="button" onClick={signOut} className="min-h-11 rounded-lg px-3 py-3 hover:text-brand-600">Keluar</button> : <Link className="min-h-11 rounded-lg px-3 py-3 hover:text-brand-600" href="/login">Masuk</Link>}
        </nav>
      </div>
    </header>
  );
}
