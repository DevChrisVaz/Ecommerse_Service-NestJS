import { Identifier } from '../../../../shared/domain/identifier';

// Promotion ID
export class PromotionId extends Identifier {
  static create(value: string): PromotionId {
    return new PromotionId(value);
  }

  static generate(): PromotionId {
    return new PromotionId(Identifier.generateUUID());
  }
}

// Promotion Code value object
export class PromotionCode {
  private constructor(private readonly _value: string) {
    if (!_value || _value.length < 3 || _value.length > 50) {
      throw new Error('Promotion code must be between 3 and 50 characters');
    }
    if (!/^[A-Z0-9_-]+$/i.test(_value)) {
      throw new Error(
        'Promotion code can only contain letters, numbers, underscores, and hyphens',
      );
    }
  }

  static create(value: string): PromotionCode {
    return new PromotionCode(value.toUpperCase());
  }

  get value(): string {
    return this._value;
  }

  equals(other: PromotionCode): boolean {
    return this._value === other._value;
  }
}

// Discount types
export enum DiscountType {
  PERCENTAGE = 'PERCENTAGE',
  FIXED_AMOUNT = 'FIXED_AMOUNT',
  BOGO = 'BUY_ONE_GET_ONE',
  FREE_SHIPPING = 'FREE_SHIPPING',
}

// Discount Value
export class DiscountValue {
  private constructor(
    private readonly _type: DiscountType,
    private readonly _amount: number,
    private readonly _currency?: string,
    private readonly _maxDiscount?: number,
  ) {
    if (_type === DiscountType.PERCENTAGE) {
      if (_amount < 0 || _amount > 100) {
        throw new Error('Percentage discount must be between 0 and 100');
      }
    } else if (_type === DiscountType.FIXED_AMOUNT) {
      if (_amount < 0) {
        throw new Error('Fixed discount amount cannot be negative');
      }
      if (!_currency) {
        throw new Error('Currency is required for fixed amount discount');
      }
    }
  }

  static percentage(amount: number, maxDiscount?: number): DiscountValue {
    return new DiscountValue(
      DiscountType.PERCENTAGE,
      amount,
      undefined,
      maxDiscount,
    );
  }

  static fixedAmount(amount: number, currency: string): DiscountValue {
    return new DiscountValue(DiscountType.FIXED_AMOUNT, amount, currency);
  }

  static buyOneGetOne(): DiscountValue {
    return new DiscountValue(DiscountType.BOGO, 0);
  }

  static freeShipping(): DiscountValue {
    return new DiscountValue(DiscountType.FREE_SHIPPING, 0);
  }

  get type(): DiscountType {
    return this._type;
  }

  get amount(): number {
    return this._amount;
  }

  get currency(): string | undefined {
    return this._currency;
  }

  get maxDiscount(): number | undefined {
    return this._maxDiscount;
  }

  calculateDiscount(subtotal: number, subtotalCurrency: string): number {
    switch (this._type) {
      case DiscountType.PERCENTAGE: {
        const discount = (subtotal * this._amount) / 100;
        return this._maxDiscount
          ? Math.min(discount, this._maxDiscount)
          : discount;
      }
      case DiscountType.FIXED_AMOUNT:
        if (this._currency !== subtotalCurrency) {
          throw new Error('Currency mismatch');
        }
        return Math.min(this._amount, subtotal);
      case DiscountType.FREE_SHIPPING:
      case DiscountType.BOGO:
        return 0; // Handled separately
      default:
        return 0;
    }
  }
}

// Rule types for promotion eligibility
export enum RuleType {
  MINIMUM_AMOUNT = 'MINIMUM_AMOUNT',
  MINIMUM_QUANTITY = 'MINIMUM_QUANTITY',
  SPECIFIC_PRODUCTS = 'SPECIFIC_PRODUCTS',
  SPECIFIC_CATEGORIES = 'SPECIFIC_CATEGORIES',
  CUSTOMER_SEGMENT = 'CUSTOMER_SEGMENT',
  FIRST_ORDER = 'FIRST_ORDER',
  DATE_RANGE = 'DATE_RANGE',
}

// Promotion Rule
export class PromotionRule {
  private constructor(
    private readonly _type: RuleType,
    private readonly _value: unknown,
  ) {}

  static minimumAmount(amount: number, currency: string): PromotionRule {
    return new PromotionRule(RuleType.MINIMUM_AMOUNT, { amount, currency });
  }

  static minimumQuantity(quantity: number): PromotionRule {
    return new PromotionRule(RuleType.MINIMUM_QUANTITY, quantity);
  }

  static specificProducts(productIds: string[]): PromotionRule {
    return new PromotionRule(RuleType.SPECIFIC_PRODUCTS, productIds);
  }

  static specificCategories(categoryIds: string[]): PromotionRule {
    return new PromotionRule(RuleType.SPECIFIC_CATEGORIES, categoryIds);
  }

  static customerSegment(segmentIds: string[]): PromotionRule {
    return new PromotionRule(RuleType.CUSTOMER_SEGMENT, segmentIds);
  }

  static firstOrderOnly(): PromotionRule {
    return new PromotionRule(RuleType.FIRST_ORDER, true);
  }

  static dateRange(startDate: Date, endDate: Date): PromotionRule {
    return new PromotionRule(RuleType.DATE_RANGE, { startDate, endDate });
  }

  get type(): RuleType {
    return this._type;
  }

  get value(): unknown {
    return this._value;
  }

  evaluate(context: RuleEvaluationContext): boolean {
    switch (this._type) {
      case RuleType.MINIMUM_AMOUNT: {
        const { amount, currency } = this._value as {
          amount: number;
          currency: string;
        };
        return context.subtotal >= amount && context.currency === currency;
      }
      case RuleType.MINIMUM_QUANTITY:
        return context.totalQuantity >= (this._value as number);
      case RuleType.SPECIFIC_PRODUCTS: {
        const productIds = this._value as string[];
        return context.productIds.some((id) => productIds.includes(id));
      }
      case RuleType.SPECIFIC_CATEGORIES: {
        const categoryIds = this._value as string[];
        return context.categoryIds.some((id) => categoryIds.includes(id));
      }
      case RuleType.CUSTOMER_SEGMENT: {
        const segmentIds = this._value as string[];
        return (
          context.customerSegmentIds?.some((id) => segmentIds.includes(id)) ??
          false
        );
      }
      case RuleType.FIRST_ORDER:
        return context.isFirstOrder ?? false;
      case RuleType.DATE_RANGE: {
        const { startDate, endDate } = this._value as {
          startDate: Date;
          endDate: Date;
        };
        const now = context.currentDate ?? new Date();
        return now >= startDate && now <= endDate;
      }
      default:
        return false;
    }
  }
}

export interface RuleEvaluationContext {
  subtotal: number;
  currency: string;
  totalQuantity: number;
  productIds: string[];
  categoryIds: string[];
  customerSegmentIds?: string[];
  isFirstOrder?: boolean;
  currentDate?: Date;
}

// Usage Limit
export class UsageLimit {
  private constructor(
    private readonly _totalLimit: number | null,
    private readonly _perCustomerLimit: number | null,
  ) {
    if (_totalLimit !== null && _totalLimit < 1) {
      throw new Error('Total usage limit must be at least 1');
    }
    if (_perCustomerLimit !== null && _perCustomerLimit < 1) {
      throw new Error('Per customer limit must be at least 1');
    }
  }

  static create(totalLimit?: number, perCustomerLimit?: number): UsageLimit {
    return new UsageLimit(totalLimit ?? null, perCustomerLimit ?? null);
  }

  static unlimited(): UsageLimit {
    return new UsageLimit(null, null);
  }

  get totalLimit(): number | null {
    return this._totalLimit;
  }

  get perCustomerLimit(): number | null {
    return this._perCustomerLimit;
  }

  hasReachedTotalLimit(currentUsage: number): boolean {
    return this._totalLimit !== null && currentUsage >= this._totalLimit;
  }

  hasReachedCustomerLimit(customerUsage: number): boolean {
    return (
      this._perCustomerLimit !== null && customerUsage >= this._perCustomerLimit
    );
  }
}

// Promotion Status
export enum PromotionStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  PAUSED = 'PAUSED',
  EXPIRED = 'EXPIRED',
  DEPLETED = 'DEPLETED',
}
