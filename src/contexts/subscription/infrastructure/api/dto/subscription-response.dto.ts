import {
  SubscriptionStatus,
  BillingInterval,
  CancellationDetails,
  PauseDetails,
} from '../../../domain/value-objects';
import { Subscription } from '../../../domain/entities/subscription';
import { SubscriptionItem } from '../../../domain/entities/subscription-item';

export interface SubscriptionItemResponseDto {
  id: string;
  productId: string;
  variantId?: string;
  name: string;
  quantity: number;
  unitPrice: number;
  currency: string;
  totalPrice: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface SubscriptionResponseDto {
  id: string;
  customerId: string;
  planId: string;
  planName: string;
  status: SubscriptionStatus;
  billingInterval: BillingInterval;
  billingIntervalCount: number;
  billingCycleDisplay: string;
  priceAmount: number;
  priceCurrency: string;
  totalAmount: number;
  items: SubscriptionItemResponseDto[];
  trial?: {
    days: number;
    startDate: Date;
    endDate: Date;
    daysRemaining: number;
    isActive: boolean;
  };
  currentPeriod?: {
    startDate: Date;
    endDate: Date;
    isActive: boolean;
  };
  paymentMethodId?: string;
  paymentRetryCount: number;
  nextBillingDate?: Date;
  cancellation?: CancellationDetails;
  pauseDetails?: PauseDetails;
  metadata: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

export function mapSubscriptionItemToResponseDto(
  item: SubscriptionItem,
): SubscriptionItemResponseDto {
  return {
    id: item.id.value,
    productId: item.productId,
    variantId: item.variantId,
    name: item.name,
    quantity: item.quantity,
    unitPrice: item.unitPrice,
    currency: item.currency,
    totalPrice: item.totalPrice,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}

export function mapSubscriptionToResponseDto(
  subscription: Subscription,
): SubscriptionResponseDto {
  const now = new Date();

  return {
    id: subscription.id.value,
    customerId: subscription.customerId,
    planId: subscription.planId,
    planName: subscription.planName,
    status: subscription.status,
    billingInterval: subscription.billingCycle.interval,
    billingIntervalCount: subscription.billingCycle.intervalCount,
    billingCycleDisplay: subscription.billingCycle.displayName,
    priceAmount: subscription.price.amount,
    priceCurrency: subscription.price.currency,
    totalAmount: subscription.totalAmount,
    items: subscription.items.map(mapSubscriptionItemToResponseDto),
    trial: subscription.trial
      ? {
          days: subscription.trial.days,
          startDate: subscription.trial.startDate,
          endDate: subscription.trial.endDate,
          daysRemaining: subscription.trial.daysRemaining(now),
          isActive: subscription.trial.isActive(now),
        }
      : undefined,
    currentPeriod: subscription.currentPeriod
      ? {
          startDate: subscription.currentPeriod.startDate,
          endDate: subscription.currentPeriod.endDate,
          isActive: subscription.currentPeriod.isActive(now),
        }
      : undefined,
    paymentMethodId: subscription.paymentMethodId,
    paymentRetryCount: subscription.paymentRetryCount,
    nextBillingDate: subscription.nextBillingDate,
    cancellation: subscription.cancellation,
    pauseDetails: subscription.pauseDetails,
    metadata: subscription.metadata,
    createdAt: subscription.createdAt,
    updatedAt: subscription.updatedAt,
  };
}
