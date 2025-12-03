import { BaseDomainEvent } from '../../../../shared/domain/domain-event';
import { PaymentMethodType, CardBrand } from '../value-objects';

const PAYMENT_AGGREGATE_TYPE = 'Payment';
const PAYMENT_METHOD_AGGREGATE_TYPE = 'PaymentMethod';

// Payment Events
export class PaymentCreatedEvent extends BaseDomainEvent {
  readonly eventType = 'PaymentCreated';
  readonly aggregateType = PAYMENT_AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly orderId: string,
    public readonly customerId: string,
    public readonly amount: number,
    public readonly currency: string,
    public readonly paymentMethodId: string | undefined,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      orderId: this.orderId,
      customerId: this.customerId,
      amount: this.amount,
      currency: this.currency,
      paymentMethodId: this.paymentMethodId,
    };
  }
}

export class PaymentAuthorizedEvent extends BaseDomainEvent {
  readonly eventType = 'PaymentAuthorized';
  readonly aggregateType = PAYMENT_AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly gatewayTransactionId: string,
    public readonly authorizationCode: string | undefined,
    public readonly authorizedAmount: number,
    public readonly currency: string,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      gatewayTransactionId: this.gatewayTransactionId,
      authorizationCode: this.authorizationCode,
      authorizedAmount: this.authorizedAmount,
      currency: this.currency,
    };
  }
}

export class PaymentCapturedEvent extends BaseDomainEvent {
  readonly eventType = 'PaymentCaptured';
  readonly aggregateType = PAYMENT_AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly capturedAmount: number,
    public readonly currency: string,
    public readonly gatewayTransactionId: string,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      capturedAmount: this.capturedAmount,
      currency: this.currency,
      gatewayTransactionId: this.gatewayTransactionId,
    };
  }
}

export class PaymentFailedEvent extends BaseDomainEvent {
  readonly eventType = 'PaymentFailed';
  readonly aggregateType = PAYMENT_AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly errorCode: string,
    public readonly errorMessage: string,
    public readonly failedAt: Date,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      errorCode: this.errorCode,
      errorMessage: this.errorMessage,
      failedAt: this.failedAt,
    };
  }
}

export class PaymentRefundedEvent extends BaseDomainEvent {
  readonly eventType = 'PaymentRefunded';
  readonly aggregateType = PAYMENT_AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly refundId: string,
    public readonly refundedAmount: number,
    public readonly currency: string,
    public readonly reason: string,
    public readonly isPartial: boolean,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      refundId: this.refundId,
      refundedAmount: this.refundedAmount,
      currency: this.currency,
      reason: this.reason,
      isPartial: this.isPartial,
    };
  }
}

export class PaymentCancelledEvent extends BaseDomainEvent {
  readonly eventType = 'PaymentCancelled';
  readonly aggregateType = PAYMENT_AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly reason: string,
    public readonly cancelledAt: Date,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      reason: this.reason,
      cancelledAt: this.cancelledAt,
    };
  }
}

// Payment Method Events
export class PaymentMethodCreatedEvent extends BaseDomainEvent {
  readonly eventType = 'PaymentMethodCreated';
  readonly aggregateType = PAYMENT_METHOD_AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly customerId: string,
    public readonly type: PaymentMethodType,
    public readonly cardBrand: CardBrand | undefined,
    public readonly last4: string | undefined,
    public readonly isDefault: boolean,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      customerId: this.customerId,
      type: this.type,
      cardBrand: this.cardBrand,
      last4: this.last4,
      isDefault: this.isDefault,
    };
  }
}

export class PaymentMethodRemovedEvent extends BaseDomainEvent {
  readonly eventType = 'PaymentMethodRemoved';
  readonly aggregateType = PAYMENT_METHOD_AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly customerId: string,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      customerId: this.customerId,
    };
  }
}

export class PaymentMethodSetAsDefaultEvent extends BaseDomainEvent {
  readonly eventType = 'PaymentMethodSetAsDefault';
  readonly aggregateType = PAYMENT_METHOD_AGGREGATE_TYPE;

  constructor(
    public readonly aggregateId: string,
    public readonly customerId: string,
  ) {
    super();
  }

  get payload(): Record<string, unknown> {
    return {
      customerId: this.customerId,
    };
  }
}
