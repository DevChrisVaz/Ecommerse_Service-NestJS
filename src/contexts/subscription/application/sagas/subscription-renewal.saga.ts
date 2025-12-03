/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable, Logger } from '@nestjs/common';
import { Saga, createStep } from '../../../../shared/application/sagas';
import { CommandBus } from '../../../../shared/application';

export interface SubscriptionRenewalContext {
  // Input
  subscriptionId: string;
  customerId: string;
  planId: string;
  amount: number;
  currency: string;
  paymentMethodId: string;

  // Computed during saga
  invoiceId?: string;
  paymentId?: string;
  newPeriodStart?: Date;
  newPeriodEnd?: Date;

  // Tracking
  retryCount: number;
  maxRetries: number;
  errors: string[];
}

/**
 * SubscriptionRenewalSaga orchestrates subscription renewal:
 * 1. Generate invoice for the renewal period
 * 2. Process payment using saved payment method
 * 3. Update subscription with new period
 * 4. Send renewal confirmation
 *
 * If payment fails:
 * - Mark subscription as past due
 * - Schedule retry based on retry policy
 * - Send payment failure notification
 */
@Injectable()
export class SubscriptionRenewalSaga extends Saga<SubscriptionRenewalContext> {
  constructor(private readonly commandBus: CommandBus) {
    super('SubscriptionRenewalSaga', { timeout: 60000, maxRetries: 3 });

    this.setupSteps();
  }

  private setupSteps(): void {
    // Step 1: Generate Invoice
    this.addStep(
      createStep<SubscriptionRenewalContext>()
        .name('GenerateInvoice')
        .onExecute(async (ctx) => {
          this.logger.debug(
            `Generating invoice for subscription ${ctx.subscriptionId}`,
          );

          // In production:
          // const invoice = await this.commandBus.execute(
          //   new CreateSubscriptionInvoiceCommand({
          //     subscriptionId: ctx.subscriptionId,
          //     customerId: ctx.customerId,
          //     amount: ctx.amount,
          //     currency: ctx.currency,
          //   })
          // );
          // ctx.invoiceId = invoice.id;

          ctx.invoiceId = `inv_${Date.now()}`;
        })
        .onCompensate(async (ctx) => {
          if (ctx.invoiceId) {
            this.logger.debug(`Voiding invoice ${ctx.invoiceId}`);

            // In production:
            // await this.commandBus.execute(new VoidInvoiceCommand(ctx.invoiceId));
          }
        })
        .build(),
    );

    // Step 2: Process Payment
    this.addStep(
      createStep<SubscriptionRenewalContext>()
        .name('ProcessPayment')
        .onExecute(async (ctx) => {
          this.logger.debug(
            `Processing payment for subscription ${ctx.subscriptionId}`,
          );

          // In production:
          // const payment = await this.commandBus.execute(
          //   new ChargePaymentMethodCommand({
          //     customerId: ctx.customerId,
          //     paymentMethodId: ctx.paymentMethodId,
          //     amount: ctx.amount,
          //     currency: ctx.currency,
          //     invoiceId: ctx.invoiceId,
          //     metadata: {
          //       subscriptionId: ctx.subscriptionId,
          //       type: 'subscription_renewal',
          //     },
          //   })
          // );
          // ctx.paymentId = payment.id;

          ctx.paymentId = `pay_${Date.now()}`;
        })
        .onCompensate(async (ctx) => {
          if (ctx.paymentId) {
            this.logger.debug(`Refunding payment ${ctx.paymentId}`);

            // In production:
            // await this.commandBus.execute(
            //   new RefundPaymentCommand(ctx.paymentId, ctx.amount, 'Renewal cancelled')
            // );
          }
        })
        .build(),
    );

    // Step 3: Renew Subscription
    this.addStep(
      createStep<SubscriptionRenewalContext>()
        .name('RenewSubscription')
        .onExecute(async (ctx) => {
          this.logger.debug(`Renewing subscription ${ctx.subscriptionId}`);

          // In production:
          // const result = await this.commandBus.execute(
          //   new RenewSubscriptionCommand({
          //     subscriptionId: ctx.subscriptionId,
          //     invoiceId: ctx.invoiceId!,
          //   })
          // );
          // ctx.newPeriodStart = result.periodStart;
          // ctx.newPeriodEnd = result.periodEnd;

          const now = new Date();
          ctx.newPeriodStart = now;
          ctx.newPeriodEnd = new Date(now);
          ctx.newPeriodEnd.setMonth(ctx.newPeriodEnd.getMonth() + 1);
        })
        .onCompensate(async (ctx) => {
          if (ctx.newPeriodStart) {
            this.logger.debug(
              `Reverting subscription renewal ${ctx.subscriptionId}`,
            );

            // In production:
            // await this.commandBus.execute(
            //   new RevertSubscriptionRenewalCommand(ctx.subscriptionId)
            // );
          }
        })
        .build(),
    );

    // Step 4: Send Confirmation
    this.addStep(
      createStep<SubscriptionRenewalContext>()
        .name('SendConfirmation')
        .onExecute(async (ctx) => {
          this.logger.debug(
            `Sending renewal confirmation for ${ctx.subscriptionId}`,
          );

          // In production:
          // await this.commandBus.execute(
          //   new SendRenewalConfirmationCommand({
          //     subscriptionId: ctx.subscriptionId,
          //     customerId: ctx.customerId,
          //     invoiceId: ctx.invoiceId!,
          //     newPeriodEnd: ctx.newPeriodEnd!,
          //   })
          // );
        })
        .onCompensate(async (_ctx) => {
          // No compensation needed for notification
        })
        .build(),
    );
  }

  static createContext(params: {
    subscriptionId: string;
    customerId: string;
    planId: string;
    amount: number;
    currency: string;
    paymentMethodId: string;
  }): SubscriptionRenewalContext {
    return {
      ...params,
      retryCount: 0,
      maxRetries: 3,
      errors: [],
    };
  }
}

/**
 * Handle payment failure with retry logic
 */
@Injectable()
export class SubscriptionPaymentFailureHandler {
  private readonly logger = new Logger(SubscriptionPaymentFailureHandler.name);

  constructor(private readonly commandBus: CommandBus) {}

  async handleFailure(
    ctx: SubscriptionRenewalContext,
    error: Error,
  ): Promise<void> {
    ctx.retryCount++;
    ctx.errors.push(error.message);

    this.logger.warn(
      `Payment failed for subscription ${ctx.subscriptionId}. Attempt ${ctx.retryCount}/${ctx.maxRetries}`,
    );

    if (ctx.retryCount >= ctx.maxRetries) {
      // Mark subscription as past due
      // await this.commandBus.execute(
      //   new MarkSubscriptionPastDueCommand(ctx.subscriptionId)
      // );

      // Send final failure notification
      // await this.commandBus.execute(
      //   new SendPaymentFailedNotificationCommand({
      //     subscriptionId: ctx.subscriptionId,
      //     customerId: ctx.customerId,
      //     attemptCount: ctx.retryCount,
      //     willSuspend: true,
      //   })
      // );

      this.logger.error(
        `Subscription ${ctx.subscriptionId} marked as past due after ${ctx.retryCount} failed attempts`,
      );
    } else {
      // Schedule retry with exponential backoff
      const delayDays = Math.pow(2, ctx.retryCount - 1); // 1, 2, 4 days

      // await this.commandBus.execute(
      //   new SchedulePaymentRetryCommand({
      //     subscriptionId: ctx.subscriptionId,
      //     retryAt: new Date(Date.now() + delayDays * 24 * 60 * 60 * 1000),
      //     retryCount: ctx.retryCount,
      //   })
      // );

      // Send payment failed notification
      // await this.commandBus.execute(
      //   new SendPaymentFailedNotificationCommand({
      //     subscriptionId: ctx.subscriptionId,
      //     customerId: ctx.customerId,
      //     attemptCount: ctx.retryCount,
      //     nextRetryDate: new Date(Date.now() + delayDays * 24 * 60 * 60 * 1000),
      //   })
      // );

      this.logger.debug(
        `Scheduled retry for subscription ${ctx.subscriptionId} in ${delayDays} day(s)`,
      );
    }
  }
}
