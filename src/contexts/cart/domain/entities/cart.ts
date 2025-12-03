import { AggregateRoot } from '../../../../shared/domain/aggregate-root';
import { CartId, CartStatus, CartTotals } from '../value-objects';
import { CartItem } from './cart-item';
import {
  CartCreatedEvent,
  ItemAddedToCartEvent,
  ItemRemovedFromCartEvent,
  ItemQuantityUpdatedEvent,
  CartClearedEvent,
  PromotionAppliedEvent,
  CartAbandonedEvent,
  CartConvertedEvent,
} from '../events';

interface CartProps {
  customerId: string | null;
  sessionId: string;
  status: CartStatus;
  currency: string;
  items: Map<string, CartItem>;
  appliedPromotionIds: string[];
  totals: CartTotals;
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export class Cart extends AggregateRoot<CartId> {
  private _customerId: string | null;
  private _sessionId: string;
  private _status: CartStatus;
  private _currency: string;
  private _items: Map<string, CartItem>;
  private _appliedPromotionIds: string[];
  private _totals: CartTotals;
  private _expiresAt: Date;
  private _createdAt: Date;
  private _updatedAt: Date;

  private constructor(id: CartId, props: CartProps) {
    super(id);
    this._customerId = props.customerId;
    this._sessionId = props.sessionId;
    this._status = props.status;
    this._currency = props.currency;
    this._items = props.items;
    this._appliedPromotionIds = props.appliedPromotionIds;
    this._totals = props.totals;
    this._expiresAt = props.expiresAt;
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
  }

  static create(params: {
    id?: CartId;
    customerId?: string;
    sessionId: string;
    currency?: string;
    expiresInHours?: number;
  }): Cart {
    const now = new Date();
    const expiresAt = new Date(
      now.getTime() + (params.expiresInHours ?? 24) * 60 * 60 * 1000,
    );
    const currency = params.currency ?? 'USD';
    const id = params.id ?? CartId.generate();

    const cart = new Cart(id, {
      customerId: params.customerId ?? null,
      sessionId: params.sessionId,
      status: CartStatus.ACTIVE,
      currency,
      items: new Map(),
      appliedPromotionIds: [],
      totals: CartTotals.zero(currency),
      expiresAt,
      createdAt: now,
      updatedAt: now,
    });

    cart.addDomainEvent(
      new CartCreatedEvent(
        id.value,
        cart._customerId,
        cart._sessionId,
        cart._currency,
      ),
    );

    return cart;
  }

  static reconstitute(id: CartId, props: CartProps): Cart {
    return new Cart(id, props);
  }

  get customerId(): string | null {
    return this._customerId;
  }
  get sessionId(): string {
    return this._sessionId;
  }
  get status(): CartStatus {
    return this._status;
  }
  get currency(): string {
    return this._currency;
  }
  get items(): CartItem[] {
    return [...this._items.values()];
  }
  get itemCount(): number {
    return this._items.size;
  }
  get totalQuantity(): number {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }
  get appliedPromotionIds(): string[] {
    return [...this._appliedPromotionIds];
  }
  get totals(): CartTotals {
    return this._totals;
  }
  get expiresAt(): Date {
    return this._expiresAt;
  }
  get createdAt(): Date {
    return this._createdAt;
  }
  get updatedAt(): Date {
    return this._updatedAt;
  }

  get isActive(): boolean {
    return this._status === CartStatus.ACTIVE;
  }
  get isEmpty(): boolean {
    return this._items.size === 0;
  }

  addItem(item: CartItem): void {
    this.ensureActive();

    const existingItem = this._items.get(item.variantId);
    if (existingItem) {
      existingItem.increaseQuantity(item.quantity);
      this.addDomainEvent(
        new ItemQuantityUpdatedEvent(
          this.id.value,
          existingItem.id.value,
          item.variantId,
          existingItem.quantity,
        ),
      );
    } else {
      this._items.set(item.variantId, item);
      this.addDomainEvent(
        new ItemAddedToCartEvent(
          this.id.value,
          item.id.value,
          item.variantId,
          item.productId,
          item.quantity,
          item.unitPrice.amount,
          item.unitPrice.currency,
        ),
      );
    }

    this.recalculateTotals();
    this._updatedAt = new Date();
  }

  removeItem(variantId: string): void {
    this.ensureActive();

    const item = this._items.get(variantId);
    if (!item) {
      throw new Error(`Item with variant ${variantId} not found in cart`);
    }

    this._items.delete(variantId);
    this.addDomainEvent(
      new ItemRemovedFromCartEvent(this.id.value, item.id.value, variantId),
    );

    this.recalculateTotals();
    this._updatedAt = new Date();
  }

  updateItemQuantity(variantId: string, quantity: number): void {
    this.ensureActive();

    const item = this._items.get(variantId);
    if (!item) {
      throw new Error(`Item with variant ${variantId} not found in cart`);
    }

    if (quantity < 1) {
      this.removeItem(variantId);
      return;
    }

    item.updateQuantity(quantity);
    this.addDomainEvent(
      new ItemQuantityUpdatedEvent(
        this.id.value,
        item.id.value,
        variantId,
        quantity,
      ),
    );

    this.recalculateTotals();
    this._updatedAt = new Date();
  }

  clear(): void {
    this.ensureActive();

    this._items.clear();
    this._appliedPromotionIds = [];
    this._totals = CartTotals.zero(this._currency);
    this._updatedAt = new Date();

    this.addDomainEvent(new CartClearedEvent(this.id.value));
  }

  applyPromotion(promotionId: string, discountAmount: number): void {
    this.ensureActive();

    if (this._appliedPromotionIds.includes(promotionId)) {
      throw new Error('Promotion already applied');
    }

    this._appliedPromotionIds.push(promotionId);
    this._totals = this._totals.withDiscount(
      this._totals.discount + discountAmount,
    );
    this._updatedAt = new Date();

    this.addDomainEvent(
      new PromotionAppliedEvent(this.id.value, promotionId, discountAmount),
    );
  }

  removePromotion(promotionId: string, discountAmount: number): void {
    this.ensureActive();

    const index = this._appliedPromotionIds.indexOf(promotionId);
    if (index === -1) {
      throw new Error('Promotion not applied');
    }

    this._appliedPromotionIds.splice(index, 1);
    this._totals = this._totals.withDiscount(
      Math.max(0, this._totals.discount - discountAmount),
    );
    this._updatedAt = new Date();
  }

  markAsAbandoned(): void {
    if (this._status !== CartStatus.ACTIVE) {
      throw new Error('Can only abandon an active cart');
    }

    this._status = CartStatus.ABANDONED;
    this._updatedAt = new Date();

    this.addDomainEvent(
      new CartAbandonedEvent(this.id.value, this._customerId),
    );
  }

  markAsConverted(orderId: string): void {
    if (this._status !== CartStatus.ACTIVE) {
      throw new Error('Can only convert an active cart');
    }

    this._status = CartStatus.CONVERTED;
    this._updatedAt = new Date();

    this.addDomainEvent(new CartConvertedEvent(this.id.value, orderId));
  }

  extendExpiration(hours: number): void {
    this.ensureActive();
    this._expiresAt = new Date(
      this._expiresAt.getTime() + hours * 60 * 60 * 1000,
    );
    this._updatedAt = new Date();
  }

  assignCustomer(customerId: string): void {
    this._customerId = customerId;
    this._updatedAt = new Date();
  }

  private ensureActive(): void {
    if (this._status !== CartStatus.ACTIVE) {
      throw new Error('Cart is not active');
    }

    if (new Date() > this._expiresAt) {
      this._status = CartStatus.EXPIRED;
      throw new Error('Cart has expired');
    }
  }

  private recalculateTotals(): void {
    const subtotal = this.items.reduce(
      (sum, item) => sum + item.lineTotal.amount,
      0,
    );
    this._totals = CartTotals.create({
      subtotal,
      discount: this._totals.discount,
      tax: this._totals.tax,
      currency: this._currency,
    });
  }
}
