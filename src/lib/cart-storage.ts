export const CART_STORAGE_KEY = "pizzanomaly-cart";

export interface StoredCartItem {
  productId: string;
  quantity: number;
}

export function readCart(): StoredCartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    return value.filter((item): item is StoredCartItem =>
      typeof item === "object" && item !== null &&
      typeof item.productId === "string" &&
      Number.isInteger(item.quantity) && item.quantity > 0,
    );
  } catch {
    return [];
  }
}

export function writeCart(items: StoredCartItem[]) {
  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("pizzanomaly-cart-change"));
}
