"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { formatRupiah } from "@/lib/format";
import { readCart, writeCart, type StoredCartItem } from "@/lib/cart-storage";
import type { Product } from "@/types";

export function CartContent({ products }: { products: Product[] }) {
  const [items, setItems] = useState<StoredCartItem[]>([]);
  const [isReady, setIsReady] = useState(false);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    const availableIds = new Set(products.map((product) => product.id));
    const validItems = readCart().filter((item) => availableIds.has(item.productId));
    setItems(validItems);
    try {
      writeCart(validItems);
    } catch {
      setStorageError(true);
    }
    setIsReady(true);
  }, [products]);

  const cartProducts = useMemo(
    () => items.flatMap((item) => {
      const product = products.find((candidate) => candidate.id === item.productId);
      return product ? [{ product, quantity: item.quantity }] : [];
    }),
    [items, products],
  );
  const subtotal = cartProducts.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  function save(nextItems: StoredCartItem[]) {
    setItems(nextItems);
    try {
      writeCart(nextItems);
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }

  if (!isReady) {
    return <div className="mt-8 animate-pulse rounded-2xl bg-white p-8 text-ink-500" aria-live="polite">Memuat keranjang...</div>;
  }

  if (cartProducts.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-border bg-white px-6 py-14 text-center">
        <h2 className="text-xl font-bold">Keranjangmu masih kosong.</h2>
        <p className="mt-2 text-ink-700">Jelajahi menu untuk menemukan pilihan yang kamu suka.</p>
        <Link href="/menu" className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-brand-600 px-5 font-semibold text-white hover:bg-brand-700">Lihat menu</Link>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <section aria-label="Item keranjang" className="space-y-4">
        {cartProducts.map(({ product, quantity }) => (
          <article key={product.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-white p-5">
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-lg font-bold">{product.name}</h2>
              <p className="mt-1 text-sm text-ink-700">{formatRupiah(product.price)} per item</p>
            </div>
            <div className="flex items-center gap-2" aria-label={`Jumlah ${product.name}`}>
              <button type="button" aria-label={`Kurangi jumlah ${product.name}`} onClick={() => save(items.map((item) => item.productId === product.id ? { ...item, quantity: item.quantity - 1 } : item).filter((item) => item.quantity > 0))} className="min-h-11 min-w-11 rounded-lg border border-border text-lg font-semibold hover:border-brand-600">−</button>
              <span className="min-w-8 text-center font-semibold" aria-live="polite">{quantity}</span>
              <button type="button" aria-label={`Tambah jumlah ${product.name}`} onClick={() => save(items.map((item) => item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item))} className="min-h-11 min-w-11 rounded-lg border border-border text-lg font-semibold hover:border-brand-600">+</button>
            </div>
            <p className="w-full text-right font-bold sm:w-32">{formatRupiah(product.price * quantity)}</p>
            <button type="button" onClick={() => save(items.filter((item) => item.productId !== product.id))} className="min-h-11 rounded-lg px-3 text-sm font-semibold text-brand-700 underline underline-offset-4">Hapus</button>
          </article>
        ))}
        {storageError && <p role="alert" className="text-sm text-danger">Perubahan keranjang mungkin tidak tersimpan setelah halaman ditutup.</p>}
      </section>

      <aside className="h-fit rounded-2xl border border-border bg-white p-6">
        <h2 className="text-xl font-bold">Ringkasan pesanan</h2>
        <div className="mt-5 flex justify-between border-b border-border pb-4 text-ink-700">
          <span>Subtotal</span><span>{formatRupiah(subtotal)}</span>
        </div>
        <p className="mt-4 text-sm leading-6 text-ink-700">Biaya pengiriman ditentukan setelah metode pemenuhan dipilih.</p>
        <div className="mt-4 flex justify-between text-lg font-bold"><span>Total sementara</span><span>{formatRupiah(subtotal)}</span></div>
        <Link href="/checkout" className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-brand-600 px-5 font-semibold text-white hover:bg-brand-700">Lanjut ke checkout</Link>
      </aside>
    </div>
  );
}
