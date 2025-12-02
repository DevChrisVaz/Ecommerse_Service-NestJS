import { BaseDomainEvent } from '../../../../shared/domain/domain-event';

const AGGREGATE_TYPE = 'Order';

// Order Events for Event Sourcing
export class OrderPlacedEvent extends BaseDomainEvent {
  readonly eventType = 'OrderPlaced';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly customerId: string,
    public readonly cartId: string,
    public readonly items: Array<{
      id: string;
      variantId: string;
      productId: string;
      productName: string;
      variantName: string;
      sku: string;
      quantity: number;
      unitPrice: number;
      currency: string;
    }>,
    public readonly shippingAddress: {
      recipientName: string;
      street: string;
      city: string;
      state: string;
      postalCode: string;
      country: string;
      phone?: string;
    },
    public readonly totals: {
      subtotal: number;
      discount: number;
      shipping: number;
      tax: number;
      total: number;
      currency: string;
    },
    public readonly promotionIds: string[],
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      customerId: this.customerId,
      cartId: this.cartId,
      items: this.items,
      shippingAddress: this.shippingAddress,
      totals: this.totals,
      promotionIds: this.promotionIds,
    };
  }
}

export class OrderConfirmedEvent extends BaseDomainEvent {
  readonly eventType = 'OrderConfirmed';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly confirmedAt: Date,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return { confirmedAt: this.confirmedAt.toISOString() };
  }
}

export class OrderPaymentReceivedEvent extends BaseDomainEvent {
  readonly eventType = 'OrderPaymentReceived';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly paymentId: string,
    public readonly amount: number,
    public readonly currency: string,
    public readonly paymentMethod: string,
    public readonly paidAt: Date,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      paymentId: this.paymentId,
      amount: this.amount,
      currency: this.currency,
      paymentMethod: this.paymentMethod,
      paidAt: this.paidAt.toISOString(),
    };
  }
}

export class OrderProcessingStartedEvent extends BaseDomainEvent {
  readonly eventType = 'OrderProcessingStarted';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly startedAt: Date,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return { startedAt: this.startedAt.toISOString() };
  }
}

export class OrderShippedEvent extends BaseDomainEvent {
  readonly eventType = 'OrderShipped';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly trackingNumber: string,
    public readonly carrier: string,
    public readonly shippedAt: Date,
    public readonly estimatedDeliveryDate?: Date,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      trackingNumber: this.trackingNumber,
      carrier: this.carrier,
      shippedAt: this.shippedAt.toISOString(),
      estimatedDeliveryDate: this.estimatedDeliveryDate?.toISOString(),
    };
  }
}

export class OrderDeliveredEvent extends BaseDomainEvent {
  readonly eventType = 'OrderDelivered';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly deliveredAt: Date,
    public readonly signedBy?: string,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      deliveredAt: this.deliveredAt.toISOString(),
      signedBy: this.signedBy,
    };
  }
}

export class OrderCancelledEvent extends BaseDomainEvent {
  readonly eventType = 'OrderCancelled';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly reason: string,
    public readonly cancelledAt: Date,
    public readonly cancelledBy: string,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      reason: this.reason,
      cancelledAt: this.cancelledAt.toISOString(),
      cancelledBy: this.cancelledBy,
    };
  }
}

export class OrderRefundedEvent extends BaseDomainEvent {
  readonly eventType = 'OrderRefunded';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly refundId: string,
    public readonly amount: number,
    public readonly currency: string,
    public readonly reason: string,
    public readonly refundedAt: Date,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      refundId: this.refundId,
      amount: this.amount,
      currency: this.currency,
      reason: this.reason,
      refundedAt: this.refundedAt.toISOString(),
    };
  }
}

export class OrderNoteAddedEvent extends BaseDomainEvent {
  readonly eventType = 'OrderNoteAdded';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly noteId: string,
    public readonly content: string,
    public readonly isInternal: boolean,
    public readonly addedBy: string,
    public readonly addedAt: Date,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      noteId: this.noteId,
      content: this.content,
      isInternal: this.isInternal,
      addedBy: this.addedBy,
      addedAt: this.addedAt.toISOString(),
    };
  }
}
