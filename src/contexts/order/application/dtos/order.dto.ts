export interface OrderItemDto {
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

export interface ShippingAddressDto {
  recipientName: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
}

export interface OrderTotalsDto {
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  currency: string;
}

export interface PaymentInfoDto {
  paymentId: string;
  amount: number;
  currency: string;
  paymentMethod: string;
  paidAt: Date;
}

export interface ShippingInfoDto {
  trackingNumber: string;
  carrier: string;
  shippedAt: Date;
  estimatedDeliveryDate?: Date;
}

export interface OrderNoteDto {
  id: string;
  content: string;
  isInternal: boolean;
  addedBy: string;
  addedAt: Date;
}

export interface OrderDto {
  id: string;
  customerId: string;
  cartId: string;
  status: string;
  items: OrderItemDto[];
  shippingAddress: ShippingAddressDto;
  totals: OrderTotalsDto;
  promotionIds: string[];
  payment?: PaymentInfoDto;
  shipping?: ShippingInfoDto;
  deliveredAt?: Date;
  notes: OrderNoteDto[];
  version: number;
  createdAt: Date;
  updatedAt: Date;
}
