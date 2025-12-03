import { BaseCommand } from '../../../../shared/application';

export class CreatePaymentCommand extends BaseCommand {
  constructor(
    public readonly orderId: string,
    public readonly customerId: string,
    public readonly amount: number,
    public readonly currency: string,
    public readonly paymentMethodId?: string,
    public readonly metadata?: Record<string, unknown>,
  ) {
    super();
  }
}

export class CreatePaymentIntentCommand extends BaseCommand {
  constructor(
    public readonly orderId: string,
    public readonly customerId: string,
    public readonly amount: number,
    public readonly currency: string,
    public readonly paymentMethodToken?: string,
    public readonly metadata?: Record<string, unknown>,
  ) {
    super();
  }
}

export class AuthorizePaymentCommand extends BaseCommand {
  constructor(
    public readonly paymentId: string,
    public readonly paymentMethodToken: string,
  ) {
    super();
  }
}

export class CapturePaymentCommand extends BaseCommand {
  constructor(
    public readonly paymentId: string,
    public readonly amount?: number,
  ) {
    super();
  }
}

export class RefundPaymentCommand extends BaseCommand {
  constructor(
    public readonly paymentId: string,
    public readonly amount: number,
    public readonly reason: string,
  ) {
    super();
  }
}

export class CancelPaymentCommand extends BaseCommand {
  constructor(
    public readonly paymentId: string,
    public readonly reason: string,
  ) {
    super();
  }
}

export class ProcessWebhookCommand extends BaseCommand {
  constructor(
    public readonly payload: string,
    public readonly signature: string,
    public readonly gatewayId: string,
  ) {
    super();
  }
}

// Payment Method Commands
export class AddPaymentMethodCommand extends BaseCommand {
  constructor(
    public readonly customerId: string,
    public readonly paymentMethodToken: string,
    public readonly setAsDefault?: boolean,
  ) {
    super();
  }
}

export class RemovePaymentMethodCommand extends BaseCommand {
  constructor(
    public readonly paymentMethodId: string,
    public readonly customerId: string,
  ) {
    super();
  }
}

export class SetDefaultPaymentMethodCommand extends BaseCommand {
  constructor(
    public readonly paymentMethodId: string,
    public readonly customerId: string,
  ) {
    super();
  }
}
