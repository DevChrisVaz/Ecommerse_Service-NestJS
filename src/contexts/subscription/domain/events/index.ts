import { BaseDomainEvent } from '../../../../shared/domain/domain-event';
import { BillingInterval } from '../value-objects';

const AGGREGATE_TYPE = 'Subscription';

export class SubscriptionCreatedEvent extends BaseDomainEvent {
  readonly eventType = 'SubscriptionCreated';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly customerId: string,
    public readonly planId: string,
    public readonly billingInterval: BillingInterval,
    public readonly intervalCount: number,
    public readonly amount: number,
    public readonly currency: string,
    public readonly trialDays: number | undefined,
    public readonly startsAt: Date,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      customerId: this.customerId,
      planId: this.planId,
      billingInterval: this.billingInterval,
      intervalCount: this.intervalCount,
      amount: this.amount,
      currency: this.currency,
      trialDays: this.trialDays,
      startsAt: this.startsAt,
    };
  }
}

export class SubscriptionActivatedEvent extends BaseDomainEvent {
  readonly eventType = 'SubscriptionActivated';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly activatedAt: Date,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      activatedAt: this.activatedAt,
    };
  }
}

export class SubscriptionRenewedEvent extends BaseDomainEvent {
  readonly eventType = 'SubscriptionRenewed';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly periodStart: Date,
    public readonly periodEnd: Date,
    public readonly amount: number,
    public readonly currency: string,
    public readonly invoiceId: string,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      periodStart: this.periodStart,
      periodEnd: this.periodEnd,
      amount: this.amount,
      currency: this.currency,
      invoiceId: this.invoiceId,
    };
  }
}

export class SubscriptionPausedEvent extends BaseDomainEvent {
  readonly eventType = 'SubscriptionPaused';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly reason: string,
    public readonly pausedAt: Date,
    public readonly resumeAt: Date | undefined,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      reason: this.reason,
      pausedAt: this.pausedAt,
      resumeAt: this.resumeAt,
    };
  }
}

export class SubscriptionResumedEvent extends BaseDomainEvent {
  readonly eventType = 'SubscriptionResumed';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly resumedAt: Date,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      resumedAt: this.resumedAt,
    };
  }
}

export class SubscriptionCancelledEvent extends BaseDomainEvent {
  readonly eventType = 'SubscriptionCancelled';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly reason: string,
    public readonly cancelledAt: Date,
    public readonly effectiveAt: Date,
    public readonly feedback: string | undefined,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      reason: this.reason,
      cancelledAt: this.cancelledAt,
      effectiveAt: this.effectiveAt,
      feedback: this.feedback,
    };
  }
}

export class SubscriptionExpiredEvent extends BaseDomainEvent {
  readonly eventType = 'SubscriptionExpired';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly expiredAt: Date,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      expiredAt: this.expiredAt,
    };
  }
}

export class SubscriptionPaymentFailedEvent extends BaseDomainEvent {
  readonly eventType = 'SubscriptionPaymentFailed';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly attemptNumber: number,
    public readonly errorCode: string,
    public readonly errorMessage: string,
    public readonly nextRetryAt: Date | undefined,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      attemptNumber: this.attemptNumber,
      errorCode: this.errorCode,
      errorMessage: this.errorMessage,
      nextRetryAt: this.nextRetryAt,
    };
  }
}

export class SubscriptionItemAddedEvent extends BaseDomainEvent {
  readonly eventType = 'SubscriptionItemAdded';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly itemId: string,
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
      productId: this.productId,
      quantity: this.quantity,
      unitPrice: this.unitPrice,
      currency: this.currency,
    };
  }
}

export class SubscriptionItemRemovedEvent extends BaseDomainEvent {
  readonly eventType = 'SubscriptionItemRemoved';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly itemId: string,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      itemId: this.itemId,
    };
  }
}

export class SubscriptionTrialEndingEvent extends BaseDomainEvent {
  readonly eventType = 'SubscriptionTrialEnding';
  readonly aggregateType = AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly trialEndDate: Date,
    public readonly daysRemaining: number,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      trialEndDate: this.trialEndDate,
      daysRemaining: this.daysRemaining,
    };
  }
}
