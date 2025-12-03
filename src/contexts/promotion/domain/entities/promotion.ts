import { AggregateRoot } from '../../../../shared/domain/aggregate-root';
import {
  PromotionId,
  PromotionCode,
  DiscountValue,
  PromotionRule,
  UsageLimit,
  PromotionStatus,
  RuleEvaluationContext,
} from '../value-objects';
import {
  PromotionCreatedEvent,
  PromotionActivatedEvent,
  PromotionPausedEvent,
  PromotionExpiredEvent,
  PromotionAppliedEvent,
  PromotionLimitReachedEvent,
  PromotionRuleAddedEvent,
  PromotionUpdatedEvent,
} from '../events';

interface PromotionUsage {
  orderId: string;
  customerId: string;
  discountAmount: number;
  currency: string;
  appliedAt: Date;
}

interface PromotionProps {
  code: PromotionCode;
  name: string;
  description: string;
  discount: DiscountValue;
  rules: PromotionRule[];
  usageLimit: UsageLimit;
  status: PromotionStatus;
  startDate: Date;
  endDate: Date;
  stackable: boolean;
  priority: number;
  usages: PromotionUsage[];
  customerUsageCount: Map<string, number>;
  createdAt: Date;
  updatedAt: Date;
}

export class Promotion extends AggregateRoot<PromotionId> {
  private _code: PromotionCode;
  private _name: string;
  private _description: string;
  private _discount: DiscountValue;
  private _rules: PromotionRule[];
  private _usageLimit: UsageLimit;
  private _status: PromotionStatus;
  private _startDate: Date;
  private _endDate: Date;
  private _stackable: boolean;
  private _priority: number;
  private _usages: PromotionUsage[];
  private _customerUsageCount: Map<string, number>;
  private _createdAt: Date;
  private _updatedAt: Date;

  private constructor(id: PromotionId, props: PromotionProps) {
    super(id);
    this._code = props.code;
    this._name = props.name;
    this._description = props.description;
    this._discount = props.discount;
    this._rules = props.rules;
    this._usageLimit = props.usageLimit;
    this._status = props.status;
    this._startDate = props.startDate;
    this._endDate = props.endDate;
    this._stackable = props.stackable;
    this._priority = props.priority;
    this._usages = props.usages;
    this._customerUsageCount = props.customerUsageCount;
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
  }

  static create(params: {
    id?: PromotionId;
    code: string;
    name: string;
    description?: string;
    discount: DiscountValue;
    startDate: Date;
    endDate: Date;
    totalLimit?: number;
    perCustomerLimit?: number;
    stackable?: boolean;
    priority?: number;
  }): Promotion {
    const now = new Date();
    const id = params.id ?? PromotionId.generate();
    const code = PromotionCode.create(params.code);
    const usageLimit = UsageLimit.create(
      params.totalLimit,
      params.perCustomerLimit,
    );

    if (params.startDate >= params.endDate) {
      throw new Error('Start date must be before end date');
    }

    const promotion = new Promotion(id, {
      code,
      name: params.name,
      description: params.description ?? '',
      discount: params.discount,
      rules: [],
      usageLimit,
      status: PromotionStatus.DRAFT,
      startDate: params.startDate,
      endDate: params.endDate,
      stackable: params.stackable ?? false,
      priority: params.priority ?? 0,
      usages: [],
      customerUsageCount: new Map(),
      createdAt: now,
      updatedAt: now,
    });

    promotion.addDomainEvent(
      new PromotionCreatedEvent(
        id.value,
        code.value,
        params.name,
        params.discount.type,
        params.discount.amount,
        params.discount.currency,
        params.startDate,
        params.endDate,
        usageLimit.totalLimit,
        usageLimit.perCustomerLimit,
      ),
    );

    return promotion;
  }

  static reconstitute(id: PromotionId, props: PromotionProps): Promotion {
    return new Promotion(id, props);
  }

  // Getters
  get code(): PromotionCode {
    return this._code;
  }
  get name(): string {
    return this._name;
  }
  get description(): string {
    return this._description;
  }
  get discount(): DiscountValue {
    return this._discount;
  }
  get rules(): PromotionRule[] {
    return [...this._rules];
  }
  get usageLimit(): UsageLimit {
    return this._usageLimit;
  }
  get status(): PromotionStatus {
    return this._status;
  }
  get startDate(): Date {
    return this._startDate;
  }
  get endDate(): Date {
    return this._endDate;
  }
  get stackable(): boolean {
    return this._stackable;
  }
  get priority(): number {
    return this._priority;
  }
  get totalUsageCount(): number {
    return this._usages.length;
  }
  get createdAt(): Date {
    return this._createdAt;
  }
  get updatedAt(): Date {
    return this._updatedAt;
  }

  // Commands
  activate(): void {
    if (this._status === PromotionStatus.ACTIVE) {
      return;
    }
    if (
      this._status === PromotionStatus.EXPIRED ||
      this._status === PromotionStatus.DEPLETED
    ) {
      throw new Error(
        `Cannot activate a ${this._status.toLowerCase()} promotion`,
      );
    }

    const now = new Date();
    if (now > this._endDate) {
      throw new Error('Cannot activate an expired promotion');
    }

    this._status = PromotionStatus.ACTIVE;
    this._updatedAt = now;
    this.addDomainEvent(new PromotionActivatedEvent(this.id.value));
  }

  pause(reason?: string): void {
    if (this._status !== PromotionStatus.ACTIVE) {
      throw new Error('Can only pause an active promotion');
    }

    this._status = PromotionStatus.PAUSED;
    this._updatedAt = new Date();
    this.addDomainEvent(new PromotionPausedEvent(this.id.value, reason));
  }

  expire(): void {
    if (this._status === PromotionStatus.EXPIRED) {
      return;
    }

    this._status = PromotionStatus.EXPIRED;
    this._updatedAt = new Date();
    this.addDomainEvent(new PromotionExpiredEvent(this.id.value));
  }

  addRule(rule: PromotionRule): void {
    if (this._status !== PromotionStatus.DRAFT) {
      throw new Error('Can only add rules to a draft promotion');
    }

    this._rules.push(rule);
    this._updatedAt = new Date();
    this.addDomainEvent(
      new PromotionRuleAddedEvent(this.id.value, rule.type, rule.value),
    );
  }

  updateDetails(params: {
    name?: string;
    description?: string;
    priority?: number;
  }): void {
    const changes: Record<string, unknown> = {};

    if (params.name !== undefined && params.name !== this._name) {
      this._name = params.name;
      changes.name = params.name;
    }
    if (
      params.description !== undefined &&
      params.description !== this._description
    ) {
      this._description = params.description;
      changes.description = params.description;
    }
    if (params.priority !== undefined && params.priority !== this._priority) {
      this._priority = params.priority;
      changes.priority = params.priority;
    }

    if (Object.keys(changes).length > 0) {
      this._updatedAt = new Date();
      this.addDomainEvent(new PromotionUpdatedEvent(this.id.value, changes));
    }
  }

  // Validation methods
  isValidAt(date: Date = new Date()): boolean {
    return (
      this._status === PromotionStatus.ACTIVE &&
      date >= this._startDate &&
      date <= this._endDate
    );
  }

  canBeApplied(
    context: RuleEvaluationContext,
    customerId: string,
  ): { valid: boolean; reason?: string } {
    // Check status
    if (!this.isValidAt(context.currentDate)) {
      return { valid: false, reason: 'Promotion is not currently active' };
    }

    // Check total usage limit
    if (this._usageLimit.hasReachedTotalLimit(this._usages.length)) {
      return {
        valid: false,
        reason: 'Promotion has reached its total usage limit',
      };
    }

    // Check per-customer usage limit
    const customerUsage = this._customerUsageCount.get(customerId) ?? 0;
    if (this._usageLimit.hasReachedCustomerLimit(customerUsage)) {
      return {
        valid: false,
        reason: 'You have reached the maximum usage for this promotion',
      };
    }

    // Check all rules
    for (const rule of this._rules) {
      if (!rule.evaluate(context)) {
        return {
          valid: false,
          reason: `Eligibility rule not met: ${rule.type}`,
        };
      }
    }

    return { valid: true };
  }

  calculateDiscount(subtotal: number, currency: string): number {
    return this._discount.calculateDiscount(subtotal, currency);
  }

  // Record usage
  recordUsage(
    orderId: string,
    customerId: string,
    discountAmount: number,
    currency: string,
  ): void {
    if (!this.isValidAt()) {
      throw new Error('Cannot record usage for inactive promotion');
    }

    const usage: PromotionUsage = {
      orderId,
      customerId,
      discountAmount,
      currency,
      appliedAt: new Date(),
    };

    this._usages.push(usage);
    const currentCustomerUsage = this._customerUsageCount.get(customerId) ?? 0;
    this._customerUsageCount.set(customerId, currentCustomerUsage + 1);
    this._updatedAt = new Date();

    this.addDomainEvent(
      new PromotionAppliedEvent(
        this.id.value,
        orderId,
        customerId,
        discountAmount,
        currency,
      ),
    );

    // Check if limits are now reached
    if (this._usageLimit.hasReachedTotalLimit(this._usages.length)) {
      this._status = PromotionStatus.DEPLETED;
      this.addDomainEvent(
        new PromotionLimitReachedEvent(this.id.value, 'total'),
      );
    } else if (
      this._usageLimit.hasReachedCustomerLimit(currentCustomerUsage + 1)
    ) {
      this.addDomainEvent(
        new PromotionLimitReachedEvent(
          this.id.value,
          'per_customer',
          customerId,
        ),
      );
    }
  }

  getCustomerUsageCount(customerId: string): number {
    return this._customerUsageCount.get(customerId) ?? 0;
  }
}
