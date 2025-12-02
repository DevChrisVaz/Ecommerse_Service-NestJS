export interface CartItemDto {
  id: string;
  variantId: string;
  productId: string;
  productName: string;
  variantName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  currency: string;
  addedAt: Date;
}

export interface CartTotalsDto {
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  currency: string;
}

export interface CartDto {
  id: string;
  customerId: string | null;
  sessionId: string;
  status: string;
  currency: string;
  items: CartItemDto[];
  itemCount: number;
  totalQuantity: number;
  appliedPromotionIds: string[];
  totals: CartTotalsDto;
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
}
