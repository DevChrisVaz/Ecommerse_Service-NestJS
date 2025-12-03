import {
  PaymentStatus,
  PaymentMethodType,
  CardBrand,
} from '../../domain/value-objects';

export interface PaymentDto {
  id: string;
  orderId: string;
  customerId: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  paymentMethodId?: string;
  gatewayTransactionId?: string;
  authorizationCode?: string;
  capturedAmount: number;
  refunds: RefundDto[];
  totalRefundedAmount: number;
  errorCode?: string;
  errorMessage?: string;
  metadata: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

export interface RefundDto {
  refundId: string;
  amount: number;
  currency: string;
  reason: string;
  refundedAt: Date;
  gatewayRefundId?: string;
}

export interface PaymentMethodDto {
  id: string;
  customerId: string;
  type: PaymentMethodType;
  displayName: string;
  cardBrand?: CardBrand;
  last4?: string;
  expiryMonth?: number;
  expiryYear?: number;
  holderName?: string;
  isDefault: boolean;
  isExpired: boolean;
  createdAt: Date;
}

export interface PaymentIntentDto {
  clientSecret: string;
  intentId: string;
  status: string;
}

export function mapPaymentToDto(payment: {
  id: { value: string };
  orderId: string;
  customerId: string;
  amount: { amount: number; currency: string };
  status: PaymentStatus;
  paymentMethodId?: string;
  gatewayTransactionId?: { transactionId: string };
  authorizationCode?: string;
  capturedAmount: number;
  refunds: Array<{
    refundId: string;
    amount: number;
    currency: string;
    reason: string;
    refundedAt: Date;
    gatewayRefundId?: string;
  }>;
  totalRefundedAmount: number;
  errorCode?: string;
  errorMessage?: string;
  metadata: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}): PaymentDto {
  return {
    id: payment.id.value,
    orderId: payment.orderId,
    customerId: payment.customerId,
    amount: payment.amount.amount,
    currency: payment.amount.currency,
    status: payment.status,
    paymentMethodId: payment.paymentMethodId,
    gatewayTransactionId: payment.gatewayTransactionId?.transactionId,
    authorizationCode: payment.authorizationCode,
    capturedAmount: payment.capturedAmount,
    refunds: payment.refunds.map((r) => ({
      refundId: r.refundId,
      amount: r.amount,
      currency: r.currency,
      reason: r.reason,
      refundedAt: r.refundedAt,
      gatewayRefundId: r.gatewayRefundId,
    })),
    totalRefundedAmount: payment.totalRefundedAmount,
    errorCode: payment.errorCode,
    errorMessage: payment.errorMessage,
    metadata: payment.metadata,
    createdAt: payment.createdAt,
    updatedAt: payment.updatedAt,
  };
}

export function mapPaymentMethodToDto(method: {
  id: { value: string };
  customerId: string;
  type: PaymentMethodType;
  displayName: string;
  cardInfo?: {
    brand: CardBrand;
    last4: string;
    expiryMonth: number;
    expiryYear: number;
    holderName?: string;
  };
  isDefault: boolean;
  isExpired: () => boolean;
  createdAt: Date;
}): PaymentMethodDto {
  return {
    id: method.id.value,
    customerId: method.customerId,
    type: method.type,
    displayName: method.displayName,
    cardBrand: method.cardInfo?.brand,
    last4: method.cardInfo?.last4,
    expiryMonth: method.cardInfo?.expiryMonth,
    expiryYear: method.cardInfo?.expiryYear,
    holderName: method.cardInfo?.holderName,
    isDefault: method.isDefault,
    isExpired: method.isExpired(),
    createdAt: method.createdAt,
  };
}
