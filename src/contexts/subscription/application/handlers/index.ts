import { Injectable } from '@nestjs/common';
import {
  CommandHandler,
  CommandHandlerFor,
  QueryHandler,
  QueryHandlerFor,
  EventBus,
  UnitOfWork,
} from '../../../../shared/application';
import { EntityNotFoundError } from '../../../../shared/domain/errors';
import { Subscription } from '../../domain/entities/subscription';
import { SubscriptionRepository } from '../../domain/repositories';
import { SubscriptionBillingService } from '../../domain/services';
import { BillingCycle, SubscriptionPrice } from '../../domain/value-objects';
import {
  CreateSubscriptionCommand,
  ActivateSubscriptionCommand,
  RenewSubscriptionCommand,
  PauseSubscriptionCommand,
  ResumeSubscriptionCommand,
  CancelSubscriptionCommand,
  AddSubscriptionItemCommand,
  RemoveSubscriptionItemCommand,
  UpdatePaymentMethodCommand,
  RecordPaymentFailureCommand,
} from '../commands';
import {
  GetSubscriptionQuery,
  GetSubscriptionsByCustomerQuery,
  ListSubscriptionsByStatusQuery,
  GetSubscriptionRenewalInfoQuery,
  GetTrialEndingSubscriptionsQuery,
} from '../queries';
import {
  SubscriptionResponseDto,
  mapSubscriptionToResponseDto,
} from '../../infrastructure/api/dto';

// Command Handlers

@Injectable()
@CommandHandlerFor(CreateSubscriptionCommand)
export class CreateSubscriptionHandler implements CommandHandler<
  CreateSubscriptionCommand,
  string
> {
  constructor(
    private readonly repository: SubscriptionRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateSubscriptionCommand): Promise<string> {
    const billingCycle = BillingCycle.create(
      command.billingInterval,
      command.intervalCount,
    );
    const price = SubscriptionPrice.create(
      command.priceAmount,
      command.priceCurrency,
      command.billingInterval,
      command.intervalCount,
    );

    const subscription = Subscription.create({
      customerId: command.customerId,
      planId: command.planId,
      planName: command.planName,
      billingCycle,
      price,
      trialDays: command.trialDays,
      paymentMethodId: command.paymentMethodId,
      metadata: command.metadata,
    });

    // Add items if provided
    if (command.items) {
      for (const item of command.items) {
        subscription.addItem(item);
      }
    }

    await this.unitOfWork.transaction(async () => {
      await this.repository.save(subscription);
      for (const event of subscription.domainEvents) {
        await this.eventBus.publish(event);
      }
      subscription.clearDomainEvents();
    });

    return subscription.id.value;
  }
}

@Injectable()
@CommandHandlerFor(ActivateSubscriptionCommand)
export class ActivateSubscriptionHandler implements CommandHandler<
  ActivateSubscriptionCommand,
  void
> {
  constructor(
    private readonly repository: SubscriptionRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: ActivateSubscriptionCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const subscription = await this.repository.findById(
        command.subscriptionId,
      );
      if (!subscription) {
        throw new EntityNotFoundError('Subscription', command.subscriptionId);
      }

      subscription.activate();
      await this.repository.save(subscription);

      for (const event of subscription.domainEvents) {
        await this.eventBus.publish(event);
      }
      subscription.clearDomainEvents();
    });
  }
}

@Injectable()
@CommandHandlerFor(RenewSubscriptionCommand)
export class RenewSubscriptionHandler implements CommandHandler<
  RenewSubscriptionCommand,
  void
> {
  constructor(
    private readonly repository: SubscriptionRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: RenewSubscriptionCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const subscription = await this.repository.findById(
        command.subscriptionId,
      );
      if (!subscription) {
        throw new EntityNotFoundError('Subscription', command.subscriptionId);
      }

      subscription.renew(command.invoiceId);
      await this.repository.save(subscription);

      for (const event of subscription.domainEvents) {
        await this.eventBus.publish(event);
      }
      subscription.clearDomainEvents();
    });
  }
}

@Injectable()
@CommandHandlerFor(PauseSubscriptionCommand)
export class PauseSubscriptionHandler implements CommandHandler<
  PauseSubscriptionCommand,
  void
> {
  constructor(
    private readonly repository: SubscriptionRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: PauseSubscriptionCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const subscription = await this.repository.findById(
        command.subscriptionId,
      );
      if (!subscription) {
        throw new EntityNotFoundError('Subscription', command.subscriptionId);
      }

      subscription.pause(command.reason, command.resumeAt);
      await this.repository.save(subscription);

      for (const event of subscription.domainEvents) {
        await this.eventBus.publish(event);
      }
      subscription.clearDomainEvents();
    });
  }
}

@Injectable()
@CommandHandlerFor(ResumeSubscriptionCommand)
export class ResumeSubscriptionHandler implements CommandHandler<
  ResumeSubscriptionCommand,
  void
> {
  constructor(
    private readonly repository: SubscriptionRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: ResumeSubscriptionCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const subscription = await this.repository.findById(
        command.subscriptionId,
      );
      if (!subscription) {
        throw new EntityNotFoundError('Subscription', command.subscriptionId);
      }

      subscription.resume();
      await this.repository.save(subscription);

      for (const event of subscription.domainEvents) {
        await this.eventBus.publish(event);
      }
      subscription.clearDomainEvents();
    });
  }
}

@Injectable()
@CommandHandlerFor(CancelSubscriptionCommand)
export class CancelSubscriptionHandler implements CommandHandler<
  CancelSubscriptionCommand,
  void
> {
  constructor(
    private readonly repository: SubscriptionRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CancelSubscriptionCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const subscription = await this.repository.findById(
        command.subscriptionId,
      );
      if (!subscription) {
        throw new EntityNotFoundError('Subscription', command.subscriptionId);
      }

      subscription.cancel(
        command.reason,
        command.cancelAtPeriodEnd ?? true,
        command.feedback,
      );
      await this.repository.save(subscription);

      for (const event of subscription.domainEvents) {
        await this.eventBus.publish(event);
      }
      subscription.clearDomainEvents();
    });
  }
}

@Injectable()
@CommandHandlerFor(AddSubscriptionItemCommand)
export class AddSubscriptionItemHandler implements CommandHandler<
  AddSubscriptionItemCommand,
  string
> {
  constructor(
    private readonly repository: SubscriptionRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: AddSubscriptionItemCommand): Promise<string> {
    let itemId = '';

    await this.unitOfWork.transaction(async () => {
      const subscription = await this.repository.findById(
        command.subscriptionId,
      );
      if (!subscription) {
        throw new EntityNotFoundError('Subscription', command.subscriptionId);
      }

      const item = subscription.addItem(command.item);
      itemId = item.id.value;

      await this.repository.save(subscription);

      for (const event of subscription.domainEvents) {
        await this.eventBus.publish(event);
      }
      subscription.clearDomainEvents();
    });

    return itemId;
  }
}

@Injectable()
@CommandHandlerFor(RemoveSubscriptionItemCommand)
export class RemoveSubscriptionItemHandler implements CommandHandler<
  RemoveSubscriptionItemCommand,
  void
> {
  constructor(
    private readonly repository: SubscriptionRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: RemoveSubscriptionItemCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const subscription = await this.repository.findById(
        command.subscriptionId,
      );
      if (!subscription) {
        throw new EntityNotFoundError('Subscription', command.subscriptionId);
      }

      subscription.removeItem(command.itemId);
      await this.repository.save(subscription);

      for (const event of subscription.domainEvents) {
        await this.eventBus.publish(event);
      }
      subscription.clearDomainEvents();
    });
  }
}

@Injectable()
@CommandHandlerFor(UpdatePaymentMethodCommand)
export class UpdatePaymentMethodHandler implements CommandHandler<
  UpdatePaymentMethodCommand,
  void
> {
  constructor(
    private readonly repository: SubscriptionRepository,
    private readonly unitOfWork: UnitOfWork,
  ) {}

  async execute(command: UpdatePaymentMethodCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const subscription = await this.repository.findById(
        command.subscriptionId,
      );
      if (!subscription) {
        throw new EntityNotFoundError('Subscription', command.subscriptionId);
      }

      subscription.updatePaymentMethod(command.paymentMethodId);
      await this.repository.save(subscription);
    });
  }
}

@Injectable()
@CommandHandlerFor(RecordPaymentFailureCommand)
export class RecordPaymentFailureHandler implements CommandHandler<
  RecordPaymentFailureCommand,
  void
> {
  constructor(
    private readonly repository: SubscriptionRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: RecordPaymentFailureCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const subscription = await this.repository.findById(
        command.subscriptionId,
      );
      if (!subscription) {
        throw new EntityNotFoundError('Subscription', command.subscriptionId);
      }

      subscription.recordPaymentFailure(
        command.errorCode,
        command.errorMessage,
      );
      await this.repository.save(subscription);

      for (const event of subscription.domainEvents) {
        await this.eventBus.publish(event);
      }
      subscription.clearDomainEvents();
    });
  }
}

// Query Handlers

@Injectable()
@QueryHandlerFor(GetSubscriptionQuery)
export class GetSubscriptionQueryHandler implements QueryHandler<
  GetSubscriptionQuery,
  SubscriptionResponseDto | null
> {
  constructor(private readonly repository: SubscriptionRepository) {}

  async execute(
    query: GetSubscriptionQuery,
  ): Promise<SubscriptionResponseDto | null> {
    const subscription = await this.repository.findById(query.subscriptionId);
    if (!subscription) {
      return null;
    }
    return mapSubscriptionToResponseDto(subscription);
  }
}

@Injectable()
@QueryHandlerFor(GetSubscriptionsByCustomerQuery)
export class GetSubscriptionsByCustomerQueryHandler implements QueryHandler<
  GetSubscriptionsByCustomerQuery,
  SubscriptionResponseDto[]
> {
  constructor(private readonly repository: SubscriptionRepository) {}

  async execute(
    query: GetSubscriptionsByCustomerQuery,
  ): Promise<SubscriptionResponseDto[]> {
    const subscriptions = query.activeOnly
      ? await this.repository.findActiveByCustomerId(query.customerId)
      : await this.repository.findByCustomerId(query.customerId);

    return subscriptions.map(mapSubscriptionToResponseDto);
  }
}

@Injectable()
@QueryHandlerFor(ListSubscriptionsByStatusQuery)
export class ListSubscriptionsByStatusQueryHandler implements QueryHandler<
  ListSubscriptionsByStatusQuery,
  SubscriptionResponseDto[]
> {
  constructor(private readonly repository: SubscriptionRepository) {}

  async execute(
    query: ListSubscriptionsByStatusQuery,
  ): Promise<SubscriptionResponseDto[]> {
    const subscriptions = await this.repository.findByStatus(query.status);
    return subscriptions.map(mapSubscriptionToResponseDto);
  }
}

@Injectable()
@QueryHandlerFor(GetSubscriptionRenewalInfoQuery)
export class GetSubscriptionRenewalInfoQueryHandler implements QueryHandler<
  GetSubscriptionRenewalInfoQuery,
  { nextBillingDate: Date | null; amount: number; currency: string } | null
> {
  constructor(
    private readonly repository: SubscriptionRepository,
    private readonly billingService: SubscriptionBillingService,
  ) {}

  async execute(query: GetSubscriptionRenewalInfoQuery): Promise<{
    nextBillingDate: Date | null;
    amount: number;
    currency: string;
  } | null> {
    const subscription = await this.repository.findById(query.subscriptionId);
    if (!subscription) {
      return null;
    }

    return {
      nextBillingDate: this.billingService.getUpcomingRenewalDate(subscription),
      amount: this.billingService.calculateNextBillingAmount(subscription),
      currency: subscription.price.currency,
    };
  }
}

@Injectable()
@QueryHandlerFor(GetTrialEndingSubscriptionsQuery)
export class GetTrialEndingSubscriptionsQueryHandler implements QueryHandler<
  GetTrialEndingSubscriptionsQuery,
  SubscriptionResponseDto[]
> {
  constructor(private readonly repository: SubscriptionRepository) {}

  async execute(
    query: GetTrialEndingSubscriptionsQuery,
  ): Promise<SubscriptionResponseDto[]> {
    const subscriptions = await this.repository.findTrialEndingSoon(
      query.withinDays,
    );
    return subscriptions.map(mapSubscriptionToResponseDto);
  }
}

// Export arrays
export const SubscriptionCommandHandlers = [
  CreateSubscriptionHandler,
  ActivateSubscriptionHandler,
  RenewSubscriptionHandler,
  PauseSubscriptionHandler,
  ResumeSubscriptionHandler,
  CancelSubscriptionHandler,
  AddSubscriptionItemHandler,
  RemoveSubscriptionItemHandler,
  UpdatePaymentMethodHandler,
  RecordPaymentFailureHandler,
];

export const SubscriptionQueryHandlers = [
  GetSubscriptionQueryHandler,
  GetSubscriptionsByCustomerQueryHandler,
  ListSubscriptionsByStatusQueryHandler,
  GetSubscriptionRenewalInfoQueryHandler,
  GetTrialEndingSubscriptionsQueryHandler,
];
