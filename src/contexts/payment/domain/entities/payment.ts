import { AggregateRoot } from '../../../../shared/domain/aggregate-root';
import {
  PaymentId,
  PaymentStatus,
  PaymentAmount,
  GatewayTransactionId,
  RefundDetails,
} from '../value-objects';
import {
  PaymentCreatedEvent,
  PaymentAuthorizedEvent,
  PaymentCapturedEvent,
  PaymentFailedEvent,
  PaymentRefundedEvent,
  PaymentCancelledEvent,
} from '../events';

export interface CreatePaymentParams {
  orderId: string;
  customerId: string;
  amount: number;
  currency: string;
  paymentMethodId?: string;
  metadata?: Record<string, unknown>;
}

export class Payment extends AggregateRoot<PaymentId> {
  private _orderId: string;
  private _customerId: string;
  private _amount: PaymentAmount;
  private _status: PaymentStatus;
  private _paymentMethodId?: string;
  private _gatewayTransactionId?: GatewayTransactionId;
  private _authorizationCode?: string;
  private _capturedAmount: number;
  private _refunds: RefundDetails[];
  private _errorCode?: string;
  private _errorMessage?: string;
  private _metadata: Record<string, unknown>;
  private _createdAt: Date;
  private _updatedAt: Date;

  private constructor(id: PaymentId) {
    super(id);
    this._status = PaymentStatus.PENDING;
    this._capturedAmount = 0;
    this._refunds = [];
    this._metadata = {};
    this._createdAt = new Date();
    this._updatedAt = new Date();
  }

  // Getters
  get orderId(): string {
    return this._orderId;
  }

  get customerId(): string {
    return this._customerId;
  }

  get amount(): PaymentAmount {
    return this._amount;
  }

  get status(): PaymentStatus {
    return this._status;
  }

  get paymentMethodId(): string | undefined {
    return this._paymentMethodId;
  }

  get gatewayTransactionId(): GatewayTransactionId | undefined {
    return this._gatewayTransactionId;
  }

  get authorizationCode(): string | undefined {
    return this._authorizationCode;
  }

  get capturedAmount(): number {
    return this._capturedAmount;
  }

  get refunds(): RefundDetails[] {
    return [...this._refunds];
  }

  get totalRefundedAmount(): number {
    return this._refunds.reduce((sum, r) => sum + r.amount, 0);
  }

  get errorCode(): string | undefined {
    return this._errorCode;
  }

  get errorMessage(): string | undefined {
    return this._errorMessage;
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

  // State machine: Valid transitions
  private static readonly VALID_TRANSITIONS: Record<
    PaymentStatus,
    PaymentStatus[]
  > = {
    [PaymentStatus.PENDING]: [
      PaymentStatus.AUTHORIZED,
      PaymentStatus.FAILED,
      PaymentStatus.CANCELLED,
    ],
    [PaymentStatus.AUTHORIZED]: [
      PaymentStatus.CAPTURED,
      PaymentStatus.PARTIALLY_CAPTURED,
      PaymentStatus.CANCELLED,
      PaymentStatus.FAILED,
    ],
    [PaymentStatus.CAPTURED]: [
      PaymentStatus.REFUNDED,
      PaymentStatus.PARTIALLY_REFUNDED,
    ],
    [PaymentStatus.PARTIALLY_CAPTURED]: [
      PaymentStatus.CAPTURED,
      PaymentStatus.REFUNDED,
      PaymentStatus.PARTIALLY_REFUNDED,
    ],
    [PaymentStatus.FAILED]: [],
    [PaymentStatus.CANCELLED]: [],
    [PaymentStatus.REFUNDED]: [],
    [PaymentStatus.PARTIALLY_REFUNDED]: [PaymentStatus.REFUNDED],
  };

  private canTransitionTo(newStatus: PaymentStatus): boolean {
    const allowedTransitions = Payment.VALID_TRANSITIONS[this._status];
    return allowedTransitions.includes(newStatus);
  }

  // Factory method
  static create(params: CreatePaymentParams): Payment {
    const id = PaymentId.create();
    const payment = new Payment(id);

    payment._orderId = params.orderId;
    payment._customerId = params.customerId;
    payment._amount = PaymentAmount.create(params.amount, params.currency);
    payment._paymentMethodId = params.paymentMethodId;
    payment._metadata = params.metadata || {};

    payment.addDomainEvent(
      new PaymentCreatedEvent(
        id.value,
        params.orderId,
        params.customerId,
        params.amount,
        params.currency,
        params.paymentMethodId,
      ),
    );

    return payment;
  }

  // Commands
  authorize(
    gatewayId: string,
    transactionId: string,
    authorizationCode?: string,
    metadata?: Record<string, unknown>,
  ): void {
    if (!this.canTransitionTo(PaymentStatus.AUTHORIZED)) {
      throw new Error(`Cannot authorize payment in ${this._status} status`);
    }

    this._gatewayTransactionId = GatewayTransactionId.create(
      gatewayId,
      transactionId,
      metadata,
    );
    this._authorizationCode = authorizationCode;
    this._status = PaymentStatus.AUTHORIZED;
    this._updatedAt = new Date();

    this.addDomainEvent(
      new PaymentAuthorizedEvent(
        this.id.value,
        transactionId,
        authorizationCode,
        this._amount.amount,
        this._amount.currency,
      ),
    );
  }

  capture(amount?: number, gatewayTransactionId?: string): void {
    if (
      this._status !== PaymentStatus.AUTHORIZED &&
      this._status !== PaymentStatus.PARTIALLY_CAPTURED
    ) {
      throw new Error(`Cannot capture payment in ${this._status} status`);
    }

    const captureAmount = amount || this._amount.amount;
    const remainingToCapture = this._amount.amount - this._capturedAmount;

    if (captureAmount > remainingToCapture) {
      throw new Error(
        `Cannot capture ${captureAmount}. Only ${remainingToCapture} remaining`,
      );
    }

    this._capturedAmount += captureAmount;
    this._updatedAt = new Date();

    if (this._capturedAmount >= this._amount.amount) {
      this._status = PaymentStatus.CAPTURED;
    } else {
      this._status = PaymentStatus.PARTIALLY_CAPTURED;
    }

    this.addDomainEvent(
      new PaymentCapturedEvent(
        this.id.value,
        captureAmount,
        this._amount.currency,
        gatewayTransactionId || this._gatewayTransactionId?.transactionId || '',
      ),
    );
  }

  fail(errorCode: string, errorMessage: string): void {
    if (!this.canTransitionTo(PaymentStatus.FAILED)) {
      throw new Error(`Cannot fail payment in ${this._status} status`);
    }

    this._status = PaymentStatus.FAILED;
    this._errorCode = errorCode;
    this._errorMessage = errorMessage;
    this._updatedAt = new Date();

    this.addDomainEvent(
      new PaymentFailedEvent(
        this.id.value,
        errorCode,
        errorMessage,
        this._updatedAt,
      ),
    );
  }

  cancel(reason: string): void {
    if (!this.canTransitionTo(PaymentStatus.CANCELLED)) {
      throw new Error(`Cannot cancel payment in ${this._status} status`);
    }

    this._status = PaymentStatus.CANCELLED;
    this._updatedAt = new Date();

    this.addDomainEvent(
      new PaymentCancelledEvent(this.id.value, reason, this._updatedAt),
    );
  }

  refund(
    refundId: string,
    amount: number,
    reason: string,
    gatewayRefundId?: string,
  ): void {
    if (
      this._status !== PaymentStatus.CAPTURED &&
      this._status !== PaymentStatus.PARTIALLY_CAPTURED &&
      this._status !== PaymentStatus.PARTIALLY_REFUNDED
    ) {
      throw new Error(`Cannot refund payment in ${this._status} status`);
    }

    const maxRefundable = this._capturedAmount - this.totalRefundedAmount;
    if (amount > maxRefundable) {
      throw new Error(
        `Cannot refund ${amount}. Maximum refundable is ${maxRefundable}`,
      );
    }

    const refundDetails = RefundDetails.create(
      refundId,
      amount,
      this._amount.currency,
      reason,
      new Date(),
      gatewayRefundId,
    );

    this._refunds.push(refundDetails);
    this._updatedAt = new Date();

    const totalRefunded = this.totalRefundedAmount;
    const isFullRefund = totalRefunded >= this._capturedAmount;

    if (isFullRefund) {
      this._status = PaymentStatus.REFUNDED;
    } else {
      this._status = PaymentStatus.PARTIALLY_REFUNDED;
    }

    this.addDomainEvent(
      new PaymentRefundedEvent(
        this.id.value,
        refundId,
        amount,
        this._amount.currency,
        reason,
        !isFullRefund,
      ),
    );
  }

  // Reconstitution
  static reconstitute(
    id: string,
    orderId: string,
    customerId: string,
    amount: number,
    currency: string,
    status: PaymentStatus,
    paymentMethodId: string | undefined,
    gatewayId: string | undefined,
    gatewayTransactionId: string | undefined,
    authorizationCode: string | undefined,
    capturedAmount: number,
    refunds: Array<{
      refundId: string;
      amount: number;
      currency: string;
      reason: string;
      refundedAt: Date;
      gatewayRefundId?: string;
    }>,
    errorCode: string | undefined,
    errorMessage: string | undefined,
    metadata: Record<string, unknown>,
    createdAt: Date,
    updatedAt: Date,
  ): Payment {
    const payment = new Payment(PaymentId.fromString(id));
    payment._orderId = orderId;
    payment._customerId = customerId;
    payment._amount = PaymentAmount.create(amount, currency);
    payment._status = status;
    payment._paymentMethodId = paymentMethodId;
    if (gatewayId && gatewayTransactionId) {
      payment._gatewayTransactionId = GatewayTransactionId.create(
        gatewayId,
        gatewayTransactionId,
      );
    }
    payment._authorizationCode = authorizationCode;
    payment._capturedAmount = capturedAmount;
    payment._refunds = refunds.map((r) =>
      RefundDetails.create(
        r.refundId,
        r.amount,
        r.currency,
        r.reason,
        r.refundedAt,
        r.gatewayRefundId,
      ),
    );
    payment._errorCode = errorCode;
    payment._errorMessage = errorMessage;
    payment._metadata = metadata;
    payment._createdAt = createdAt;
    payment._updatedAt = updatedAt;
    return payment;
  }
}
