import { BaseQuery } from '../../../../shared/application';
import { SubscriptionDto } from '../dtos';
import { SubscriptionStatus } from '../../domain/value-objects';

export class GetSubscriptionQuery extends BaseQuery<SubscriptionDto | null> {
  constructor(public readonly subscriptionId: string) {
    super();
  }
}

export class GetSubscriptionsByCustomerQuery extends BaseQuery<
  SubscriptionDto[]
> {
  constructor(
    public readonly customerId: string,
    public readonly activeOnly?: boolean,
  ) {
    super();
  }
}

export class ListSubscriptionsByStatusQuery extends BaseQuery<
  SubscriptionDto[]
> {
  constructor(public readonly status: SubscriptionStatus) {
    super();
  }
}

export class GetSubscriptionRenewalInfoQuery extends BaseQuery<{
  nextBillingDate: Date | null;
  amount: number;
  currency: string;
} | null> {
  constructor(public readonly subscriptionId: string) {
    super();
  }
}

export class GetTrialEndingSubscriptionsQuery extends BaseQuery<
  SubscriptionDto[]
> {
  constructor(public readonly withinDays: number = 3) {
    super();
  }
}
