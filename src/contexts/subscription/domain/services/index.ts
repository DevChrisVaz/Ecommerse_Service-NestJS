import { Injectable } from '@nestjs/common';
import { Identifier } from '../../../../shared/domain/identifier';
import { Subscription } from '../entities/subscription';
import { BillingCycle, SubscriptionStatus } from '../value-objects';

export interface BillingResult {
  success: boolean;
  invoiceId?: string;
  errorCode?: string;
  errorMessage?: string;
}

export interface ProrationResult {
  amount: number;
  daysRemaining: number;
  totalDays: number;
  currency: string;
}

@Injectable()
export class SubscriptionBillingService {
  calculateProration(
    subscription: Subscription,
    newPriceAmount: number,
    effectiveDate: Date = new Date(),
  ): ProrationResult {
    if (!subscription.currentPeriod) {
      return {
        amount: 0,
        daysRemaining: 0,
        totalDays: 0,
        currency: subscription.price.currency,
      };
    }

    const periodStart = subscription.currentPeriod.startDate;
    const periodEnd = subscription.currentPeriod.endDate;

    const totalDays = Math.ceil(
      (periodEnd.getTime() - periodStart.getTime()) / (1000 * 60 * 60 * 24),
    );
    const daysRemaining = Math.max(
      0,
      Math.ceil(
        (periodEnd.getTime() - effectiveDate.getTime()) / (1000 * 60 * 60 * 24),
      ),
    );

    const currentDailyRate = subscription.totalAmount / totalDays;
    const newDailyRate = newPriceAmount / totalDays;

    // Credit for unused portion of old plan
    const credit = currentDailyRate * daysRemaining;
    // Charge for remaining portion at new rate
    const charge = newDailyRate * daysRemaining;

    return {
      amount: Number((charge - credit).toFixed(2)),
      daysRemaining,
      totalDays,
      currency: subscription.price.currency,
    };
  }

  calculateNextBillingAmount(subscription: Subscription): number {
    return subscription.totalAmount;
  }

  shouldRenew(
    subscription: Subscription,
    currentDate: Date = new Date(),
  ): boolean {
    if (subscription.status !== SubscriptionStatus.ACTIVE) {
      return false;
    }

    if (!subscription.nextBillingDate) {
      return false;
    }

    return currentDate >= subscription.nextBillingDate;
  }

  shouldExpire(subscription: Subscription, maxRetries: number = 3): boolean {
    if (subscription.status !== SubscriptionStatus.PAST_DUE) {
      return false;
    }

    return subscription.paymentRetryCount >= maxRetries;
  }

  shouldEndTrial(
    subscription: Subscription,
    currentDate: Date = new Date(),
  ): boolean {
    if (subscription.status !== SubscriptionStatus.TRIALING) {
      return false;
    }

    if (!subscription.trial) {
      return true;
    }

    return subscription.trial.hasEnded(currentDate);
  }

  generateInvoiceId(): string {
    const timestamp = Date.now().toString(36);
    const random = Identifier.generateUUID().slice(0, 8);
    return `INV-${timestamp}-${random}`.toUpperCase();
  }

  calculateTrialDaysRemaining(
    subscription: Subscription,
    currentDate: Date = new Date(),
  ): number {
    if (!subscription.trial) {
      return 0;
    }
    return subscription.trial.daysRemaining(currentDate);
  }

  getUpcomingRenewalDate(subscription: Subscription): Date | null {
    if (
      subscription.status !== SubscriptionStatus.ACTIVE &&
      subscription.status !== SubscriptionStatus.TRIALING
    ) {
      return null;
    }
    return subscription.nextBillingDate || null;
  }

  estimateAnnualValue(subscription: Subscription): number {
    const monthlyValue = subscription.price.amountPerMonth * 12;
    return Number(monthlyValue.toFixed(2));
  }

  formatBillingCycleDisplay(billingCycle: BillingCycle): string {
    return billingCycle.displayName;
  }
}
