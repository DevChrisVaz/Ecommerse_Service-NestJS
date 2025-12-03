import { BaseDomainEvent } from '../../../../shared/domain/domain-event';
import { DiscountType, RuleType } from '../value-objects';

const AGGREGATE_TYPE = 'Promotion';

export class PromotionCreatedEvent extends BaseDomainEvent {
  readonly eventType = 'PromotionCreated';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly code: string,
    public readonly name: string,
    public readonly discountType: DiscountType,
    public readonly discountAmount: number,
    public readonly discountCurrency: string | undefined,
    public readonly startDate: Date,
    public readonly endDate: Date,
    public readonly totalLimit: number | null,
    public readonly perCustomerLimit: number | null,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      code: this.code,
      name: this.name,
      discountType: this.discountType,
      discountAmount: this.discountAmount,
      discountCurrency: this.discountCurrency,
      startDate: this.startDate,
      endDate: this.endDate,
      totalLimit: this.totalLimit,
      perCustomerLimit: this.perCustomerLimit,
    };
  }
}

export class PromotionActivatedEvent extends BaseDomainEvent {
  readonly eventType = 'PromotionActivated';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(public readonly aggregateId: string) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {};
  }
}

export class PromotionPausedEvent extends BaseDomainEvent {
  readonly eventType = 'PromotionPaused';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly reason?: string,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return { reason: this.reason };
  }
}

export class PromotionExpiredEvent extends BaseDomainEvent {
  readonly eventType = 'PromotionExpired';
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
    public readonly orderId: string,
    public readonly customerId: string,
    public readonly discountAmount: number,
    public readonly currency: string,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      orderId: this.orderId,
      customerId: this.customerId,
      discountAmount: this.discountAmount,
      currency: this.currency,
    };
  }
}

export class PromotionLimitReachedEvent extends BaseDomainEvent {
  readonly eventType = 'PromotionLimitReached';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly limitType: 'total' | 'per_customer',
    public readonly customerId?: string,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      limitType: this.limitType,
      customerId: this.customerId,
    };
  }
}

export class PromotionRuleAddedEvent extends BaseDomainEvent {
  readonly eventType = 'PromotionRuleAdded';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly ruleType: RuleType,
    public readonly ruleValue: unknown,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      ruleType: this.ruleType,
      ruleValue: this.ruleValue,
    };
  }
}

export class PromotionUpdatedEvent extends BaseDomainEvent {
  readonly eventType = 'PromotionUpdated';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly changes: Record<string, unknown>,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return { changes: this.changes };
  }
}
