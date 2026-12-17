export interface CartItem {
  id: string;
  productId: string;
  variationId?: string;
  name: string;
  slug: string;
  brand?: string;
  sku?: string;
  price: number;
  formattedPrice: string;
  quantity: number;
  image?: string;
  stockStatus?: string;
  maxQuantity?: number;
  selectedAttributes?: Record<string, string>;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
}
