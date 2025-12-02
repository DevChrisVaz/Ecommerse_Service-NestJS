import { BaseDomainEvent } from '../../../../shared/domain/domain-event';

const AGGREGATE_TYPE = 'Cart';

export class CartCreatedEvent extends BaseDomainEvent {
  readonly eventType = 'CartCreated';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly customerId: string | null,
    public readonly sessionId: string,
    public readonly currency: string,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      customerId: this.customerId,
      sessionId: this.sessionId,
      currency: this.currency,
    };
  }
}

export class ItemAddedToCartEvent extends BaseDomainEvent {
  readonly eventType = 'ItemAddedToCart';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly itemId: string,
    public readonly variantId: string,
    public readonly productId: string,
    public readonly quantity: number,
    public readonly unitPrice: number,
    public readonly currency: string,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      itemId: this.itemId,
      variantId: this.variantId,
      productId: this.productId,
      quantity: this.quantity,
      unitPrice: this.unitPrice,
      currency: this.currency,
    };
  }
}

export class ItemRemovedFromCartEvent extends BaseDomainEvent {
  readonly eventType = 'ItemRemovedFromCart';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly itemId: string,
    public readonly variantId: string,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      itemId: this.itemId,
      variantId: this.variantId,
    };
  }
}

export class ItemQuantityUpdatedEvent extends BaseDomainEvent {
  readonly eventType = 'ItemQuantityUpdated';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly itemId: string,
    public readonly variantId: string,
    public readonly newQuantity: number,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      itemId: this.itemId,
      variantId: this.variantId,
      newQuantity: this.newQuantity,
    };
  }
}

export class CartClearedEvent extends BaseDomainEvent {
  readonly eventType = 'CartCleared';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(public readonly aggregateId: string) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {};
  }
}

export class PromotionAppliedEvent extends BaseDomainEvent {
  readonly eventType = 'PromotionApplied';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly promotionId: string,
    public readonly discountAmount: number,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      promotionId: this.promotionId,
      discountAmount: this.discountAmount,
    };
  }
}

export class CartAbandonedEvent extends BaseDomainEvent {
  readonly eventType = 'CartAbandoned';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly customerId: string | null,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      customerId: this.customerId,
    };
  }
}

export class CartConvertedEvent extends BaseDomainEvent {
  readonly eventType = 'CartConverted';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly orderId: string,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      orderId: this.orderId,
    };
  }
}
