import { BaseCommand } from '../../../../shared/application';
import { BillingInterval } from '../../domain/value-objects';

export interface SubscriptionItemInput {
  productId: string;
  variantId?: string;
  name: string;
  quantity: number;
  unitPrice: number;
  currency: string;
}

export class CreateSubscriptionCommand extends BaseCommand {
  constructor(
    public readonly customerId: string,
    public readonly planId: string,
    public readonly planName: string,
    public readonly billingInterval: BillingInterval,
    public readonly intervalCount: number,
    public readonly priceAmount: number,
    public readonly priceCurrency: string,
    public readonly trialDays?: number,
    public readonly paymentMethodId?: string,
    public readonly items?: SubscriptionItemInput[],
    public readonly metadata?: Record<string, unknown>,
  ) {
    super();
  }
}

export class ActivateSubscriptionCommand extends BaseCommand {
  constructor(public readonly subscriptionId: string) {
    super();
  }
}

export class RenewSubscriptionCommand extends BaseCommand {
  constructor(
    public readonly subscriptionId: string,
    public readonly invoiceId: string,
  ) {
    super();
  }
}

export class PauseSubscriptionCommand extends BaseCommand {
  constructor(
    public readonly subscriptionId: string,
    public readonly reason: string,
    public readonly resumeAt?: Date,
  ) {
    super();
  }
}

export class ResumeSubscriptionCommand extends BaseCommand {
  constructor(public readonly subscriptionId: string) {
    super();
  }
}

export class CancelSubscriptionCommand extends BaseCommand {
  constructor(
    public readonly subscriptionId: string,
    public readonly reason: string,
    public readonly cancelAtPeriodEnd?: boolean,
    public readonly feedback?: string,
  ) {
    super();
  }
}

export class AddSubscriptionItemCommand extends BaseCommand {
  constructor(
    public readonly subscriptionId: string,
    public readonly item: SubscriptionItemInput,
  ) {
    super();
  }
}

export class RemoveSubscriptionItemCommand extends BaseCommand {
  constructor(
    public readonly subscriptionId: string,
    public readonly itemId: string,
  ) {
    super();
  }
}

export class UpdatePaymentMethodCommand extends BaseCommand {
  constructor(
    public readonly subscriptionId: string,
    public readonly paymentMethodId: string,
  ) {
    super();
  }
}

export class RecordPaymentFailureCommand extends BaseCommand {
  constructor(
    public readonly subscriptionId: string,
    public readonly errorCode: string,
    public readonly errorMessage: string,
  ) {
    super();
  }
}

export class ProcessRenewalsCommand extends BaseCommand {
  constructor() {
    super();
  }
}

export class ProcessTrialEndingsCommand extends BaseCommand {
  constructor() {
    super();
  }
}
