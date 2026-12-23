export type FulfillmentType = "pickup" | "delivery";

export interface Category {
  id: string;
  name: string;
  slug: string;
  sort_order: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string | null;
  isAvailable: boolean;
  isFeatured: boolean;
  categoryId: string | null;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CheckoutStoreSettings {
  address: string | null;
  pickupInstructions: string | null;
  deliveryFee: number | null;
  pickupEnabled: boolean;
  deliveryEnabled: boolean;
}
