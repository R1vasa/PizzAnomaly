"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { formatRupiah } from "@/lib/format";
import type { Category, Product } from "@/types";
import { useCart } from "@/lib/use-cart";
import { useAuth } from "@/features/auth/auth-provider";

type SortOrder = "recommended" | "price-asc" | "price-desc";

export function MenuExplorer({ categories, products }: { categories: Category[]; products: Product[] }) {
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("recommended");
  const { items: cartItems, isReady: cartReady } = useCart();
  const { user } = useAuth();
  const hasProducts = products.length > 0;
  const hasActiveFilters = query.trim().length > 0 || categoryId !== "all" || sortOrder !== "recommended";

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("id-ID");
    const filtered = products.filter((product) => {
      const matchesQuery = product.name.toLocaleLowerCase("id-ID").includes(normalizedQuery);
      const matchesCategory = categoryId === "all" || product.categoryId === categoryId;
      return matchesQuery && matchesCategory;
    });

    return filtered.sort((a, b) => {
      if (sortOrder === "price-asc") return a.price - b.price;
      if (sortOrder === "price-desc") return b.price - a.price;
      return Number(b.isFeatured) - Number(a.isFeatured) || a.name.localeCompare(b.name, "id");
    });
  }, [categoryId, products, query, sortOrder]);

  function resetFilters() {
    setQuery("");
    setCategoryId("all");
    setSortOrder("recommended");
  }

  return (
    <>
      <div className="mt-8 grid gap-4 rounded-2xl border border-border bg-white p-4 md:grid-cols-[minmax(0,1fr)_220px] md:p-5">
        <div>
          <label htmlFor="menu-search" className="mb-2 block text-sm font-semibold">Cari menu</label>
          <input
            id="menu-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari nama produk..."
            disabled={!hasProducts}
            aria-describedby={!hasProducts ? "menu-controls-disabled" : undefined}
            className="min-h-12 w-full rounded-xl border border-border bg-cream-50 px-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>
        <div>
          <label htmlFor="menu-sort" className="mb-2 block text-sm font-semibold">Urutkan</label>
          <select
            id="menu-sort"
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value as SortOrder)}
            disabled={!hasProducts}
            className="min-h-12 w-full rounded-xl border border-border bg-cream-50 px-4 text-base focus-visible:ring-2 focus-visible:ring-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <option value="recommended">Rekomendasi</option>
            <option value="price-asc">Harga terendah</option>
            <option value="price-desc">Harga tertinggi</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <p className="mb-3 text-sm font-semibold">Kategori</p>
          <div className="flex flex-wrap gap-2" aria-label="Filter kategori">
            <button
              type="button"
              disabled={!hasProducts}
              aria-pressed={categoryId === "all"}
              onClick={() => setCategoryId("all")}
              className={`min-h-11 rounded-full border px-4 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-brand-600 disabled:cursor-not-allowed disabled:opacity-60 ${categoryId === "all" ? "border-brand-600 bg-brand-600 text-white" : "border-border bg-white hover:border-brand-600"}`}
            >
              Semua menu
            </button>
            {categories.map((category) => (
              <button
                type="button"
                key={category.id}
                disabled={!hasProducts}
                aria-pressed={categoryId === category.id}
                onClick={() => setCategoryId(category.id)}
                className={`min-h-11 rounded-full border px-4 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-brand-600 disabled:cursor-not-allowed disabled:opacity-60 ${categoryId === category.id ? "border-brand-600 bg-brand-600 text-white" : "border-border bg-white hover:border-brand-600"}`}
              >
                {category.name}
              </button>
            ))}
          </div>
          {!hasProducts && <p id="menu-controls-disabled" className="mt-3 text-sm text-ink-500">Filter tidak aktif karena katalog belum memiliki produk.</p>}
        </div>
      </div>

      {visibleProducts.length > 0 ? (
        <>
          <p className="mt-6 text-sm text-ink-700" aria-live="polite">Menampilkan {visibleProducts.length} dari {products.length} menu</p>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleProducts.map((product) => (
            (() => {
              const cartQuantity = user ? cartItems.find((item) => item.productId === product.id)?.quantity ?? 0 : 0;
              return (
            <article key={product.id} className="overflow-hidden rounded-2xl border border-border bg-white transition-shadow hover:shadow-md">
              <Link href={`/menu/${product.slug}`} className="block focus-visible:outline-offset-[-3px]">
                <div className="relative aspect-[4/3] bg-cream-100">
                  {product.imageUrl ? (
                    <Image src={product.imageUrl} alt={product.name} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw" className="object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center px-5 text-center text-sm text-ink-500" role="img" aria-label={`Foto ${product.name} belum tersedia`}>Foto produk belum tersedia</div>
                  )}
                </div>
                <div className="p-5">
                  {product.isFeatured && <span className="mb-2 inline-flex rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">Favorit</span>}
                  <h2 className="text-xl font-bold">{product.name}</h2>
                  <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-ink-700">{product.description || "Detail produk belum tersedia."}</p>
                  <p className="mt-4 font-bold text-brand-700">{formatRupiah(product.price)}</p>
                  {cartReady && cartQuantity > 0 && <p className="mt-3 inline-flex min-h-8 items-center rounded-full bg-brand-100 px-3 text-sm font-semibold text-brand-700" role="status">Di keranjang: {cartQuantity}</p>}
                </div>
              </Link>
            </article>
              );
            })()
          ))}
          </div>
        </>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-border bg-white px-6 py-14 text-center">
          <h2 className="text-xl font-bold">{products.length === 0 ? "Menu belum tersedia" : "Menu tidak ditemukan"}</h2>
          <p className="mx-auto mt-2 max-w-md text-ink-700">
            {products.length === 0
              ? "Produk yang tersedia akan muncul di sini setelah katalog resmi ditambahkan."
              : "Coba kata kunci atau kategori lain untuk menemukan menu."}
          </p>
          {products.length > 0 && (
            <button type="button" onClick={resetFilters} disabled={!hasActiveFilters} className="mt-5 min-h-11 rounded-xl border border-border px-5 font-semibold hover:border-brand-600 hover:text-brand-600 disabled:cursor-not-allowed disabled:opacity-50">
              Reset filter
            </button>
          )}
        </div>
      )}
    </>
  );
}
