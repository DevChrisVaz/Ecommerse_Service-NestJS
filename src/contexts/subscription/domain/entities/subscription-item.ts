import { Entity } from '../../../../shared/domain/entity';
import { SubscriptionItemId } from '../value-objects';

export interface CreateSubscriptionItemParams {
  productId: string;
  variantId?: string;
  name: string;
  quantity: number;
  unitPrice: number;
  currency: string;
  metadata?: Record<string, unknown>;
}

export class SubscriptionItem extends Entity<SubscriptionItemId> {
  private _productId: string;
  private _variantId?: string;
  private _name: string;
  private _quantity: number;
  private _unitPrice: number;
  private _currency: string;
  private _metadata: Record<string, unknown>;
  private _createdAt: Date;
  private _updatedAt: Date;

  private constructor(id: SubscriptionItemId) {
    super(id);
    this._metadata = {};
    this._createdAt = new Date();
    this._updatedAt = new Date();
  }

  // Getters
  get productId(): string {
    return this._productId;
  }

  get variantId(): string | undefined {
    return this._variantId;
  }

  get name(): string {
    return this._name;
  }

  get quantity(): number {
    return this._quantity;
  }

  get unitPrice(): number {
    return this._unitPrice;
  }

  get currency(): string {
    return this._currency;
  }

  get totalPrice(): number {
    return this._quantity * this._unitPrice;
  }

  get metadata(): Record<string, unknown> {
    return { ...this._metadata };
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  // Factory
  static create(params: CreateSubscriptionItemParams): SubscriptionItem {
    const item = new SubscriptionItem(SubscriptionItemId.create());

    if (params.quantity < 1) {
      throw new Error('Quantity must be at least 1');
    }
    if (params.unitPrice < 0) {
      throw new Error('Unit price cannot be negative');
    }

    item._productId = params.productId;
    item._variantId = params.variantId;
    item._name = params.name;
    item._quantity = params.quantity;
    item._unitPrice = params.unitPrice;
    item._currency = params.currency;
    item._metadata = params.metadata || {};

    return item;
  }

  // Commands
  updateQuantity(quantity: number): void {
    if (quantity < 1) {
      throw new Error('Quantity must be at least 1');
    }
    this._quantity = quantity;
    this._updatedAt = new Date();
  }

  updatePrice(unitPrice: number): void {
    if (unitPrice < 0) {
      throw new Error('Unit price cannot be negative');
    }
    this._unitPrice = unitPrice;
    this._updatedAt = new Date();
  }

  // Reconstitution
  static reconstitute(
    id: string,
    productId: string,
    variantId: string | undefined,
    name: string,
    quantity: number,
    unitPrice: number,
    currency: string,
    metadata: Record<string, unknown>,
    createdAt: Date,
    updatedAt: Date,
  ): SubscriptionItem {
    const item = new SubscriptionItem(SubscriptionItemId.fromString(id));
    item._productId = productId;
    item._variantId = variantId;
    item._name = name;
    item._quantity = quantity;
    item._unitPrice = unitPrice;
    item._currency = currency;
    item._metadata = metadata;
    item._createdAt = createdAt;
    item._updatedAt = updatedAt;
    return item;
  }
}
