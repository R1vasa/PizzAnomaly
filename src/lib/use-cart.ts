"use client";

import { useEffect, useState } from "react";
import { readCart, type StoredCartItem } from "@/lib/cart-storage";

export function useCart() {
  const [items, setItems] = useState<StoredCartItem[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const sync = () => {
      setItems(readCart());
      setIsReady(true);
    };
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("pizzanomaly-cart-change", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("pizzanomaly-cart-change", sync);
    };
  }, []);

  return { items, isReady, totalQuantity: items.reduce((total, item) => total + item.quantity, 0) };
}
