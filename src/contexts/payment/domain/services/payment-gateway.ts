import {
  AuthorizationResponse,
  CaptureResponse,
  RefundResponse,
  PaymentMethodType,
  CardBrand,
} from '../value-objects';

export interface CreatePaymentIntentRequest {
  amount: number;
  currency: string;
  customerId: string;
  paymentMethodToken?: string;
  metadata?: Record<string, unknown>;
  idempotencyKey?: string;
}

export interface CreatePaymentIntentResponse {
  clientSecret: string;
  intentId: string;
  status: string;
}

export interface AuthorizePaymentRequest {
  amount: number;
  currency: string;
  paymentMethodToken: string;
  customerId?: string;
  orderId?: string;
  metadata?: Record<string, unknown>;
  idempotencyKey?: string;
}

export interface CapturePaymentRequest {
  transactionId: string;
  amount?: number;
  idempotencyKey?: string;
}

export interface RefundPaymentRequest {
  transactionId: string;
  amount: number;
  reason?: string;
  idempotencyKey?: string;
}

export interface CancelPaymentRequest {
  transactionId: string;
  reason?: string;
  idempotencyKey?: string;
}

export interface CreateCustomerRequest {
  email: string;
  name?: string;
  metadata?: Record<string, unknown>;
}

export interface CreateCustomerResponse {
  customerId: string;
}

export interface SavePaymentMethodRequest {
  customerId: string;
  paymentMethodToken: string;
  setAsDefault?: boolean;
}

export interface SavePaymentMethodResponse {
  paymentMethodId: string;
  type: PaymentMethodType;
  cardBrand?: CardBrand;
  last4?: string;
  expiryMonth?: number;
  expiryYear?: number;
}

export interface DeletePaymentMethodRequest {
  paymentMethodId: string;
}

export interface ListPaymentMethodsRequest {
  customerId: string;
}

export interface PaymentMethodInfo {
  id: string;
  type: PaymentMethodType;
  cardBrand?: CardBrand;
  last4?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
}

export interface WebhookEventPayload {
  type: string;
  data: Record<string, unknown>;
}

export abstract class PaymentGateway {
  abstract readonly gatewayId: string;

  // Payment Intent (for client-side payment flows)
  abstract createPaymentIntent(
    request: CreatePaymentIntentRequest,
  ): Promise<CreatePaymentIntentResponse>;

  // Direct payment operations (server-side)
  abstract authorizePayment(
    request: AuthorizePaymentRequest,
  ): Promise<AuthorizationResponse>;
  abstract capturePayment(
    request: CapturePaymentRequest,
  ): Promise<CaptureResponse>;
  abstract refundPayment(
    request: RefundPaymentRequest,
  ): Promise<RefundResponse>;
  abstract cancelPayment(
    request: CancelPaymentRequest,
  ): Promise<{ success: boolean; errorMessage?: string }>;

  // Customer management
  abstract createCustomer(
    request: CreateCustomerRequest,
  ): Promise<CreateCustomerResponse>;

  // Payment method management
  abstract savePaymentMethod(
    request: SavePaymentMethodRequest,
  ): Promise<SavePaymentMethodResponse>;
  abstract deletePaymentMethod(
    request: DeletePaymentMethodRequest,
  ): Promise<{ success: boolean }>;
  abstract listPaymentMethods(
    request: ListPaymentMethodsRequest,
  ): Promise<PaymentMethodInfo[]>;

  // Webhook handling
  abstract parseWebhookEvent(
    payload: string,
    signature: string,
  ): Promise<WebhookEventPayload>;
  abstract verifyWebhookSignature(
    payload: string,
    signature: string,
  ): Promise<boolean>;
}
