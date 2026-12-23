"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { readCart, writeCart } from "@/lib/cart-storage";
import { useCart } from "@/lib/use-cart";
import { useAuth } from "@/features/auth/auth-provider";

export function AddToCartButton({ productId }: { productId: string }) {
  const [message, setMessage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const router = useRouter();
  const pathname = usePathname();
  const { user, isLoading: authLoading } = useAuth();
  const { items, isReady } = useCart();
  const cartQuantity = items.find((item) => item.productId === productId)?.quantity ?? 0;

  function addToCart() {
    if (!user) {
      router.push(`/login?next=${encodeURIComponent(pathname)}`);
      return;
    }
    try {
      const items = readCart();
      const existing = items.find((item) => item.productId === productId);
      if (existing) existing.quantity += quantity;
      else items.push({ productId, quantity });
      writeCart(items);
      setMessage(`${quantity} ${quantity === 1 ? "produk ditambahkan" : "produk ditambahkan"} ke keranjang.`);
    } catch {
      setMessage("Keranjang tidak dapat disimpan di perangkat ini.");
    }
  }

  return (
    <div className="mt-6">
      <label htmlFor="product-quantity" className="mb-2 block text-sm font-semibold">Jumlah</label>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex min-h-12 items-center overflow-hidden rounded-xl border border-border bg-white">
          <button type="button" aria-label="Kurangi jumlah" disabled={quantity <= 1} onClick={() => setQuantity((current) => Math.max(1, current - 1))} className="min-h-12 min-w-12 text-xl font-semibold hover:bg-cream-100 disabled:opacity-40">−</button>
          <input id="product-quantity" aria-label="Jumlah produk" type="number" min="1" step="1" value={quantity} onChange={(event) => setQuantity(Math.max(1, Number.parseInt(event.target.value, 10) || 1))} className="w-14 border-x border-border py-3 text-center font-semibold outline-none" />
          <button type="button" aria-label="Tambah jumlah" onClick={() => setQuantity((current) => current + 1)} className="min-h-12 min-w-12 text-xl font-semibold hover:bg-cream-100">+</button>
        </div>
        <button type="button" disabled={authLoading} onClick={addToCart} className="min-h-12 flex-1 rounded-xl bg-brand-600 px-6 font-semibold text-white hover:bg-brand-700 disabled:cursor-wait disabled:opacity-60 sm:flex-none">
          {authLoading ? "Memeriksa akun..." : user ? "Tambah ke keranjang" : "Masuk untuk tambah"}
        </button>
      </div>
      {isReady && cartQuantity > 0 && <p className="mt-3 inline-flex min-h-9 items-center rounded-full bg-brand-100 px-4 text-sm font-semibold text-brand-700" role="status">{cartQuantity} sudah ada di keranjang</p>}
      <p className="mt-2 min-h-5 text-sm text-ink-700" role="status" aria-live="polite">{message}</p>
    </div>
  );
}
