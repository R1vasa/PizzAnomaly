"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { readCart, type StoredCartItem } from "@/lib/cart-storage";
import { formatRupiah } from "@/lib/format";
import { useAuth } from "@/features/auth/auth-provider";
import type { CheckoutStoreSettings, FulfillmentType, Product } from "@/types";

export function CheckoutForm({ products, settings }: { products: Product[]; settings: CheckoutStoreSettings }) {
  const [items, setItems] = useState<StoredCartItem[]>([]);
  const [isReady, setIsReady] = useState(false);
  const [fulfillment, setFulfillment] = useState<FulfillmentType>("pickup");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"qris" | "cash" | "va">("qris");
  const [simulationComplete, setSimulationComplete] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    setCustomerName(typeof user?.user_metadata.full_name === "string" ? user.user_metadata.full_name : "");
    setPhone(typeof user?.user_metadata.phone === "string" ? user.user_metadata.phone : "");
    const availableIds = new Set(products.map((product) => product.id));
    setItems(readCart().filter((item) => availableIds.has(item.productId)));
    setIsReady(true);
  }, [products, user]);

  const cartProducts = useMemo(() => items.flatMap((item) => {
    const product = products.find((candidate) => candidate.id === item.productId);
    return product ? [{ product, quantity: item.quantity }] : [];
  }), [items, products]);
  const subtotal = cartProducts.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = fulfillment === "delivery" ? settings.deliveryFee : 0;
  const total = subtotal + (deliveryFee ?? 0);
  const deliveryCanBeSelected = settings.deliveryEnabled && settings.deliveryFee !== null;

  function submitOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSimulationComplete(true);
  }

  if (!isReady) {
    return <div className="mt-8 animate-pulse rounded-2xl bg-white p-8 text-ink-500" aria-busy="true" aria-live="polite">Memuat ringkasan checkout...</div>;
  }

  if (simulationComplete) {
    return (
      <section className="mt-8 rounded-2xl border border-brand-600/30 bg-white p-6 md:p-8" role="status" aria-live="polite">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">Simulasi checkout selesai</p>
        <h2 className="mt-2 text-2xl font-bold">Ringkasan pesanan siap ditinjau.</h2>
        <p className="mt-3 text-ink-700">Ini hanya simulasi. Pesanan belum dikirim atau disimpan dan belum ada pembayaran yang diproses.</p>
        <dl className="mt-5 grid gap-2 rounded-xl bg-cream-50 p-4 text-sm sm:grid-cols-2">
          <div><dt className="text-ink-700">Pelanggan</dt><dd className="font-semibold">{customerName}</dd></div>
          <div><dt className="text-ink-700">Penerimaan</dt><dd className="font-semibold">{fulfillment === "pickup" ? "Pick-up" : "Delivery"}</dd></div>
          <div><dt className="text-ink-700">Pembayaran (dummy)</dt><dd className="font-semibold">{paymentMethod === "va" ? "Virtual Account" : paymentMethod === "qris" ? "QRIS" : "Cash"}</dd></div>
          <div><dt className="text-ink-700">Total simulasi</dt><dd className="font-semibold">{formatRupiah(total)}</dd></div>
        </dl>
        <Link href="/menu" className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-brand-600 px-5 font-semibold text-white hover:bg-brand-700">Kembali ke menu</Link>
      </section>
    );
  }

  if (cartProducts.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-border bg-white px-6 py-14 text-center">
        <h2 className="text-xl font-bold">Keranjangmu masih kosong.</h2>
        <p className="mt-2 text-ink-700">Tambahkan menu sebelum melanjutkan checkout.</p>
        <Link href="/menu" className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-brand-600 px-5 font-semibold text-white hover:bg-brand-700">Lihat menu</Link>
      </div>
    );
  }

  return (
    <form className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]" onSubmit={submitOrder}>
      <div className="space-y-6">
        <section className="rounded-2xl border border-border bg-white p-5 md:p-7" aria-labelledby="customer-heading">
          <h2 id="customer-heading" className="text-xl font-bold">Informasi pelanggan</h2>
          <p className="mt-1 text-sm text-ink-700">Kontak ini digunakan untuk keperluan pesanan.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="customer-name" className="mb-2 block text-sm font-semibold">Nama lengkap</label>
              <input id="customer-name" name="customerName" autoComplete="name" required value={customerName} onChange={(event) => setCustomerName(event.target.value)} className="min-h-12 w-full rounded-xl border border-border bg-white px-4 focus-visible:ring-2 focus-visible:ring-brand-600" />
            </div>
            <div>
              <label htmlFor="customer-phone" className="mb-2 block text-sm font-semibold">Nomor telepon</label>
              <input id="customer-phone" name="phone" type="tel" autoComplete="tel" required value={phone} onChange={(event) => setPhone(event.target.value)} className="min-h-12 w-full rounded-xl border border-border bg-white px-4 focus-visible:ring-2 focus-visible:ring-brand-600" />
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-white p-5 md:p-7" aria-labelledby="fulfillment-heading">
          <h2 id="fulfillment-heading" className="text-xl font-bold">Cara menerima pesanan</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className={`flex min-h-20 cursor-pointer items-start gap-3 rounded-xl border p-4 ${fulfillment === "pickup" ? "border-brand-600 bg-brand-100/50" : "border-border"} ${!settings.pickupEnabled ? "cursor-not-allowed opacity-60" : ""}`}>
              <input type="radio" name="fulfillment" value="pickup" checked={fulfillment === "pickup"} disabled={!settings.pickupEnabled} onChange={() => setFulfillment("pickup")} className="mt-1 accent-brand-600" />
              <span><span className="block font-semibold">Pick-up</span><span className="mt-1 block text-sm text-ink-700">Tanpa biaya pengiriman</span></span>
            </label>
            <label className={`flex min-h-20 items-start gap-3 rounded-xl border p-4 ${fulfillment === "delivery" ? "border-brand-600 bg-brand-100/50" : "border-border"} ${deliveryCanBeSelected ? "cursor-pointer" : "cursor-not-allowed opacity-60"}`}>
              <input type="radio" name="fulfillment" value="delivery" checked={fulfillment === "delivery"} disabled={!deliveryCanBeSelected} onChange={() => setFulfillment("delivery")} className="mt-1 accent-brand-600" />
              <span><span className="block font-semibold">Delivery</span><span className="mt-1 block text-sm text-ink-700">{settings.deliveryFee === null ? "Tarif tetap belum dikonfigurasi" : `Biaya ${formatRupiah(settings.deliveryFee)}`}</span></span>
            </label>
          </div>

          {fulfillment === "pickup" ? (
            <div className="mt-4 rounded-xl bg-cream-50 p-4 text-sm leading-6 text-ink-700">
              <p className="font-semibold text-ink-900">Informasi pengambilan</p>
              {settings.address ? <p className="mt-1">{settings.address}</p> : <p className="mt-1">Alamat outlet belum dikonfigurasi.</p>}
              {settings.pickupInstructions && <p className="mt-1">{settings.pickupInstructions}</p>}
            </div>
          ) : (
            <div className="mt-4">
              <label htmlFor="delivery-address" className="mb-2 block text-sm font-semibold">Alamat lengkap</label>
              <textarea id="delivery-address" name="address" required value={address} onChange={(event) => setAddress(event.target.value)} rows={3} className="w-full rounded-xl border border-border bg-white p-4 focus-visible:ring-2 focus-visible:ring-brand-600" />
            </div>
          )}

          <div className="mt-4">
            <label htmlFor="order-notes" className="mb-2 block text-sm font-semibold">Catatan pesanan <span className="font-normal text-ink-500">(opsional)</span></label>
            <textarea id="order-notes" name="notes" value={notes} onChange={(event) => setNotes(event.target.value)} rows={2} className="w-full rounded-xl border border-border bg-white p-4 focus-visible:ring-2 focus-visible:ring-brand-600" />
          </div>
        </section>

        <section className="rounded-2xl border border-warning/40 bg-white p-5 md:p-6" aria-labelledby="payment-heading">
          <h2 id="payment-heading" className="text-lg font-bold">Metode pembayaran</h2>
          <p className="mt-2 text-sm leading-6 text-ink-700">Pilihan berikut hanya dummy untuk preview. Pembayaran belum diproses dan belum ada transaksi yang dibuat.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {([
              ["qris", "QRIS", "Simulasi pembayaran QRIS"],
              ["cash", "Cash", "Simulasi pembayaran tunai"],
              ["va", "Virtual Account", "Simulasi pembayaran VA"],
            ] as const).map(([value, label, description]) => (
              <label key={value} className={`flex min-h-20 cursor-pointer items-start gap-3 rounded-xl border p-4 ${paymentMethod === value ? "border-brand-600 bg-brand-100/50" : "border-border"}`}>
                <input type="radio" name="paymentMethod" value={value} checked={paymentMethod === value} onChange={() => setPaymentMethod(value)} className="mt-1 accent-brand-600" />
                <span><span className="block font-semibold">{label}</span><span className="mt-1 block text-xs leading-5 text-ink-700">{description}</span></span>
              </label>
            ))}
          </div>
          <p className="mt-3 text-xs text-ink-500">Metode terpilih: {paymentMethod === "va" ? "Virtual Account" : paymentMethod === "qris" ? "QRIS" : "Cash"} (dummy)</p>
        </section>
      </div>

      <aside className="h-fit rounded-2xl border border-border bg-white p-5 md:p-6 lg:sticky lg:top-6" aria-labelledby="summary-heading">
        <h2 id="summary-heading" className="text-xl font-bold">Ringkasan pesanan</h2>
        <ul className="mt-5 space-y-4">
          {cartProducts.map(({ product, quantity }) => (
            <li key={product.id} className="flex justify-between gap-4 text-sm">
              <span className="min-w-0"><span className="block font-semibold">{product.name}</span><span className="text-ink-700">{quantity} × {formatRupiah(product.price)}</span></span>
              <span className="shrink-0 font-semibold">{formatRupiah(quantity * product.price)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-5 space-y-3 border-t border-border pt-4 text-sm">
          <div className="flex justify-between gap-3"><dt className="text-ink-700">Subtotal</dt><dd>{formatRupiah(subtotal)}</dd></div>
          {fulfillment === "delivery" && <div className="flex justify-between gap-3"><dt className="text-ink-700">Biaya pengiriman</dt><dd>{deliveryFee === null ? "Belum tersedia" : formatRupiah(deliveryFee)}</dd></div>}
          <div className="flex justify-between gap-3 border-t border-border pt-3 text-lg font-bold"><dt>Total sementara</dt><dd>{formatRupiah(total)}</dd></div>
        </dl>
        <button type="submit" disabled={fulfillment === "delivery" && !deliveryCanBeSelected} className="mt-6 min-h-12 w-full rounded-xl bg-brand-600 px-5 font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60" aria-describedby="checkout-disabled-note">
          Simulasikan checkout
        </button>
        <p id="checkout-disabled-note" className="mt-3 text-sm leading-5 text-ink-700">Simulasi ini tidak menyimpan pesanan ke database dan tidak memproses pembayaran.</p>
        <Link href="/cart" className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-border px-5 font-semibold hover:border-brand-600 hover:text-brand-600">Kembali ke keranjang</Link>
      </aside>
    </form>
  );
}
