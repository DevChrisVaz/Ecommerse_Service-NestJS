import { Identifier } from '../../../../shared/domain/identifier';
import { ValueObject } from '../../../../shared/domain/value-object';
import { Money } from '../../../../shared/domain/money';

export class OrderId extends Identifier {
  static create(value: string): OrderId {
    return new OrderId(value);
  }
  static generate(): OrderId {
    return new OrderId(Identifier.generateUUID());
  }
}

export class OrderItemId extends Identifier {
  static create(value: string): OrderItemId {
    return new OrderItemId(value);
  }
  static generate(): OrderItemId {
    return new OrderItemId(Identifier.generateUUID());
  }
}

export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  PAID = 'PAID',
  PROCESSING = 'PROCESSING',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
}

// State machine for order status transitions
export const OrderStatusTransitions: Record<OrderStatus, OrderStatus[]> = {
  [OrderStatus.PENDING]: [OrderStatus.CONFIRMED, OrderStatus.CANCELLED],
  [OrderStatus.CONFIRMED]: [OrderStatus.PAID, OrderStatus.CANCELLED],
  [OrderStatus.PAID]: [OrderStatus.PROCESSING, OrderStatus.REFUNDED],
  [OrderStatus.PROCESSING]: [OrderStatus.SHIPPED, OrderStatus.REFUNDED],
  [OrderStatus.SHIPPED]: [OrderStatus.DELIVERED, OrderStatus.REFUNDED],
  [OrderStatus.DELIVERED]: [OrderStatus.REFUNDED],
  [OrderStatus.CANCELLED]: [],
  [OrderStatus.REFUNDED]: [],
};

interface ShippingAddressProps {
  recipientName: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
}

export class ShippingAddress extends ValueObject<ShippingAddressProps> {
  private constructor(props: ShippingAddressProps) {
    super(props);
  }

  static create(params: ShippingAddressProps): ShippingAddress {
    if (!params.recipientName?.trim())
      throw new Error('Recipient name is required');
    if (!params.street?.trim()) throw new Error('Street is required');
    if (!params.city?.trim()) throw new Error('City is required');
    if (!params.postalCode?.trim()) throw new Error('Postal code is required');
    if (!params.country?.trim()) throw new Error('Country is required');

    return new ShippingAddress(params);
  }

  get recipientName(): string {
    return this.props.recipientName;
  }
  get street(): string {
    return this.props.street;
  }
  get city(): string {
    return this.props.city;
  }
  get state(): string {
    return this.props.state;
  }
  get postalCode(): string {
    return this.props.postalCode;
  }
  get country(): string {
    return this.props.country;
  }
  get phone(): string | undefined {
    return this.props.phone;
  }

  get formattedAddress(): string {
    const parts = [
      this.recipientName,
      this.street,
      `${this.city}, ${this.state} ${this.postalCode}`,
      this.country,
    ];
    return parts.join('\n');
  }
}

interface OrderLineProps {
  variantId: string;
  productId: string;
  productName: string;
  variantName: string;
  sku: string;
  quantity: number;
  unitPrice: Money;
}

export class OrderLine extends ValueObject<OrderLineProps> {
  private constructor(props: OrderLineProps) {
    super(props);
  }

  static create(params: OrderLineProps): OrderLine {
    if (params.quantity < 1) throw new Error('Quantity must be at least 1');
    return new OrderLine(params);
  }

  get variantId(): string {
    return this.props.variantId;
  }
  get productId(): string {
    return this.props.productId;
  }
  get productName(): string {
    return this.props.productName;
  }
  get variantName(): string {
    return this.props.variantName;
  }
  get sku(): string {
    return this.props.sku;
  }
  get quantity(): number {
    return this.props.quantity;
  }
  get unitPrice(): Money {
    return this.props.unitPrice;
  }

  get lineTotal(): Money {
    return this.unitPrice.multiply(this.quantity);
  }
}

interface OrderTotalsProps {
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  currency: string;
}

export class OrderTotals extends ValueObject<OrderTotalsProps> {
  private constructor(props: OrderTotalsProps) {
    super(props);
  }

  static create(params: {
    subtotal: number;
    discount?: number;
    shipping?: number;
    tax?: number;
    currency: string;
  }): OrderTotals {
    const discount = params.discount ?? 0;
    const shipping = params.shipping ?? 0;
    const tax = params.tax ?? 0;
    const total = params.subtotal - discount + shipping + tax;

    return new OrderTotals({
      subtotal: params.subtotal,
      discount,
      shipping,
      tax,
      total,
      currency: params.currency,
    });
  }

  get subtotal(): number {
    return this.props.subtotal;
  }
  get discount(): number {
    return this.props.discount;
  }
  get shipping(): number {
    return this.props.shipping;
  }
  get tax(): number {
    return this.props.tax;
  }
  get total(): number {
    return this.props.total;
  }
  get currency(): string {
    return this.props.currency;
  }
}
