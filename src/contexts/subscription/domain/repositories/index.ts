import { Subscription } from '../entities/subscription';
import { SubscriptionStatus } from '../value-objects';

export abstract class SubscriptionRepository {
  abstract save(subscription: Subscription): Promise<void>;
  abstract findById(id: string): Promise<Subscription | null>;
  abstract findByCustomerId(customerId: string): Promise<Subscription[]>;
  abstract findByStatus(status: SubscriptionStatus): Promise<Subscription[]>;
  abstract findActiveByCustomerId(customerId: string): Promise<Subscription[]>;
  abstract findDueForRenewal(beforeDate: Date): Promise<Subscription[]>;
  abstract findTrialEndingSoon(withinDays: number): Promise<Subscription[]>;
  abstract findPastDue(): Promise<Subscription[]>;
  abstract delete(id: string): Promise<void>;
}
