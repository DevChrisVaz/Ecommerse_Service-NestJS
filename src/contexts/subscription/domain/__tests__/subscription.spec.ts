import { Subscription } from '../entities/subscription';
import { SubscriptionItem } from '../entities/subscription-item';
import {
  SubscriptionStatus,
  BillingCycle,
  BillingInterval,
  SubscriptionPrice,
  TrialPeriod,
  Period,
} from '../value-objects';
import { SubscriptionBillingService } from '../services';

describe('Subscription', () => {
  const defaultParams = {
    customerId: 'customer-123',
    planId: 'plan-pro',
    planName: 'Pro Plan',
    billingCycle: BillingCycle.monthly(),
    price: SubscriptionPrice.create(29.99, 'USD', BillingInterval.MONTH, 1),
  };

  describe('create', () => {
    it('should create a subscription without trial in active status', () => {
      const subscription = Subscription.create(defaultParams);

      expect(subscription.customerId).toBe('customer-123');
      expect(subscription.planId).toBe('plan-pro');
      expect(subscription.status).toBe(SubscriptionStatus.ACTIVE);
      expect(subscription.trial).toBeUndefined();
      expect(subscription.currentPeriod).toBeDefined();
    });

    it('should create a subscription with trial in trialing status', () => {
      const subscription = Subscription.create({
        ...defaultParams,
        trialDays: 14,
      });

      expect(subscription.status).toBe(SubscriptionStatus.TRIALING);
      expect(subscription.trial).toBeDefined();
      expect(subscription.trial?.days).toBe(14);
    });

    it('should generate domain event on creation', () => {
      const subscription = Subscription.create(defaultParams);

      expect(subscription.domainEvents.length).toBe(1);
      expect(subscription.domainEvents[0].eventType).toBe(
        'SubscriptionCreated',
      );
    });
  });

  describe('activate', () => {
    it('should activate a trialing subscription', () => {
      const subscription = Subscription.create({
        ...defaultParams,
        trialDays: 7,
      });
      subscription.clearDomainEvents();

      subscription.activate();

      expect(subscription.status).toBe(SubscriptionStatus.ACTIVE);
      expect(subscription.currentPeriod).toBeDefined();
      expect(subscription.domainEvents.length).toBe(1);
      expect(subscription.domainEvents[0].eventType).toBe(
        'SubscriptionActivated',
      );
    });

    it('should not throw when already active', () => {
      const subscription = Subscription.create(defaultParams);

      expect(() => subscription.activate()).not.toThrow();
    });
  });

  describe('renew', () => {
    it('should renew an active subscription', () => {
      const subscription = Subscription.create(defaultParams);
      subscription.clearDomainEvents();

      subscription.renew('INV-123');

      expect(subscription.status).toBe(SubscriptionStatus.ACTIVE);
      expect(subscription.domainEvents.length).toBe(1);
      expect(subscription.domainEvents[0].eventType).toBe(
        'SubscriptionRenewed',
      );
    });

    it('should throw when renewing cancelled subscription', () => {
      const subscription = Subscription.create(defaultParams);
      subscription.cancel('No longer needed', false);

      expect(() => subscription.renew('INV-123')).toThrow(
        'Cannot renew subscription in CANCELLED status',
      );
    });
  });

  describe('pause', () => {
    it('should pause an active subscription', () => {
      const subscription = Subscription.create(defaultParams);
      subscription.clearDomainEvents();

      subscription.pause('Customer request');

      expect(subscription.status).toBe(SubscriptionStatus.PAUSED);
      expect(subscription.pauseDetails?.reason).toBe('Customer request');
      expect(subscription.domainEvents.length).toBe(1);
      expect(subscription.domainEvents[0].eventType).toBe('SubscriptionPaused');
    });

    it('should throw when pausing cancelled subscription', () => {
      const subscription = Subscription.create(defaultParams);
      subscription.cancel('Done', false);

      expect(() => subscription.pause('Pause request')).toThrow(
        'Cannot pause subscription in CANCELLED status',
      );
    });
  });

  describe('resume', () => {
    it('should resume a paused subscription', () => {
      const subscription = Subscription.create(defaultParams);
      subscription.pause('Vacation');
      subscription.clearDomainEvents();

      subscription.resume();

      expect(subscription.status).toBe(SubscriptionStatus.ACTIVE);
      expect(subscription.pauseDetails).toBeUndefined();
      expect(subscription.domainEvents.length).toBe(1);
      expect(subscription.domainEvents[0].eventType).toBe(
        'SubscriptionResumed',
      );
    });

    it('should throw when resuming non-paused subscription', () => {
      const subscription = Subscription.create(defaultParams);

      expect(() => subscription.resume()).toThrow(
        'Can only resume a paused subscription',
      );
    });
  });

  describe('cancel', () => {
    it('should cancel an active subscription at period end', () => {
      const subscription = Subscription.create(defaultParams);
      subscription.clearDomainEvents();

      subscription.cancel('Moving to competitor', true, 'Price too high');

      expect(subscription.cancellation).toBeDefined();
      expect(subscription.cancellation?.reason).toBe('Moving to competitor');
      expect(subscription.cancellation?.feedback).toBe('Price too high');
      // Status should remain active until period end
      expect(subscription.status).toBe(SubscriptionStatus.ACTIVE);
    });

    it('should cancel immediately when cancelAtPeriodEnd is false', () => {
      const subscription = Subscription.create(defaultParams);

      subscription.cancel('Immediate cancel', false);

      expect(subscription.status).toBe(SubscriptionStatus.CANCELLED);
    });
  });

  describe('recordPaymentFailure', () => {
    it('should record payment failure and set to past due', () => {
      const subscription = Subscription.create(defaultParams);
      subscription.clearDomainEvents();

      subscription.recordPaymentFailure('DECLINED', 'Card declined');

      expect(subscription.status).toBe(SubscriptionStatus.PAST_DUE);
      expect(subscription.paymentRetryCount).toBe(1);
      expect(subscription.domainEvents.length).toBe(1);
      expect(subscription.domainEvents[0].eventType).toBe(
        'SubscriptionPaymentFailed',
      );
    });

    it('should increment retry count on subsequent failures', () => {
      const subscription = Subscription.create(defaultParams);

      subscription.recordPaymentFailure('DECLINED', 'Card declined');
      subscription.recordPaymentFailure('DECLINED', 'Card declined');
      subscription.recordPaymentFailure('DECLINED', 'Card declined');

      expect(subscription.paymentRetryCount).toBe(3);
    });
  });

  describe('addItem', () => {
    it('should add item to subscription', () => {
      const subscription = Subscription.create(defaultParams);
      subscription.clearDomainEvents();

      const item = subscription.addItem({
        productId: 'prod-1',
        name: 'Extra Feature',
        quantity: 1,
        unitPrice: 9.99,
        currency: 'USD',
      });

      expect(subscription.items.length).toBe(1);
      expect(item.productId).toBe('prod-1');
      expect(subscription.domainEvents.length).toBe(1);
      expect(subscription.domainEvents[0].eventType).toBe(
        'SubscriptionItemAdded',
      );
    });

    it('should throw when adding to cancelled subscription', () => {
      const subscription = Subscription.create(defaultParams);
      subscription.cancel('Done', false);

      expect(() =>
        subscription.addItem({
          productId: 'prod-1',
          name: 'Extra',
          quantity: 1,
          unitPrice: 9.99,
          currency: 'USD',
        }),
      ).toThrow('Cannot add items to subscription in CANCELLED status');
    });
  });

  describe('totalAmount', () => {
    it('should calculate total from items', () => {
      const subscription = Subscription.create(defaultParams);

      subscription.addItem({
        productId: 'prod-1',
        name: 'Item 1',
        quantity: 2,
        unitPrice: 10,
        currency: 'USD',
      });
      subscription.addItem({
        productId: 'prod-2',
        name: 'Item 2',
        quantity: 1,
        unitPrice: 15,
        currency: 'USD',
      });

      expect(subscription.totalAmount).toBe(35); // 2*10 + 1*15
    });

    it('should return price amount when no items', () => {
      const subscription = Subscription.create(defaultParams);

      expect(subscription.totalAmount).toBe(29.99);
    });
  });
});

describe('BillingCycle', () => {
  describe('create', () => {
    it('should create monthly billing cycle', () => {
      const cycle = BillingCycle.monthly();

      expect(cycle.interval).toBe(BillingInterval.MONTH);
      expect(cycle.intervalCount).toBe(1);
      expect(cycle.displayName).toBe('Monthly');
    });

    it('should create yearly billing cycle', () => {
      const cycle = BillingCycle.yearly();

      expect(cycle.interval).toBe(BillingInterval.YEAR);
      expect(cycle.displayName).toBe('Yearly');
    });

    it('should create custom billing cycle', () => {
      const cycle = BillingCycle.create(BillingInterval.MONTH, 3);

      expect(cycle.displayName).toBe('Every 3 months');
    });

    it('should throw for invalid interval count', () => {
      expect(() => BillingCycle.create(BillingInterval.MONTH, 0)).toThrow(
        'Interval count must be at least 1',
      );
    });
  });

  describe('calculateNextBillingDate', () => {
    it('should calculate next billing date for monthly', () => {
      const cycle = BillingCycle.monthly();
      const start = new Date(2024, 0, 15); // Jan 15, 2024

      const next = cycle.calculateNextBillingDate(start);

      expect(next.getMonth()).toBe(1); // February
      expect(next.getDate()).toBe(15);
    });

    it('should calculate next billing date for yearly', () => {
      const cycle = BillingCycle.yearly();
      const start = new Date(2024, 0, 15); // Jan 15, 2024

      const next = cycle.calculateNextBillingDate(start);

      expect(next.getFullYear()).toBe(2025);
      expect(next.getMonth()).toBe(0);
      expect(next.getDate()).toBe(15);
    });

    it('should calculate next billing date for weekly', () => {
      const cycle = BillingCycle.weekly();
      const start = new Date(2024, 0, 15); // Jan 15, 2024

      const next = cycle.calculateNextBillingDate(start);

      expect(next.getDate()).toBe(22); // 7 days later
    });
  });
});

describe('TrialPeriod', () => {
  describe('create', () => {
    it('should create trial period', () => {
      const trial = TrialPeriod.create(14);

      expect(trial.days).toBe(14);
      expect(trial.startDate).toBeDefined();
      expect(trial.endDate).toBeDefined();
    });

    it('should throw for invalid trial days', () => {
      expect(() => TrialPeriod.create(0)).toThrow(
        'Trial period must be at least 1 day',
      );
      expect(() => TrialPeriod.create(400)).toThrow(
        'Trial period cannot exceed 365 days',
      );
    });
  });

  describe('daysRemaining', () => {
    it('should calculate days remaining', () => {
      const startDate = new Date();
      const trial = TrialPeriod.create(14, startDate);

      const midpoint = new Date(startDate);
      midpoint.setDate(midpoint.getDate() + 7);

      expect(trial.daysRemaining(midpoint)).toBe(7);
    });

    it('should return 0 when trial has ended', () => {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - 20);
      const trial = TrialPeriod.create(14, startDate);

      expect(trial.daysRemaining()).toBe(0);
    });
  });
});

describe('Period', () => {
  describe('create', () => {
    it('should create period', () => {
      const start = new Date('2024-01-01');
      const end = new Date('2024-01-31');
      const period = Period.create(start, end);

      expect(period.startDate).toEqual(start);
      expect(period.endDate).toEqual(end);
      expect(period.durationDays).toBe(30);
    });

    it('should throw when start is after end', () => {
      const start = new Date('2024-02-01');
      const end = new Date('2024-01-01');

      expect(() => Period.create(start, end)).toThrow(
        'Start date must be before end date',
      );
    });
  });

  describe('isActive', () => {
    it('should return true when date is within period', () => {
      const start = new Date('2024-01-01');
      const end = new Date('2024-01-31');
      const period = Period.create(start, end);

      const midDate = new Date('2024-01-15');
      expect(period.isActive(midDate)).toBe(true);
    });

    it('should return false when date is outside period', () => {
      const start = new Date('2024-01-01');
      const end = new Date('2024-01-31');
      const period = Period.create(start, end);

      const afterDate = new Date('2024-02-15');
      expect(period.isActive(afterDate)).toBe(false);
    });
  });
});

describe('SubscriptionPrice', () => {
  it('should create subscription price', () => {
    const price = SubscriptionPrice.create(
      29.99,
      'USD',
      BillingInterval.MONTH,
      1,
    );

    expect(price.amount).toBe(29.99);
    expect(price.currency).toBe('USD');
    expect(price.amountPerMonth).toBeCloseTo(29.99, 2);
  });

  it('should calculate monthly equivalent for yearly price', () => {
    const price = SubscriptionPrice.create(299, 'USD', BillingInterval.YEAR, 1);

    expect(price.amountPerMonth).toBeCloseTo(24.92, 2);
  });

  it('should throw for negative amount', () => {
    expect(() =>
      SubscriptionPrice.create(-10, 'USD', BillingInterval.MONTH, 1),
    ).toThrow('Price amount cannot be negative');
  });
});

describe('SubscriptionItem', () => {
  it('should create subscription item', () => {
    const item = SubscriptionItem.create({
      productId: 'prod-1',
      name: 'Feature Pack',
      quantity: 2,
      unitPrice: 19.99,
      currency: 'USD',
    });

    expect(item.productId).toBe('prod-1');
    expect(item.name).toBe('Feature Pack');
    expect(item.quantity).toBe(2);
    expect(item.totalPrice).toBeCloseTo(39.98, 2);
  });

  it('should throw for invalid quantity', () => {
    expect(() =>
      SubscriptionItem.create({
        productId: 'prod-1',
        name: 'Item',
        quantity: 0,
        unitPrice: 10,
        currency: 'USD',
      }),
    ).toThrow('Quantity must be at least 1');
  });

  it('should update quantity', () => {
    const item = SubscriptionItem.create({
      productId: 'prod-1',
      name: 'Item',
      quantity: 1,
      unitPrice: 10,
      currency: 'USD',
    });

    item.updateQuantity(5);

    expect(item.quantity).toBe(5);
    expect(item.totalPrice).toBe(50);
  });
});

describe('SubscriptionBillingService', () => {
  let service: SubscriptionBillingService;

  beforeEach(() => {
    service = new SubscriptionBillingService();
  });

  describe('shouldRenew', () => {
    it('should return true when billing date has passed', () => {
      const subscription = Subscription.create({
        customerId: 'cust-1',
        planId: 'plan-1',
        planName: 'Pro',
        billingCycle: BillingCycle.monthly(),
        price: SubscriptionPrice.create(10, 'USD', BillingInterval.MONTH, 1),
      });

      // Set next billing date to past
      const futureDate = new Date();
      futureDate.setMonth(futureDate.getMonth() + 2);

      expect(service.shouldRenew(subscription, futureDate)).toBe(true);
    });

    it('should return false for non-active subscription', () => {
      const subscription = Subscription.create({
        customerId: 'cust-1',
        planId: 'plan-1',
        planName: 'Pro',
        billingCycle: BillingCycle.monthly(),
        price: SubscriptionPrice.create(10, 'USD', BillingInterval.MONTH, 1),
      });
      subscription.pause('Testing');

      expect(service.shouldRenew(subscription)).toBe(false);
    });
  });

  describe('calculateProration', () => {
    it('should calculate proration amount', () => {
      const subscription = Subscription.create({
        customerId: 'cust-1',
        planId: 'plan-1',
        planName: 'Pro',
        billingCycle: BillingCycle.monthly(),
        price: SubscriptionPrice.create(30, 'USD', BillingInterval.MONTH, 1),
      });

      const result = service.calculateProration(subscription, 60);

      expect(result.currency).toBe('USD');
      expect(result.totalDays).toBeGreaterThan(0);
    });
  });

  describe('generateInvoiceId', () => {
    it('should generate unique invoice IDs', () => {
      const id1 = service.generateInvoiceId();
      const id2 = service.generateInvoiceId();

      expect(id1).not.toBe(id2);
      expect(id1).toMatch(/^INV-/);
    });
  });
});
