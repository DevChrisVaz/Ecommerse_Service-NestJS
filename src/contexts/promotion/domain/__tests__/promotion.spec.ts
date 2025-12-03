import { Promotion } from '../entities/promotion';
import {
  DiscountValue,
  PromotionRule,
  PromotionStatus,
  RuleEvaluationContext,
} from '../value-objects';

describe('Promotion', () => {
  const defaultParams = {
    code: 'SUMMER2024',
    name: 'Summer Sale',
    description: 'Summer promotion',
    discount: DiscountValue.percentage(20),
    startDate: new Date('2024-06-01'),
    endDate: new Date('2024-08-31'),
  };

  describe('create', () => {
    it('should create a promotion in draft status', () => {
      const promotion = Promotion.create(defaultParams);

      expect(promotion.code.value).toBe('SUMMER2024');
      expect(promotion.name).toBe('Summer Sale');
      expect(promotion.status).toBe(PromotionStatus.DRAFT);
      expect(promotion.discount.type).toBe('PERCENTAGE');
      expect(promotion.discount.amount).toBe(20);
    });

    it('should generate a domain event on creation', () => {
      const promotion = Promotion.create(defaultParams);

      expect(promotion.domainEvents.length).toBe(1);
      expect(promotion.domainEvents[0].eventType).toBe('PromotionCreated');
    });

    it('should throw error if start date is after end date', () => {
      expect(() =>
        Promotion.create({
          ...defaultParams,
          startDate: new Date('2024-09-01'),
          endDate: new Date('2024-08-31'),
        }),
      ).toThrow('Start date must be before end date');
    });

    it('should create with usage limits', () => {
      const promotion = Promotion.create({
        ...defaultParams,
        totalLimit: 100,
        perCustomerLimit: 3,
      });

      expect(promotion.usageLimit.totalLimit).toBe(100);
      expect(promotion.usageLimit.perCustomerLimit).toBe(3);
    });
  });

  describe('activate', () => {
    it('should activate a draft promotion', () => {
      const promotion = Promotion.create({
        ...defaultParams,
        startDate: new Date('2020-01-01'),
        endDate: new Date('2030-12-31'),
      });
      promotion.clearDomainEvents();

      promotion.activate();

      expect(promotion.status).toBe(PromotionStatus.ACTIVE);
      expect(promotion.domainEvents.length).toBe(1);
      expect(promotion.domainEvents[0].eventType).toBe('PromotionActivated');
    });

    it('should throw error when activating expired promotion', () => {
      const promotion = Promotion.create({
        ...defaultParams,
        startDate: new Date('2020-01-01'),
        endDate: new Date('2020-12-31'),
      });

      expect(() => promotion.activate()).toThrow(
        'Cannot activate an expired promotion',
      );
    });
  });

  describe('pause', () => {
    it('should pause an active promotion', () => {
      const promotion = Promotion.create({
        ...defaultParams,
        startDate: new Date('2020-01-01'),
        endDate: new Date('2030-12-31'),
      });
      promotion.activate();
      promotion.clearDomainEvents();

      promotion.pause('Testing');

      expect(promotion.status).toBe(PromotionStatus.PAUSED);
      expect(promotion.domainEvents.length).toBe(1);
      expect(promotion.domainEvents[0].eventType).toBe('PromotionPaused');
    });

    it('should throw error when pausing non-active promotion', () => {
      const promotion = Promotion.create(defaultParams);

      expect(() => promotion.pause()).toThrow(
        'Can only pause an active promotion',
      );
    });
  });

  describe('addRule', () => {
    it('should add rules to draft promotion', () => {
      const promotion = Promotion.create(defaultParams);
      promotion.clearDomainEvents();

      promotion.addRule(PromotionRule.minimumAmount(50, 'USD'));

      expect(promotion.rules.length).toBe(1);
      expect(promotion.domainEvents.length).toBe(1);
      expect(promotion.domainEvents[0].eventType).toBe('PromotionRuleAdded');
    });

    it('should throw error when adding rules to non-draft promotion', () => {
      const promotion = Promotion.create({
        ...defaultParams,
        startDate: new Date('2020-01-01'),
        endDate: new Date('2030-12-31'),
      });
      promotion.activate();

      expect(() =>
        promotion.addRule(PromotionRule.minimumAmount(50, 'USD')),
      ).toThrow('Can only add rules to a draft promotion');
    });
  });

  describe('canBeApplied', () => {
    it('should return valid when all conditions are met', () => {
      const promotion = Promotion.create({
        ...defaultParams,
        startDate: new Date('2020-01-01'),
        endDate: new Date('2030-12-31'),
      });
      promotion.activate();

      const context: RuleEvaluationContext = {
        subtotal: 100,
        currency: 'USD',
        totalQuantity: 5,
        productIds: ['prod-1'],
        categoryIds: ['cat-1'],
        currentDate: new Date(),
      };

      const result = promotion.canBeApplied(context, 'customer-1');

      expect(result.valid).toBe(true);
    });

    it('should return invalid when promotion is not active', () => {
      const promotion = Promotion.create(defaultParams);

      const context: RuleEvaluationContext = {
        subtotal: 100,
        currency: 'USD',
        totalQuantity: 5,
        productIds: ['prod-1'],
        categoryIds: ['cat-1'],
        currentDate: new Date(),
      };

      const result = promotion.canBeApplied(context, 'customer-1');

      expect(result.valid).toBe(false);
      expect(result.reason).toBe('Promotion is not currently active');
    });

    it('should return invalid when minimum amount rule not met', () => {
      const promotion = Promotion.create({
        ...defaultParams,
        startDate: new Date('2020-01-01'),
        endDate: new Date('2030-12-31'),
      });
      promotion.addRule(PromotionRule.minimumAmount(100, 'USD'));
      promotion.activate();

      const context: RuleEvaluationContext = {
        subtotal: 50,
        currency: 'USD',
        totalQuantity: 5,
        productIds: ['prod-1'],
        categoryIds: ['cat-1'],
        currentDate: new Date(),
      };

      const result = promotion.canBeApplied(context, 'customer-1');

      expect(result.valid).toBe(false);
      expect(result.reason).toContain('Eligibility rule not met');
    });
  });

  describe('recordUsage', () => {
    it('should record usage and update counts', () => {
      const promotion = Promotion.create({
        ...defaultParams,
        startDate: new Date('2020-01-01'),
        endDate: new Date('2030-12-31'),
      });
      promotion.activate();
      promotion.clearDomainEvents();

      promotion.recordUsage('order-1', 'customer-1', 20, 'USD');

      expect(promotion.totalUsageCount).toBe(1);
      expect(promotion.getCustomerUsageCount('customer-1')).toBe(1);
      expect(promotion.domainEvents.length).toBe(1);
      expect(promotion.domainEvents[0].eventType).toBe('PromotionApplied');
    });

    it('should deplete promotion when total limit reached', () => {
      const promotion = Promotion.create({
        ...defaultParams,
        startDate: new Date('2020-01-01'),
        endDate: new Date('2030-12-31'),
        totalLimit: 1,
      });
      promotion.activate();
      promotion.clearDomainEvents();

      promotion.recordUsage('order-1', 'customer-1', 20, 'USD');

      expect(promotion.status).toBe(PromotionStatus.DEPLETED);
      expect(
        promotion.domainEvents.some(
          (e) => e.eventType === 'PromotionLimitReached',
        ),
      ).toBe(true);
    });
  });

  describe('calculateDiscount', () => {
    it('should calculate percentage discount', () => {
      const promotion = Promotion.create({
        ...defaultParams,
        discount: DiscountValue.percentage(25),
      });

      const discount = promotion.calculateDiscount(100, 'USD');

      expect(discount).toBe(25);
    });

    it('should calculate fixed amount discount', () => {
      const promotion = Promotion.create({
        ...defaultParams,
        discount: DiscountValue.fixedAmount(15, 'USD'),
      });

      const discount = promotion.calculateDiscount(100, 'USD');

      expect(discount).toBe(15);
    });

    it('should cap percentage discount at max amount', () => {
      const promotion = Promotion.create({
        ...defaultParams,
        discount: DiscountValue.percentage(50, 25),
      });

      const discount = promotion.calculateDiscount(100, 'USD');

      expect(discount).toBe(25);
    });

    it('should not exceed subtotal for fixed discount', () => {
      const promotion = Promotion.create({
        ...defaultParams,
        discount: DiscountValue.fixedAmount(50, 'USD'),
      });

      const discount = promotion.calculateDiscount(30, 'USD');

      expect(discount).toBe(30);
    });
  });
});

describe('DiscountValue', () => {
  describe('percentage', () => {
    it('should create percentage discount', () => {
      const discount = DiscountValue.percentage(20);

      expect(discount.type).toBe('PERCENTAGE');
      expect(discount.amount).toBe(20);
    });

    it('should throw for invalid percentage', () => {
      expect(() => DiscountValue.percentage(-10)).toThrow(
        'Percentage discount must be between 0 and 100',
      );
      expect(() => DiscountValue.percentage(150)).toThrow(
        'Percentage discount must be between 0 and 100',
      );
    });
  });

  describe('fixedAmount', () => {
    it('should create fixed amount discount', () => {
      const discount = DiscountValue.fixedAmount(25, 'USD');

      expect(discount.type).toBe('FIXED_AMOUNT');
      expect(discount.amount).toBe(25);
      expect(discount.currency).toBe('USD');
    });

    it('should throw for negative amount', () => {
      expect(() => DiscountValue.fixedAmount(-10, 'USD')).toThrow(
        'Fixed discount amount cannot be negative',
      );
    });
  });
});

describe('PromotionRule', () => {
  describe('minimumAmount', () => {
    it('should evaluate to true when amount is met', () => {
      const rule = PromotionRule.minimumAmount(50, 'USD');
      const context: RuleEvaluationContext = {
        subtotal: 75,
        currency: 'USD',
        totalQuantity: 1,
        productIds: [],
        categoryIds: [],
      };

      expect(rule.evaluate(context)).toBe(true);
    });

    it('should evaluate to false when amount is not met', () => {
      const rule = PromotionRule.minimumAmount(50, 'USD');
      const context: RuleEvaluationContext = {
        subtotal: 25,
        currency: 'USD',
        totalQuantity: 1,
        productIds: [],
        categoryIds: [],
      };

      expect(rule.evaluate(context)).toBe(false);
    });

    it('should evaluate to false for different currency', () => {
      const rule = PromotionRule.minimumAmount(50, 'USD');
      const context: RuleEvaluationContext = {
        subtotal: 100,
        currency: 'EUR',
        totalQuantity: 1,
        productIds: [],
        categoryIds: [],
      };

      expect(rule.evaluate(context)).toBe(false);
    });
  });

  describe('specificProducts', () => {
    it('should evaluate to true when product is in list', () => {
      const rule = PromotionRule.specificProducts(['prod-1', 'prod-2']);
      const context: RuleEvaluationContext = {
        subtotal: 100,
        currency: 'USD',
        totalQuantity: 1,
        productIds: ['prod-1'],
        categoryIds: [],
      };

      expect(rule.evaluate(context)).toBe(true);
    });

    it('should evaluate to false when product is not in list', () => {
      const rule = PromotionRule.specificProducts(['prod-1', 'prod-2']);
      const context: RuleEvaluationContext = {
        subtotal: 100,
        currency: 'USD',
        totalQuantity: 1,
        productIds: ['prod-3'],
        categoryIds: [],
      };

      expect(rule.evaluate(context)).toBe(false);
    });
  });

  describe('firstOrderOnly', () => {
    it('should evaluate to true for first order', () => {
      const rule = PromotionRule.firstOrderOnly();
      const context: RuleEvaluationContext = {
        subtotal: 100,
        currency: 'USD',
        totalQuantity: 1,
        productIds: [],
        categoryIds: [],
        isFirstOrder: true,
      };

      expect(rule.evaluate(context)).toBe(true);
    });

    it('should evaluate to false for non-first order', () => {
      const rule = PromotionRule.firstOrderOnly();
      const context: RuleEvaluationContext = {
        subtotal: 100,
        currency: 'USD',
        totalQuantity: 1,
        productIds: [],
        categoryIds: [],
        isFirstOrder: false,
      };

      expect(rule.evaluate(context)).toBe(false);
    });
  });
});
