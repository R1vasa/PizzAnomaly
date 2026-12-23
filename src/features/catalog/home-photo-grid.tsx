"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import type { Product } from "@/types";

export function HomePhotoGrid({ products }: { products: Product[] }) {
  const [expandedProductId, setExpandedProductId] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  if (products.length === 0) {
    return <p className="mt-8 rounded-2xl border border-border bg-white p-6 text-ink-700">Belum ada menu rekomendasi yang tersedia.</p>;
  }

  return (
    <div
      className="mt-8 grid auto-rows-[clamp(9rem,20vw,15rem)] grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:gap-5"
      onMouseLeave={() => setExpandedProductId(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpandedProductId(null);
      }}
      aria-label="Katalog foto menu PizzAnomaly"
    >
      {products.map((product) => {
        const expanded = expandedProductId === product.id;
        return (
          <motion.div
            key={product.id}
            layout
            transition={{ layout: { duration: reduceMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] } }}
            className={expanded ? "col-span-2 row-span-2" : "col-span-1 row-span-1"}
          >
            <Link
              href={`/menu/${product.slug}`}
              onMouseEnter={() => setExpandedProductId(product.id)}
              onFocus={() => setExpandedProductId(product.id)}
              className="group relative block h-full min-h-0 overflow-hidden rounded-2xl bg-cream-100 shadow-soft ring-1 ring-border focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-600"
              aria-label={`${product.name}: buka detail produk`}
            >
              {product.imageUrl ? (
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="absolute inset-0 bg-cream-100" aria-hidden="true" />
              )}
              <div className={`absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent transition-opacity duration-300 ${expanded ? "opacity-100" : "opacity-70"}`} />
              <div className={`absolute inset-x-0 bottom-0 p-4 text-white transition-all duration-300 sm:p-5 ${expanded ? "translate-y-0 opacity-100" : "translate-y-1 opacity-90"}`}>
                <h3 className={`font-bold leading-tight ${expanded ? "text-xl sm:text-2xl" : "text-sm sm:text-base"}`}>{product.name}</h3>
                {expanded && <p className="mt-2 line-clamp-2 max-w-xl text-sm text-white/90">{product.description}</p>}
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
