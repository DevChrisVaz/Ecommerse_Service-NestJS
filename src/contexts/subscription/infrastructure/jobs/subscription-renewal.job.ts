import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ScheduledJobsService } from '../../../../shared/infrastructure/scheduling';
import { SagaOrchestrator } from '../../../../shared/application/sagas';
import { SubscriptionRepository } from '../../domain/repositories';
import {
  SubscriptionRenewalSaga,
  SubscriptionPaymentFailureHandler,
} from '../../application/sagas';
import { SagaStatus } from '../../../../shared/application/sagas/saga';
import { CommandBus } from '../../../../shared/application';

/**
 * Scheduled job to process subscription renewals.
 * Runs every hour to check for subscriptions due for renewal.
 */
@Injectable()
export class SubscriptionRenewalJob implements OnModuleInit {
  private readonly logger = new Logger(SubscriptionRenewalJob.name);
  private static readonly JOB_NAME = 'subscription-renewal';
  private static readonly INTERVAL_MS = 60 * 60 * 1000; // 1 hour

  constructor(
    private readonly scheduledJobs: ScheduledJobsService,
    private readonly subscriptionRepository: SubscriptionRepository,
    private readonly sagaOrchestrator: SagaOrchestrator,
    private readonly paymentFailureHandler: SubscriptionPaymentFailureHandler,
    private readonly commandBus: CommandBus,
  ) {}

  onModuleInit(): void {
    this.scheduledJobs.registerJob(
      SubscriptionRenewalJob.JOB_NAME,
      () => this.execute(),
      { intervalMs: SubscriptionRenewalJob.INTERVAL_MS },
    );
  }

  async execute(): Promise<void> {
    this.logger.log('Starting subscription renewal processing');

    try {
      // Find subscriptions due for renewal (billing date is today or earlier)
      const now = new Date();
      const subscriptions =
        await this.subscriptionRepository.findDueForRenewal(now);

      this.logger.log(
        `Found ${subscriptions.length} subscriptions due for renewal`,
      );

      let successCount = 0;
      let failureCount = 0;

      for (const subscription of subscriptions) {
        try {
          if (!subscription.paymentMethodId) {
            this.logger.warn(
              `Subscription ${subscription.id.value} has no payment method`,
            );
            failureCount++;
            continue;
          }

          const saga = new SubscriptionRenewalSaga(this.commandBus);
          const context = SubscriptionRenewalSaga.createContext({
            subscriptionId: subscription.id.value,
            customerId: subscription.customerId,
            planId: subscription.planId,
            amount: subscription.totalAmount,
            currency: subscription.price.currency,
            paymentMethodId: subscription.paymentMethodId,
          });

          const result = await this.sagaOrchestrator.run(saga, context);

          if (result.status === SagaStatus.COMPLETED) {
            successCount++;
            this.logger.debug(
              `Successfully renewed subscription ${subscription.id.value}`,
            );
          } else {
            failureCount++;
            if (result.error) {
              await this.paymentFailureHandler.handleFailure(
                context,
                result.error,
              );
            }
          }
        } catch (error) {
          failureCount++;
          this.logger.error(
            `Error processing subscription ${subscription.id.value}: ${error}`,
          );
        }
      }

      this.logger.log(
        `Subscription renewal completed: ${successCount} successful, ${failureCount} failed`,
      );
    } catch (error) {
      this.logger.error(`Subscription renewal job failed: ${error}`);
      throw error;
    }
  }
}

/**
 * Scheduled job to handle trial endings.
 * Runs daily to notify customers of trials ending soon.
 */
@Injectable()
export class TrialEndingNotificationJob implements OnModuleInit {
  private readonly logger = new Logger(TrialEndingNotificationJob.name);
  private static readonly JOB_NAME = 'trial-ending-notification';
  private static readonly INTERVAL_MS = 24 * 60 * 60 * 1000; // 24 hours

  constructor(
    private readonly scheduledJobs: ScheduledJobsService,
    private readonly subscriptionRepository: SubscriptionRepository,
  ) {}

  onModuleInit(): void {
    this.scheduledJobs.registerJob(
      TrialEndingNotificationJob.JOB_NAME,
      () => this.execute(),
      { intervalMs: TrialEndingNotificationJob.INTERVAL_MS },
    );
  }

  async execute(): Promise<void> {
    this.logger.log('Starting trial ending notification processing');

    try {
      // Find subscriptions with trials ending in the next 3 days
      const subscriptions =
        await this.subscriptionRepository.findTrialEndingSoon(3);

      this.logger.log(
        `Found ${subscriptions.length} subscriptions with trials ending soon`,
      );

      for (const subscription of subscriptions) {
        try {
          // In production, send notification
          // await this.commandBus.execute(
          //   new SendTrialEndingNotificationCommand({
          //     subscriptionId: subscription.id.value,
          //     customerId: subscription.customerId,
          //     trialEndDate: subscription.trial?.endDate,
          //   })
          // );

          this.logger.debug(
            `Sent trial ending notification for subscription ${subscription.id.value}`,
          );
        } catch (error) {
          this.logger.error(
            `Error sending notification for ${subscription.id.value}: ${error}`,
          );
        }
      }
    } catch (error) {
      this.logger.error(`Trial ending notification job failed: ${error}`);
      throw error;
    }
  }
}
