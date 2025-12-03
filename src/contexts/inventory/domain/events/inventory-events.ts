import {
  BaseDomainEvent,
  EventMetadata,
} from '../../../../shared/domain/domain-event';

const AGGREGATE_TYPE = 'StockItem';

export class StockItemCreatedEvent extends BaseDomainEvent {
  readonly eventType = 'StockItemCreated';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly payload: {
      variantId: string;
      sku: string;
      quantity: number;
      lowStockThreshold: number;
    },
    metadata?: EventMetadata,
  ) {
    super(metadata);
  }
}

export class StockAddedEvent extends BaseDomainEvent {
  readonly eventType = 'StockAdded';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly payload: {
      quantity: number;
      previousQuantity: number;
      newQuantity: number;
      reason?: string;
    },
    metadata?: EventMetadata,
  ) {
    super(metadata);
  }
}

export class StockRemovedEvent extends BaseDomainEvent {
  readonly eventType = 'StockRemoved';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly payload: {
      quantity: number;
      previousQuantity: number;
      newQuantity: number;
      reason?: string;
    },
    metadata?: EventMetadata,
  ) {
    super(metadata);
  }
}

export class StockReservedEvent extends BaseDomainEvent {
  readonly eventType = 'StockReserved';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly payload: {
      reservationId: string;
      quantity: number;
      orderId?: string;
      cartId?: string;
      expiresAt: string;
    },
    metadata?: EventMetadata,
  ) {
    super(metadata);
  }
}

export class ReservationReleasedEvent extends BaseDomainEvent {
  readonly eventType = 'ReservationReleased';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly payload: {
      reservationId: string;
      quantity: number;
      reason: string;
    },
    metadata?: EventMetadata,
  ) {
    super(metadata);
  }
}

export class ReservationConfirmedEvent extends BaseDomainEvent {
  readonly eventType = 'ReservationConfirmed';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly payload: {
      reservationId: string;
      quantity: number;
      orderId: string;
    },
    metadata?: EventMetadata,
  ) {
    super(metadata);
  }
}

export class LowStockAlertEvent extends BaseDomainEvent {
  readonly eventType = 'LowStockAlert';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly payload: {
      variantId: string;
      sku: string;
      currentQuantity: number;
      threshold: number;
    },
    metadata?: EventMetadata,
  ) {
    super(metadata);
  }
}

export class OutOfStockEvent extends BaseDomainEvent {
  readonly eventType = 'OutOfStock';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly payload: {
      variantId: string;
      sku: string;
    },
    metadata?: EventMetadata,
  ) {
    super(metadata);
  }
}
