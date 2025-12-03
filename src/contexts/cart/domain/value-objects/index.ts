import { Identifier } from '../../../../shared/domain/identifier';
import { ValueObject } from '../../../../shared/domain/value-object';

export class CartId extends Identifier {
  static create(value: string): CartId {
    return new CartId(value);
  }
  static generate(): CartId {
    return new CartId(Identifier.generateUUID());
  }
}

export class CartItemId extends Identifier {
  static create(value: string): CartItemId {
    return new CartItemId(value);
  }
  static generate(): CartItemId {
    return new CartItemId(Identifier.generateUUID());
  }
}

export enum CartStatus {
  ACTIVE = 'ACTIVE',
  ABANDONED = 'ABANDONED',
  CONVERTED = 'CONVERTED',
  EXPIRED = 'EXPIRED',
}

interface CartTotalsProps {
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  currency: string;
}

export class CartTotals extends ValueObject<CartTotalsProps> {
  private constructor(props: CartTotalsProps) {
    super(props);
  }

  static create(params: {
    subtotal: number;
    discount?: number;
    tax?: number;
    currency: string;
  }): CartTotals {
    const subtotal = params.subtotal;
    const discount = params.discount ?? 0;
    const tax = params.tax ?? 0;
    const total = subtotal - discount + tax;

    return new CartTotals({
      subtotal,
      discount,
      tax,
      total,
      currency: params.currency,
    });
  }

  static zero(currency: string): CartTotals {
    return new CartTotals({
      subtotal: 0,
      discount: 0,
      tax: 0,
      total: 0,
      currency,
    });
  }

  get subtotal(): number {
    return this.props.subtotal;
  }
  get discount(): number {
    return this.props.discount;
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

  withDiscount(discount: number): CartTotals {
    return CartTotals.create({
      subtotal: this.subtotal,
      discount,
      tax: this.tax,
      currency: this.currency,
    });
  }

  withTax(tax: number): CartTotals {
    return CartTotals.create({
      subtotal: this.subtotal,
      discount: this.discount,
      tax,
      currency: this.currency,
    });
  }
}
