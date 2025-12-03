import { ValueObject } from '../../../../shared/domain/value-object';
import { Identifier } from '../../../../shared/domain/identifier';

export class SubscriptionId extends Identifier {
  private constructor(value: string) {
    super(value);
  }

  static create(value?: string): SubscriptionId {
    return new SubscriptionId(value ?? Identifier.generateUUID());
  }

  static fromString(id: string): SubscriptionId {
    return new SubscriptionId(id);
  }
}

export class SubscriptionItemId extends Identifier {
  private constructor(value: string) {
    super(value);
  }

  static create(value?: string): SubscriptionItemId {
    return new SubscriptionItemId(value ?? Identifier.generateUUID());
  }

  static fromString(id: string): SubscriptionItemId {
    return new SubscriptionItemId(id);
  }
}

export enum SubscriptionStatus {
  TRIALING = 'TRIALING',
  ACTIVE = 'ACTIVE',
  PAUSED = 'PAUSED',
  PAST_DUE = 'PAST_DUE',
  CANCELLED = 'CANCELLED',
  EXPIRED = 'EXPIRED',
}

export enum BillingInterval {
  DAY = 'DAY',
  WEEK = 'WEEK',
  MONTH = 'MONTH',
  YEAR = 'YEAR',
}

interface BillingCycleProps {
  interval: BillingInterval;
  intervalCount: number;
}

export class BillingCycle extends ValueObject<BillingCycleProps> {
  get interval(): BillingInterval {
    return this.props.interval;
  }

  get intervalCount(): number {
    return this.props.intervalCount;
  }

  get displayName(): string {
    const count = this.intervalCount;
    const interval = this.interval.toLowerCase();
    if (count === 1) {
      return interval === 'day'
        ? 'Daily'
        : interval === 'week'
          ? 'Weekly'
          : interval === 'month'
            ? 'Monthly'
            : 'Yearly';
    }
    return `Every ${count} ${interval}s`;
  }

  calculateNextBillingDate(from: Date): Date {
    const next = new Date(from);
    switch (this.interval) {
      case BillingInterval.DAY:
        next.setDate(next.getDate() + this.intervalCount);
        break;
      case BillingInterval.WEEK:
        next.setDate(next.getDate() + this.intervalCount * 7);
        break;
      case BillingInterval.MONTH:
        next.setMonth(next.getMonth() + this.intervalCount);
        break;
      case BillingInterval.YEAR:
        next.setFullYear(next.getFullYear() + this.intervalCount);
        break;
    }
    return next;
  }

  static create(
    interval: BillingInterval,
    intervalCount: number = 1,
  ): BillingCycle {
    if (intervalCount < 1) {
      throw new Error('Interval count must be at least 1');
    }
    if (intervalCount > 12 && interval === BillingInterval.MONTH) {
      throw new Error('Monthly interval count cannot exceed 12');
    }
    if (intervalCount > 52 && interval === BillingInterval.WEEK) {
      throw new Error('Weekly interval count cannot exceed 52');
    }
    return new BillingCycle({ interval, intervalCount });
  }

  static monthly(): BillingCycle {
    return BillingCycle.create(BillingInterval.MONTH, 1);
  }

  static yearly(): BillingCycle {
    return BillingCycle.create(BillingInterval.YEAR, 1);
  }

  static weekly(): BillingCycle {
    return BillingCycle.create(BillingInterval.WEEK, 1);
  }

  protected validate(): void {
    // Validation done in static create
  }
}

interface PeriodProps {
  startDate: Date;
  endDate: Date;
}

export class Period extends ValueObject<PeriodProps> {
  get startDate(): Date {
    return this.props.startDate;
  }

  get endDate(): Date {
    return this.props.endDate;
  }

  get durationDays(): number {
    const diff = this.endDate.getTime() - this.startDate.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  isActive(date: Date = new Date()): boolean {
    return date >= this.startDate && date <= this.endDate;
  }

  hasEnded(date: Date = new Date()): boolean {
    return date > this.endDate;
  }

  overlaps(other: Period): boolean {
    return this.startDate <= other.endDate && other.startDate <= this.endDate;
  }

  static create(startDate: Date, endDate: Date): Period {
    if (startDate >= endDate) {
      throw new Error('Start date must be before end date');
    }
    return new Period({ startDate, endDate });
  }

  static fromBillingCycle(startDate: Date, billingCycle: BillingCycle): Period {
    const endDate = billingCycle.calculateNextBillingDate(startDate);
    return new Period({ startDate, endDate });
  }

  protected validate(): void {
    // Validation done in static create
  }
}

interface SubscriptionPriceProps {
  amount: number;
  currency: string;
  interval: BillingInterval;
  intervalCount: number;
}

export class SubscriptionPrice extends ValueObject<SubscriptionPriceProps> {
  get amount(): number {
    return this.props.amount;
  }

  get currency(): string {
    return this.props.currency;
  }

  get interval(): BillingInterval {
    return this.props.interval;
  }

  get intervalCount(): number {
    return this.props.intervalCount;
  }

  get amountPerMonth(): number {
    switch (this.interval) {
      case BillingInterval.DAY:
        return (this.amount * 30) / this.intervalCount;
      case BillingInterval.WEEK:
        return (this.amount * 4.33) / this.intervalCount;
      case BillingInterval.MONTH:
        return this.amount / this.intervalCount;
      case BillingInterval.YEAR:
        return this.amount / 12 / this.intervalCount;
    }
  }

  static create(
    amount: number,
    currency: string,
    interval: BillingInterval,
    intervalCount: number = 1,
  ): SubscriptionPrice {
    if (amount < 0) {
      throw new Error('Price amount cannot be negative');
    }
    if (!currency || currency.length !== 3) {
      throw new Error('Invalid currency code');
    }
    return new SubscriptionPrice({
      amount,
      currency: currency.toUpperCase(),
      interval,
      intervalCount,
    });
  }

  protected validate(): void {
    // Validation done in static create
  }
}

interface TrialPeriodProps {
  days: number;
  startDate: Date;
  endDate: Date;
}

export class TrialPeriod extends ValueObject<TrialPeriodProps> {
  get days(): number {
    return this.props.days;
  }

  get startDate(): Date {
    return this.props.startDate;
  }

  get endDate(): Date {
    return this.props.endDate;
  }

  isActive(date: Date = new Date()): boolean {
    return date >= this.startDate && date < this.endDate;
  }

  hasEnded(date: Date = new Date()): boolean {
    return date >= this.endDate;
  }

  daysRemaining(date: Date = new Date()): number {
    if (this.hasEnded(date)) return 0;
    const diff = this.endDate.getTime() - date.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  static create(days: number, startDate: Date = new Date()): TrialPeriod {
    if (days < 1) {
      throw new Error('Trial period must be at least 1 day');
    }
    if (days > 365) {
      throw new Error('Trial period cannot exceed 365 days');
    }
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + days);
    return new TrialPeriod({ days, startDate, endDate });
  }

  protected validate(): void {
    // Validation done in static create
  }
}

export interface CancellationDetails {
  reason: string;
  cancelledAt: Date;
  effectiveAt: Date;
  feedback?: string;
}

export interface PauseDetails {
  reason: string;
  pausedAt: Date;
  resumeAt?: Date;
}
