import { Payment } from '../../../domain/entities/payment';
import { PaymentMethodType } from '../../../domain/value-objects';

export interface PaymentRefundResponseDto {
  refundId: string;
  amount: number;
  reason: string;
  gatewayRefundId?: string;
  refundedAt: Date;
}

export interface PaymentResponseDto {
  id: string;
  orderId: string;
  customerId: string;
  amount: number;
  currency: string;
  status: string;
  paymentMethodId?: string;
  gatewayId?: string;
  gatewayTransactionId?: string;
  authorizationCode?: string;
  capturedAmount: number;
  totalRefundedAmount: number;
  refunds: PaymentRefundResponseDto[];
  errorCode?: string;
  errorMessage?: string;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

export interface PaymentMethodResponseDto {
  id: string;
  customerId: string;
  type: PaymentMethodType;
  displayName: string;
  cardInfo?: {
    brand: string;
    last4: string;
    expiryMonth: number;
    expiryYear: number;
    holderName?: string;
  };
  isDefault: boolean;
  isExpired: boolean;
  createdAt: Date;
}

export interface PaymentIntentResponseDto {
  clientSecret: string;
  intentId: string;
  status: string;
}

export function mapPaymentToResponseDto(payment: Payment): PaymentResponseDto {
  return {
    id: payment.id.value,
    orderId: payment.orderId,
    customerId: payment.customerId,
    amount: payment.amount.amount,
    currency: payment.amount.currency,
    status: payment.status.toString(),
    paymentMethodId: payment.paymentMethodId,
    gatewayId: payment.gatewayTransactionId?.gatewayId,
    gatewayTransactionId: payment.gatewayTransactionId?.transactionId,
    authorizationCode: payment.authorizationCode,
    capturedAmount: payment.capturedAmount,
    totalRefundedAmount: payment.totalRefundedAmount,
    refunds: payment.refunds.map((r) => ({
      refundId: r.refundId,
      amount: r.amount,
      reason: r.reason,
      gatewayRefundId: r.gatewayRefundId,
      refundedAt: r.refundedAt,
    })),
    errorCode: payment.errorCode,
    errorMessage: payment.errorMessage,
    metadata: payment.metadata,
    createdAt: payment.createdAt,
    updatedAt: payment.updatedAt,
  };
}

export function mapPaymentMethodToResponseDto(method: {
  id: { value: string };
  customerId: string;
  type: PaymentMethodType;
  displayName: string;
  cardInfo?: {
    brand: string;
    last4: string;
    expiryMonth: number;
    expiryYear: number;
    holderName?: string;
  };
  isDefault: boolean;
  isExpired: () => boolean;
  createdAt: Date;
}): PaymentMethodResponseDto {
  return {
    id: method.id.value,
    customerId: method.customerId,
    type: method.type,
    displayName: method.displayName,
    cardInfo: method.cardInfo,
    isDefault: method.isDefault,
    isExpired: method.isExpired(),
    createdAt: method.createdAt,
  };
}
