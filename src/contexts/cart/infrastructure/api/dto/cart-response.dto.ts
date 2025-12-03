export interface CartItemResponseDto {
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

export interface CartTotalsResponseDto {
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  currency: string;
}

export interface CartResponseDto {
  id: string;
  customerId: string | null;
  sessionId: string;
  status: string;
  currency: string;
  items: CartItemResponseDto[];
  itemCount: number;
  totalQuantity: number;
  appliedPromotionIds: string[];
  totals: CartTotalsResponseDto;
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
