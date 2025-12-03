export interface OrderItemResponseDto {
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
}

export interface ShippingAddressResponseDto {
  recipientName: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
}

export interface OrderTotalsResponseDto {
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  currency: string;
}

export interface OrderPaymentResponseDto {
  paymentId: string;
  amount: number;
  currency: string;
  paymentMethod: string;
  paidAt: Date;
}

export interface OrderShippingResponseDto {
  trackingNumber: string;
  carrier: string;
  shippedAt: Date;
  estimatedDeliveryDate?: Date;
}

export interface OrderNoteResponseDto {
  id: string;
  content: string;
  isInternal: boolean;
  addedBy: string;
  addedAt: Date;
}

export interface OrderResponseDto {
  id: string;
  customerId: string;
  cartId: string;
  status: string;
  items: OrderItemResponseDto[];
  shippingAddress: ShippingAddressResponseDto;
  totals: OrderTotalsResponseDto;
  promotionIds: string[];
  payment?: OrderPaymentResponseDto;
  shipping?: OrderShippingResponseDto;
  deliveredAt?: Date;
  notes: OrderNoteResponseDto[];
  version: number;
  createdAt: Date;
  updatedAt: Date;
}
