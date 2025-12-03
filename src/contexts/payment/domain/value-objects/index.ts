import { ValueObject } from '../../../../shared/domain/value-object';
import { Identifier } from '../../../../shared/domain/identifier';

export class PaymentId extends Identifier {
  private constructor(value: string) {
    super(value);
  }

  static create(value?: string): PaymentId {
    return new PaymentId(value ?? Identifier.generateUUID());
  }

  static fromString(id: string): PaymentId {
    return new PaymentId(id);
  }
}

export class PaymentMethodId extends Identifier {
  private constructor(value: string) {
    super(value);
  }

  static create(value?: string): PaymentMethodId {
    return new PaymentMethodId(value ?? Identifier.generateUUID());
  }

  static fromString(id: string): PaymentMethodId {
    return new PaymentMethodId(id);
  }
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  AUTHORIZED = 'AUTHORIZED',
  CAPTURED = 'CAPTURED',
  PARTIALLY_CAPTURED = 'PARTIALLY_CAPTURED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
  PARTIALLY_REFUNDED = 'PARTIALLY_REFUNDED',
}

export enum PaymentMethodType {
  CARD = 'CARD',
  BANK_TRANSFER = 'BANK_TRANSFER',
  DIGITAL_WALLET = 'DIGITAL_WALLET',
}

export enum CardBrand {
  VISA = 'VISA',
  MASTERCARD = 'MASTERCARD',
  AMEX = 'AMEX',
  DISCOVER = 'DISCOVER',
  JCB = 'JCB',
  DINERS = 'DINERS',
  UNKNOWN = 'UNKNOWN',
}

interface CardInfoProps {
  brand: CardBrand;
  last4: string;
  expiryMonth: number;
  expiryYear: number;
  holderName?: string;
}

export class CardInfo extends ValueObject<CardInfoProps> {
  get brand(): CardBrand {
    return this.props.brand;
  }

  get last4(): string {
    return this.props.last4;
  }

  get expiryMonth(): number {
    return this.props.expiryMonth;
  }

  get expiryYear(): number {
    return this.props.expiryYear;
  }

  get holderName(): string | undefined {
    return this.props.holderName;
  }

  get displayNumber(): string {
    return `**** **** **** ${this.last4}`;
  }

  get expiryDisplay(): string {
    return `${this.expiryMonth.toString().padStart(2, '0')}/${this.expiryYear.toString().slice(-2)}`;
  }

  isExpired(currentDate: Date = new Date()): boolean {
    const expiryDate = new Date(this.expiryYear, this.expiryMonth, 0); // Last day of expiry month
    return currentDate > expiryDate;
  }

  static create(props: CardInfoProps): CardInfo {
    if (!/^\d{4}$/.test(props.last4)) {
      throw new Error('Card last4 must be exactly 4 digits');
    }
    if (props.expiryMonth < 1 || props.expiryMonth > 12) {
      throw new Error('Invalid expiry month');
    }
    if (props.expiryYear < 2020 || props.expiryYear > 2100) {
      throw new Error('Invalid expiry year');
    }
    return new CardInfo(props);
  }

  protected validate(): void {
    // Validation done in static create
  }
}

interface GatewayTransactionIdProps {
  gatewayId: string;
  transactionId: string;
  metadata?: Record<string, unknown>;
}

export class GatewayTransactionId extends ValueObject<GatewayTransactionIdProps> {
  get gatewayId(): string {
    return this.props.gatewayId;
  }

  get transactionId(): string {
    return this.props.transactionId;
  }

  get metadata(): Record<string, unknown> | undefined {
    return this.props.metadata;
  }

  static create(
    gatewayId: string,
    transactionId: string,
    metadata?: Record<string, unknown>,
  ): GatewayTransactionId {
    if (!gatewayId) {
      throw new Error('Gateway ID is required');
    }
    if (!transactionId) {
      throw new Error('Transaction ID is required');
    }
    return new GatewayTransactionId({ gatewayId, transactionId, metadata });
  }

  protected validate(): void {
    // Validation done in static create
  }
}

interface PaymentAmountProps {
  amount: number;
  currency: string;
}

export class PaymentAmount extends ValueObject<PaymentAmountProps> {
  get amount(): number {
    return this.props.amount;
  }

  get currency(): string {
    return this.props.currency;
  }

  get amountInCents(): number {
    return Math.round(this.amount * 100);
  }

  static create(amount: number, currency: string): PaymentAmount {
    if (amount < 0) {
      throw new Error('Payment amount cannot be negative');
    }
    if (!currency || currency.length !== 3) {
      throw new Error('Invalid currency code');
    }
    return new PaymentAmount({ amount, currency: currency.toUpperCase() });
  }

  static fromCents(cents: number, currency: string): PaymentAmount {
    return PaymentAmount.create(cents / 100, currency);
  }

  add(other: PaymentAmount): PaymentAmount {
    if (this.currency !== other.currency) {
      throw new Error('Cannot add amounts with different currencies');
    }
    return PaymentAmount.create(this.amount + other.amount, this.currency);
  }

  subtract(other: PaymentAmount): PaymentAmount {
    if (this.currency !== other.currency) {
      throw new Error('Cannot subtract amounts with different currencies');
    }
    return PaymentAmount.create(this.amount - other.amount, this.currency);
  }

  protected validate(): void {
    // Validation done in static create
  }
}

interface RefundDetailsProps {
  refundId: string;
  amount: number;
  currency: string;
  reason: string;
  refundedAt: Date;
  gatewayRefundId?: string;
}

export class RefundDetails extends ValueObject<RefundDetailsProps> {
  get refundId(): string {
    return this.props.refundId;
  }

  get amount(): number {
    return this.props.amount;
  }

  get currency(): string {
    return this.props.currency;
  }

  get reason(): string {
    return this.props.reason;
  }

  get refundedAt(): Date {
    return this.props.refundedAt;
  }

  get gatewayRefundId(): string | undefined {
    return this.props.gatewayRefundId;
  }

  static create(
    refundId: string,
    amount: number,
    currency: string,
    reason: string,
    refundedAt: Date = new Date(),
    gatewayRefundId?: string,
  ): RefundDetails {
    if (amount <= 0) {
      throw new Error('Refund amount must be positive');
    }
    return new RefundDetails({
      refundId,
      amount,
      currency,
      reason,
      refundedAt,
      gatewayRefundId,
    });
  }

  protected validate(): void {
    // Validation done in static create
  }
}

export interface PaymentGatewayResponse {
  success: boolean;
  transactionId?: string;
  errorCode?: string;
  errorMessage?: string;
  metadata?: Record<string, unknown>;
}

export interface AuthorizationResponse extends PaymentGatewayResponse {
  authorizationCode?: string;
  avsResult?: string;
  cvvResult?: string;
}

export interface CaptureResponse extends PaymentGatewayResponse {
  capturedAmount?: number;
  currency?: string;
}

export interface RefundResponse extends PaymentGatewayResponse {
  refundId?: string;
  refundedAmount?: number;
  currency?: string;
}
