import {
  BaseDomainEvent,
  EventMetadata,
} from '../../../../shared/domain/domain-event';
import { ProductStatus } from '../value-objects/product-status';

const AGGREGATE_TYPE = 'Product';

/**
 * Event raised when a new product is created.
 */
export class ProductCreatedEvent extends BaseDomainEvent {
  readonly eventType = 'ProductCreated';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly payload: {
      name: string;
      description: string;
      categoryIds: string[];
      status: ProductStatus;
    },
    metadata?: EventMetadata,
  ) {
    super(metadata);
  }
}

/**
 * Event raised when product details are updated.
 */
export class ProductUpdatedEvent extends BaseDomainEvent {
  readonly eventType = 'ProductUpdated';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly payload: {
      name?: string;
      description?: string;
      categoryIds?: string[];
    },
    metadata?: EventMetadata,
  ) {
    super(metadata);
  }
}

/**
 * Event raised when a product is activated.
 */
export class ProductActivatedEvent extends BaseDomainEvent {
  readonly eventType = 'ProductActivated';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly payload: {
      previousStatus: ProductStatus;
    },
    metadata?: EventMetadata,
  ) {
    super(metadata);
  }
}

/**
 * Event raised when a product is deactivated.
 */
export class ProductDeactivatedEvent extends BaseDomainEvent {
  readonly eventType = 'ProductDeactivated';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly payload: {
      previousStatus: ProductStatus;
    },
    metadata?: EventMetadata,
  ) {
    super(metadata);
  }
}

/**
 * Event raised when a product is discontinued.
 */
export class ProductDiscontinuedEvent extends BaseDomainEvent {
  readonly eventType = 'ProductDiscontinued';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly payload: {
      previousStatus: ProductStatus;
      reason?: string;
    },
    metadata?: EventMetadata,
  ) {
    super(metadata);
  }
}

/**
 * Event raised when a variant is added to a product.
 */
export class VariantAddedEvent extends BaseDomainEvent {
  readonly eventType = 'VariantAdded';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly payload: {
      variantId: string;
      sku: string;
      attributes: Record<string, string>;
      basePrice: { amount: number; currency: string };
    },
    metadata?: EventMetadata,
  ) {
    super(metadata);
  }
}

/**
 * Event raised when a variant is updated.
 */
export class VariantUpdatedEvent extends BaseDomainEvent {
  readonly eventType = 'VariantUpdated';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly payload: {
      variantId: string;
      changes: {
        sku?: string;
        basePrice?: { amount: number; currency: string };
        isActive?: boolean;
      };
    },
    metadata?: EventMetadata,
  ) {
    super(metadata);
  }
}

/**
 * Event raised when a variant is removed from a product.
 */
export class VariantRemovedEvent extends BaseDomainEvent {
  readonly eventType = 'VariantRemoved';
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
