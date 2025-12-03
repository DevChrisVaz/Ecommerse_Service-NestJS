/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable } from '@nestjs/common';
import { Saga, createStep } from '../../../../shared/application/sagas';
import { CommandBus } from '../../../../shared/application';

export interface CheckoutContext {
  // Input
  cartId: string;
  customerId: string;
  paymentMethodId: string;
  shippingAddressId?: string;
  billingAddressId?: string;
  promotionCodes?: string[];

  // Computed during saga
  orderId?: string;
  paymentId?: string;
  reservationIds?: string[];
  invoiceId?: string;
  taxAmount?: number;
  shippingAmount?: number;
  totalAmount?: number;

  // Error tracking
  errors: string[];
}

/**
 * CheckoutSaga orchestrates the checkout process:
 * 1. Validate cart and inventory
 * 2. Reserve inventory
 * 3. Calculate tax and shipping
 * 4. Create order
 * 5. Process payment
 * 6. Confirm order and inventory
 *
 * If any step fails, compensation is performed:
 * - Release reserved inventory
 * - Cancel payment (if authorized)
 * - Cancel order (if created)
 */
@Injectable()
export class CheckoutSaga extends Saga<CheckoutContext> {
  constructor(private readonly commandBus: CommandBus) {
    super('CheckoutSaga', { timeout: 120000 }); // 2 minute timeout

    this.setupSteps();
  }

  private setupSteps(): void {
    // Step 1: Validate Cart
    this.addStep(
      createStep<CheckoutContext>()
        .name('ValidateCart')
        .onExecute(async (ctx) => {
          this.logger.debug(`Validating cart ${ctx.cartId}`);

          // In production:
          // const cart = await this.commandBus.execute(new ValidateCartCommand(ctx.cartId));
          // if (!cart.isValid) throw new Error('Cart validation failed');
          // ctx.totalAmount = cart.total;

          // Mock for now
          ctx.totalAmount = 100.0;
        })
        .onCompensate(async (_ctx) => {
          // No compensation needed for validation
        })
        .build(),
    );

    // Step 2: Reserve Inventory
    this.addStep(
      createStep<CheckoutContext>()
        .name('ReserveInventory')
        .onExecute(async (ctx) => {
          this.logger.debug(`Reserving inventory for cart ${ctx.cartId}`);

          // In production:
          // const reservations = await this.commandBus.execute(
          //   new ReserveInventoryForCartCommand(ctx.cartId, ctx.customerId)
          // );
          // ctx.reservationIds = reservations.map(r => r.id);

          ctx.reservationIds = [`res_${Date.now()}`];
        })
        .onCompensate(async (ctx) => {
          if (ctx.reservationIds && ctx.reservationIds.length > 0) {
            this.logger.debug(
              `Releasing inventory reservations: ${ctx.reservationIds.join(', ')}`,
            );

            // In production:
            // for (const reservationId of ctx.reservationIds) {
            //   await this.commandBus.execute(new ReleaseReservationCommand(reservationId));
            // }
          }
        })
        .build(),
    );

    // Step 3: Calculate Tax & Shipping
    this.addStep(
      createStep<CheckoutContext>()
        .name('CalculateTaxAndShipping')
        .onExecute(async (ctx) => {
          this.logger.debug('Calculating tax and shipping');

          // In production, call tax and shipping services
          ctx.taxAmount = Number((ctx.totalAmount! * 0.08).toFixed(2));
          ctx.shippingAmount = 9.99;
          ctx.totalAmount =
            ctx.totalAmount! + ctx.taxAmount + ctx.shippingAmount;
        })
        .onCompensate(async (_ctx) => {
          // No compensation needed
        })
        .build(),
    );

    // Step 4: Create Order
    this.addStep(
      createStep<CheckoutContext>()
        .name('CreateOrder')
        .onExecute(async (ctx) => {
          this.logger.debug('Creating order');

          // In production:
          // const orderId = await this.commandBus.execute(
          //   new CreateOrderFromCartCommand({
          //     cartId: ctx.cartId,
          //     customerId: ctx.customerId,
          //     shippingAddressId: ctx.shippingAddressId,
          //     billingAddressId: ctx.billingAddressId,
          //     taxAmount: ctx.taxAmount,
          //     shippingAmount: ctx.shippingAmount,
          //   })
          // );
          // ctx.orderId = orderId;

          ctx.orderId = `order_${Date.now()}`;
        })
        .onCompensate(async (ctx) => {
          if (ctx.orderId) {
            this.logger.debug(`Cancelling order ${ctx.orderId}`);

            // In production:
            // await this.commandBus.execute(
            //   new CancelOrderCommand(ctx.orderId, 'Checkout failed')
            // );
          }
        })
        .build(),
    );

    // Step 5: Process Payment
    this.addStep(
      createStep<CheckoutContext>()
        .name('ProcessPayment')
        .onExecute(async (ctx) => {
          this.logger.debug(`Processing payment for order ${ctx.orderId}`);

          // In production:
          // const payment = await this.commandBus.execute(
          //   new CreatePaymentCommand({
          //     orderId: ctx.orderId!,
          //     customerId: ctx.customerId,
          //     amount: ctx.totalAmount!,
          //     currency: 'USD',
          //     paymentMethodId: ctx.paymentMethodId,
          //   })
          // );
          // ctx.paymentId = payment.id;

          ctx.paymentId = `pay_${Date.now()}`;
        })
        .onCompensate(async (ctx) => {
          if (ctx.paymentId) {
            this.logger.debug(`Cancelling payment ${ctx.paymentId}`);

            // In production:
            // await this.commandBus.execute(
            //   new CancelPaymentCommand(ctx.paymentId, 'Checkout failed')
            // );
          }
        })
        .build(),
    );

    // Step 6: Confirm Order
    this.addStep(
      createStep<CheckoutContext>()
        .name('ConfirmOrder')
        .onExecute(async (ctx) => {
          this.logger.debug(`Confirming order ${ctx.orderId}`);

          // In production:
          // await this.commandBus.execute(new ConfirmOrderCommand(ctx.orderId!));
          // Commit inventory reservations
          // for (const reservationId of ctx.reservationIds!) {
          //   await this.commandBus.execute(new CommitReservationCommand(reservationId));
          // }
        })
        .onCompensate(async (_ctx) => {
          // If confirmation fails, previous steps handle their own compensation
        })
        .build(),
    );
  }

  static createContext(params: {
    cartId: string;
    customerId: string;
    paymentMethodId: string;
    shippingAddressId?: string;
    billingAddressId?: string;
    promotionCodes?: string[];
  }): CheckoutContext {
    return {
      ...params,
      errors: [],
    };
  }
}
