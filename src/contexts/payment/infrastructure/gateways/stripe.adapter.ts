/* eslint-disable @typescript-eslint/no-unused-vars */
// This is a mock implementation - parameters are documented but unused until real Stripe SDK is integrated
import { Injectable } from '@nestjs/common';
import {
  PaymentGateway,
  CreatePaymentIntentRequest,
  CreatePaymentIntentResponse,
  AuthorizePaymentRequest,
  CapturePaymentRequest,
  RefundPaymentRequest,
  CancelPaymentRequest,
  CreateCustomerRequest,
  CreateCustomerResponse,
  SavePaymentMethodRequest,
  SavePaymentMethodResponse,
  DeletePaymentMethodRequest,
  ListPaymentMethodsRequest,
  PaymentMethodInfo,
  WebhookEventPayload,
} from '../../domain/services/payment-gateway';
import {
  AuthorizationResponse,
  CaptureResponse,
  RefundResponse,
  PaymentMethodType,
  CardBrand,
} from '../../domain/value-objects';

// Note: This is a mock implementation. In production, use the actual Stripe SDK.
// import Stripe from 'stripe';

@Injectable()
export class StripeAdapter extends PaymentGateway {
  readonly gatewayId = 'stripe';

  // private stripe: Stripe;
  // private webhookSecret: string;

  constructor() {
    super();
    // In production:
    // this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2023-10-16' });
    // this.webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async createPaymentIntent(
    _request: CreatePaymentIntentRequest,
  ): Promise<CreatePaymentIntentResponse> {
    // In production, use Stripe SDK:
    // const intent = await this.stripe.paymentIntents.create({
    //   amount: Math.round(request.amount * 100), // Stripe uses cents
    //   currency: request.currency.toLowerCase(),
    //   customer: request.customerId,
    //   payment_method: request.paymentMethodToken,
    //   metadata: request.metadata,
    // }, { idempotencyKey: request.idempotencyKey });

    // Mock implementation
    const mockIntentId = `pi_${this.generateMockId()}`;
    return {
      clientSecret: `${mockIntentId}_secret_${this.generateMockId()}`,
      intentId: mockIntentId,
      status: 'requires_payment_method',
    };
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async authorizePayment(
    _request: AuthorizePaymentRequest,
  ): Promise<AuthorizationResponse> {
    // In production:
    // const paymentIntent = await this.stripe.paymentIntents.create({
    //   amount: Math.round(request.amount * 100),
    //   currency: request.currency.toLowerCase(),
    //   payment_method: request.paymentMethodToken,
    //   confirm: true,
    //   capture_method: 'manual', // Authorize only
    //   metadata: { orderId: request.orderId, ...request.metadata },
    // }, { idempotencyKey: request.idempotencyKey });

    // Mock implementation
    return {
      success: true,
      transactionId: `pi_${this.generateMockId()}`,
      authorizationCode: `auth_${this.generateMockId().slice(0, 6)}`,
      metadata: { authorized: true },
    };
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async capturePayment(
    request: CapturePaymentRequest,
  ): Promise<CaptureResponse> {
    // In production:
    // const intent = await this.stripe.paymentIntents.capture(
    //   request.transactionId,
    //   { amount_to_capture: request.amount ? Math.round(request.amount * 100) : undefined },
    //   { idempotencyKey: request.idempotencyKey },
    // );

    // Mock implementation
    return {
      success: true,
      transactionId: request.transactionId,
      capturedAmount: request.amount,
      currency: 'USD',
    };
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async refundPayment(request: RefundPaymentRequest): Promise<RefundResponse> {
    // In production:
    // const refund = await this.stripe.refunds.create({
    //   payment_intent: request.transactionId,
    //   amount: Math.round(request.amount * 100),
    //   reason: request.reason as Stripe.RefundCreateParams.Reason,
    // }, { idempotencyKey: request.idempotencyKey });

    // Mock implementation
    return {
      success: true,
      refundId: `re_${this.generateMockId()}`,
      refundedAmount: request.amount,
      currency: 'USD',
    };
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async cancelPayment(
    _request: CancelPaymentRequest,
  ): Promise<{ success: boolean; errorMessage?: string }> {
    // In production:
    // await this.stripe.paymentIntents.cancel(request.transactionId);

    // Mock implementation
    return { success: true };
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async createCustomer(
    _request: CreateCustomerRequest,
  ): Promise<CreateCustomerResponse> {
    // In production:
    // const customer = await this.stripe.customers.create({
    //   email: request.email,
    //   name: request.name,
    //   metadata: request.metadata,
    // });

    // Mock implementation
    return {
      customerId: `cus_${this.generateMockId()}`,
    };
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async savePaymentMethod(
    _request: SavePaymentMethodRequest,
  ): Promise<SavePaymentMethodResponse> {
    // In production:
    // const paymentMethod = await this.stripe.paymentMethods.attach(
    //   request.paymentMethodToken,
    //   { customer: request.customerId },
    // );
    // if (request.setAsDefault) {
    //   await this.stripe.customers.update(request.customerId, {
    //     invoice_settings: { default_payment_method: request.paymentMethodToken },
    //   });
    // }

    // Mock implementation
    return {
      paymentMethodId: `pm_${this.generateMockId()}`,
      type: PaymentMethodType.CARD,
      cardBrand: CardBrand.VISA,
      last4: '4242',
      expiryMonth: 12,
      expiryYear: 2025,
    };
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async deletePaymentMethod(
    _request: DeletePaymentMethodRequest,
  ): Promise<{ success: boolean }> {
    // In production:
    // await this.stripe.paymentMethods.detach(request.paymentMethodId);

    // Mock implementation
    return { success: true };
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async listPaymentMethods(
    _request: ListPaymentMethodsRequest,
  ): Promise<PaymentMethodInfo[]> {
    // In production:
    // const methods = await this.stripe.paymentMethods.list({
    //   customer: request.customerId,
    //   type: 'card',
    // });

    // Mock implementation
    return [];
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async parseWebhookEvent(
    payload: string,
    _signature: string,
  ): Promise<WebhookEventPayload> {
    // In production:
    // const event = this.stripe.webhooks.constructEvent(
    //   payload,
    //   signature,
    //   this.webhookSecret,
    // );

    // Mock implementation
    const parsed = JSON.parse(payload) as {
      type: string;
      data: Record<string, unknown>;
    };
    return {
      type: parsed.type,
      data: parsed.data,
    };
  }

  async verifyWebhookSignature(
    payload: string,
    signature: string,
  ): Promise<boolean> {
    // In production, constructEvent throws if signature is invalid
    try {
      await this.parseWebhookEvent(payload, signature);
      return true;
    } catch {
      return false;
    }
  }

  private generateMockId(): string {
    return (
      Math.random().toString(36).substring(2, 15) +
      Math.random().toString(36).substring(2, 15)
    );
  }
}
