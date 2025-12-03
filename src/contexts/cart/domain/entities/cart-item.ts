import { Entity } from '../../../../shared/domain/entity';
import { Money } from '../../../../shared/domain/money';
import { CartItemId } from '../value-objects';

interface CartItemProps {
  variantId: string;
  productId: string;
  productName: string;
  variantName: string;
  sku: string;
  quantity: number;
  unitPrice: Money;
  addedAt: Date;
}

export class CartItem extends Entity<CartItemId> {
  private _variantId: string;
  private _productId: string;
  private _productName: string;
  private _variantName: string;
  private _sku: string;
  private _quantity: number;
  private _unitPrice: Money;
  private _addedAt: Date;

  private constructor(id: CartItemId, props: CartItemProps) {
    super(id);
    this._variantId = props.variantId;
    this._productId = props.productId;
    this._productName = props.productName;
    this._variantName = props.variantName;
    this._sku = props.sku;
    this._quantity = props.quantity;
    this._unitPrice = props.unitPrice;
    this._addedAt = props.addedAt;
  }

  static create(params: {
    id?: CartItemId;
    variantId: string;
    productId: string;
    productName: string;
    variantName: string;
    sku: string;
    quantity: number;
    unitPrice: Money;
  }): CartItem {
    if (params.quantity < 1) {
      throw new Error('Quantity must be at least 1');
    }

    return new CartItem(params.id ?? CartItemId.generate(), {
      variantId: params.variantId,
      productId: params.productId,
      productName: params.productName,
      variantName: params.variantName,
      sku: params.sku,
      quantity: params.quantity,
      unitPrice: params.unitPrice,
      addedAt: new Date(),
    });
  }

  static reconstitute(id: CartItemId, props: CartItemProps): CartItem {
    return new CartItem(id, props);
  }

  get variantId(): string {
    return this._variantId;
  }
  get productId(): string {
    return this._productId;
  }
  get productName(): string {
    return this._productName;
  }
  get variantName(): string {
    return this._variantName;
  }
  get sku(): string {
    return this._sku;
  }
  get quantity(): number {
    return this._quantity;
  }
  get unitPrice(): Money {
    return this._unitPrice;
  }
  get addedAt(): Date {
    return this._addedAt;
  }

  get lineTotal(): Money {
    return this._unitPrice.multiply(this._quantity);
  }

  updateQuantity(quantity: number): void {
    if (quantity < 1) {
      throw new Error('Quantity must be at least 1');
    }
    this._quantity = quantity;
  }

  increaseQuantity(amount: number): void {
    if (amount < 1) {
      throw new Error('Amount must be at least 1');
    }
    this._quantity += amount;
  }

  updatePrice(unitPrice: Money): void {
    this._unitPrice = unitPrice;
  }
}
