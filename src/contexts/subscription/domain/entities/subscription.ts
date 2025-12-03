import { AggregateRoot } from '../../../../shared/domain/aggregate-root';
import {
  SubscriptionId,
  SubscriptionStatus,
  BillingCycle,
  BillingInterval,
  SubscriptionPrice,
  TrialPeriod,
  Period,
  CancellationDetails,
  PauseDetails,
} from '../value-objects';
import {
  SubscriptionItem,
  CreateSubscriptionItemParams,
} from './subscription-item';
import {
  SubscriptionCreatedEvent,
  SubscriptionActivatedEvent,
  SubscriptionRenewedEvent,
  SubscriptionPausedEvent,
  SubscriptionResumedEvent,
  SubscriptionCancelledEvent,
  SubscriptionExpiredEvent,
  SubscriptionPaymentFailedEvent,
  SubscriptionItemAddedEvent,
  SubscriptionItemRemovedEvent,
} from '../events';

export interface CreateSubscriptionParams {
  customerId: string;
  planId: string;
  planName: string;
  billingCycle: BillingCycle;
  price: SubscriptionPrice;
  trialDays?: number;
  paymentMethodId?: string;
  metadata?: Record<string, unknown>;
}

export class Subscription extends AggregateRoot<SubscriptionId> {
  private _customerId: string;
  private _planId: string;
  private _planName: string;
  private _status: SubscriptionStatus;
  private _billingCycle: BillingCycle;
  private _price: SubscriptionPrice;
  private _items: SubscriptionItem[];
  private _trial?: TrialPeriod;
  private _currentPeriod?: Period;
  private _paymentMethodId?: string;
  private _paymentRetryCount: number;
  private _nextBillingDate?: Date;
  private _cancellation?: CancellationDetails;
  private _pause?: PauseDetails;
  private _metadata: Record<string, unknown>;
  private _createdAt: Date;
  private _updatedAt: Date;

  private constructor(id: SubscriptionId) {
    super(id);
    this._status = SubscriptionStatus.TRIALING;
    this._items = [];
    this._paymentRetryCount = 0;
    this._metadata = {};
    this._createdAt = new Date();
    this._updatedAt = new Date();
  }

  // Getters
  get customerId(): string {
    return this._customerId;
  }

  get planId(): string {
    return this._planId;
  }

  get planName(): string {
    return this._planName;
  }

  get status(): SubscriptionStatus {
    return this._status;
  }

  get billingCycle(): BillingCycle {
    return this._billingCycle;
  }

  get price(): SubscriptionPrice {
    return this._price;
  }

  get items(): SubscriptionItem[] {
    return [...this._items];
  }

  get trial(): TrialPeriod | undefined {
    return this._trial;
  }

  get currentPeriod(): Period | undefined {
    return this._currentPeriod;
  }

  get paymentMethodId(): string | undefined {
    return this._paymentMethodId;
  }

  get paymentRetryCount(): number {
    return this._paymentRetryCount;
  }

  get nextBillingDate(): Date | undefined {
    return this._nextBillingDate;
  }

  get cancellation(): CancellationDetails | undefined {
    return this._cancellation;
  }

  get pauseDetails(): PauseDetails | undefined {
    return this._pause;
  }

  get metadata(): Record<string, unknown> {
    return { ...this._metadata };
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  get totalAmount(): number {
    return (
      this._items.reduce((sum, item) => sum + item.totalPrice, 0) ||
      this._price.amount
    );
  }

  get isTrialing(): boolean {
    return this._status === SubscriptionStatus.TRIALING;
  }

  get isActive(): boolean {
    return this._status === SubscriptionStatus.ACTIVE;
  }

  get isPaused(): boolean {
    return this._status === SubscriptionStatus.PAUSED;
  }

  get isCancelled(): boolean {
    return this._status === SubscriptionStatus.CANCELLED;
  }

  // State machine: Valid transitions
  private static readonly VALID_TRANSITIONS: Record<
    SubscriptionStatus,
    SubscriptionStatus[]
  > = {
    [SubscriptionStatus.TRIALING]: [
      SubscriptionStatus.ACTIVE,
      SubscriptionStatus.CANCELLED,
      SubscriptionStatus.EXPIRED,
    ],
    [SubscriptionStatus.ACTIVE]: [
      SubscriptionStatus.PAUSED,
      SubscriptionStatus.PAST_DUE,
      SubscriptionStatus.CANCELLED,
    ],
    [SubscriptionStatus.PAUSED]: [
      SubscriptionStatus.ACTIVE,
      SubscriptionStatus.CANCELLED,
    ],
    [SubscriptionStatus.PAST_DUE]: [
      SubscriptionStatus.ACTIVE,
      SubscriptionStatus.CANCELLED,
      SubscriptionStatus.EXPIRED,
    ],
    [SubscriptionStatus.CANCELLED]: [],
    [SubscriptionStatus.EXPIRED]: [],
  };

  private canTransitionTo(newStatus: SubscriptionStatus): boolean {
    const allowedTransitions = Subscription.VALID_TRANSITIONS[this._status];
    return allowedTransitions.includes(newStatus);
  }

  // Factory
  static create(params: CreateSubscriptionParams): Subscription {
    const subscription = new Subscription(SubscriptionId.create());

    subscription._customerId = params.customerId;
    subscription._planId = params.planId;
    subscription._planName = params.planName;
    subscription._billingCycle = params.billingCycle;
    subscription._price = params.price;
    subscription._paymentMethodId = params.paymentMethodId;
    subscription._metadata = params.metadata || {};

    if (params.trialDays && params.trialDays > 0) {
      subscription._trial = TrialPeriod.create(params.trialDays);
      subscription._status = SubscriptionStatus.TRIALING;
      subscription._nextBillingDate = subscription._trial.endDate;
    } else {
      subscription._status = SubscriptionStatus.ACTIVE;
      subscription._currentPeriod = Period.fromBillingCycle(
        new Date(),
        params.billingCycle,
      );
      subscription._nextBillingDate = subscription._currentPeriod.endDate;
    }

    subscription.addDomainEvent(
      new SubscriptionCreatedEvent(
        subscription.id.value,
        params.customerId,
        params.planId,
        params.billingCycle.interval,
        params.billingCycle.intervalCount,
        params.price.amount,
        params.price.currency,
        params.trialDays,
        subscription._createdAt,
      ),
    );

    return subscription;
  }

  // Commands
  activate(): void {
    if (this._status === SubscriptionStatus.ACTIVE) {
      return; // Already active
    }

    if (!this.canTransitionTo(SubscriptionStatus.ACTIVE)) {
      throw new Error(`Cannot activate subscription in ${this._status} status`);
    }

    this._status = SubscriptionStatus.ACTIVE;
    const now = new Date();
    this._currentPeriod = Period.fromBillingCycle(now, this._billingCycle);
    this._nextBillingDate = this._currentPeriod.endDate;
    this._trial = undefined;
    this._pause = undefined;
    this._paymentRetryCount = 0;
    this._updatedAt = now;

    this.addDomainEvent(new SubscriptionActivatedEvent(this.id.value, now));
  }

  renew(invoiceId: string): void {
    if (
      this._status !== SubscriptionStatus.ACTIVE &&
      this._status !== SubscriptionStatus.PAST_DUE
    ) {
      throw new Error(`Cannot renew subscription in ${this._status} status`);
    }

    const now = new Date();
    const periodStart = this._nextBillingDate || now;
    this._currentPeriod = Period.fromBillingCycle(
      periodStart,
      this._billingCycle,
    );
    this._nextBillingDate = this._currentPeriod.endDate;
    this._status = SubscriptionStatus.ACTIVE;
    this._paymentRetryCount = 0;
    this._updatedAt = now;

    this.addDomainEvent(
      new SubscriptionRenewedEvent(
        this.id.value,
        this._currentPeriod.startDate,
        this._currentPeriod.endDate,
        this.totalAmount,
        this._price.currency,
        invoiceId,
      ),
    );
  }

  pause(reason: string, resumeAt?: Date): void {
    if (!this.canTransitionTo(SubscriptionStatus.PAUSED)) {
      throw new Error(`Cannot pause subscription in ${this._status} status`);
    }

    const now = new Date();
    this._status = SubscriptionStatus.PAUSED;
    this._pause = {
      reason,
      pausedAt: now,
      resumeAt,
    };
    this._updatedAt = now;

    this.addDomainEvent(
      new SubscriptionPausedEvent(this.id.value, reason, now, resumeAt),
    );
  }

  resume(): void {
    if (this._status !== SubscriptionStatus.PAUSED) {
      throw new Error('Can only resume a paused subscription');
    }

    const now = new Date();
    this._status = SubscriptionStatus.ACTIVE;
    this._pause = undefined;
    this._updatedAt = now;

    this.addDomainEvent(new SubscriptionResumedEvent(this.id.value, now));
  }

  cancel(
    reason: string,
    cancelAtPeriodEnd: boolean = true,
    feedback?: string,
  ): void {
    if (!this.canTransitionTo(SubscriptionStatus.CANCELLED)) {
      throw new Error(`Cannot cancel subscription in ${this._status} status`);
    }

    const now = new Date();
    const effectiveAt =
      cancelAtPeriodEnd && this._currentPeriod
        ? this._currentPeriod.endDate
        : now;

    this._cancellation = {
      reason,
      cancelledAt: now,
      effectiveAt,
      feedback,
    };

    if (!cancelAtPeriodEnd) {
      this._status = SubscriptionStatus.CANCELLED;
    }
    this._updatedAt = now;

    this.addDomainEvent(
      new SubscriptionCancelledEvent(
        this.id.value,
        reason,
        now,
        effectiveAt,
        feedback,
      ),
    );
  }

  processCancellation(): void {
    if (!this._cancellation || this._status === SubscriptionStatus.CANCELLED) {
      return;
    }

    const now = new Date();
    if (now >= this._cancellation.effectiveAt) {
      this._status = SubscriptionStatus.CANCELLED;
      this._updatedAt = now;
    }
  }

  expire(): void {
    if (!this.canTransitionTo(SubscriptionStatus.EXPIRED)) {
      throw new Error(`Cannot expire subscription in ${this._status} status`);
    }

    const now = new Date();
    this._status = SubscriptionStatus.EXPIRED;
    this._updatedAt = now;

    this.addDomainEvent(new SubscriptionExpiredEvent(this.id.value, now));
  }

  recordPaymentFailure(
    errorCode: string,
    errorMessage: string,
    maxRetries: number = 3,
  ): void {
    if (
      this._status !== SubscriptionStatus.ACTIVE &&
      this._status !== SubscriptionStatus.PAST_DUE
    ) {
      throw new Error(
        `Cannot record payment failure for subscription in ${this._status} status`,
      );
    }

    const now = new Date();
    this._paymentRetryCount++;
    this._status = SubscriptionStatus.PAST_DUE;

    let nextRetryAt: Date | undefined;
    if (this._paymentRetryCount < maxRetries) {
      nextRetryAt = new Date(now);
      // Exponential backoff: 1 day, 3 days, 7 days
      const daysToAdd = Math.pow(2, this._paymentRetryCount) - 1;
      nextRetryAt.setDate(nextRetryAt.getDate() + daysToAdd);
    }

    this._updatedAt = now;

    this.addDomainEvent(
      new SubscriptionPaymentFailedEvent(
        this.id.value,
        this._paymentRetryCount,
        errorCode,
        errorMessage,
        nextRetryAt,
      ),
    );
  }

  addItem(params: CreateSubscriptionItemParams): SubscriptionItem {
    if (
      this._status === SubscriptionStatus.CANCELLED ||
      this._status === SubscriptionStatus.EXPIRED
    ) {
      throw new Error(
        `Cannot add items to subscription in ${this._status} status`,
      );
    }

    const item = SubscriptionItem.create(params);
    this._items.push(item);
    this._updatedAt = new Date();

    this.addDomainEvent(
      new SubscriptionItemAddedEvent(
        this.id.value,
        item.id.value,
        item.productId,
        item.quantity,
        item.unitPrice,
        item.currency,
      ),
    );

    return item;
  }

  removeItem(itemId: string): void {
    const index = this._items.findIndex((item) => item.id.value === itemId);
    if (index === -1) {
      throw new Error('Item not found in subscription');
    }

    this._items.splice(index, 1);
    this._updatedAt = new Date();

    this.addDomainEvent(
      new SubscriptionItemRemovedEvent(this.id.value, itemId),
    );
  }

  updatePaymentMethod(paymentMethodId: string): void {
    this._paymentMethodId = paymentMethodId;
    this._updatedAt = new Date();
  }

  // Reconstitution
  static reconstitute(
    id: string,
    customerId: string,
    planId: string,
    planName: string,
    status: SubscriptionStatus,
    billingInterval: BillingInterval,
    billingIntervalCount: number,
    priceAmount: number,
    priceCurrency: string,
    items: SubscriptionItem[],
    trial: { days: number; startDate: Date; endDate: Date } | undefined,
    currentPeriod: { startDate: Date; endDate: Date } | undefined,
    paymentMethodId: string | undefined,
    paymentRetryCount: number,
    nextBillingDate: Date | undefined,
    cancellation: CancellationDetails | undefined,
    pauseDetails: PauseDetails | undefined,
    metadata: Record<string, unknown>,
    createdAt: Date,
    updatedAt: Date,
  ): Subscription {
    const subscription = new Subscription(SubscriptionId.fromString(id));
    subscription._customerId = customerId;
    subscription._planId = planId;
    subscription._planName = planName;
    subscription._status = status;
    subscription._billingCycle = BillingCycle.create(
      billingInterval,
      billingIntervalCount,
    );
    subscription._price = SubscriptionPrice.create(
      priceAmount,
      priceCurrency,
      billingInterval,
      billingIntervalCount,
    );
    subscription._items = items;

    if (trial) {
      subscription._trial = TrialPeriod.create(trial.days, trial.startDate);
    }
    if (currentPeriod) {
      subscription._currentPeriod = Period.create(
        currentPeriod.startDate,
        currentPeriod.endDate,
      );
    }

    subscription._paymentMethodId = paymentMethodId;
    subscription._paymentRetryCount = paymentRetryCount;
    subscription._nextBillingDate = nextBillingDate;
    subscription._cancellation = cancellation;
    subscription._pause = pauseDetails;
    subscription._metadata = metadata;
    subscription._createdAt = createdAt;
    subscription._updatedAt = updatedAt;

    return subscription;
  }
}
