import { BaseCommand } from '../../../../shared/application';
import { DiscountType, RuleType } from '../../domain/value-objects';

export interface PromotionRuleInput {
  type: RuleType;
  value: unknown;
}

export class CreatePromotionCommand extends BaseCommand {
  constructor(
    public readonly code: string,
    public readonly name: string,
    public readonly description: string,
    public readonly discountType: DiscountType,
    public readonly discountAmount: number,
    public readonly discountCurrency: string | undefined,
    public readonly discountMaxAmount: number | undefined,
    public readonly startDate: Date,
    public readonly endDate: Date,
    public readonly totalLimit?: number,
    public readonly perCustomerLimit?: number,
    public readonly stackable?: boolean,
    public readonly priority?: number,
    public readonly rules?: PromotionRuleInput[],
  ) {
    super();
  }
}

export class ActivatePromotionCommand extends BaseCommand {
  constructor(public readonly promotionId: string) {
    super();
  }
}

export class PausePromotionCommand extends BaseCommand {
  constructor(
    public readonly promotionId: string,
    public readonly reason?: string,
  ) {
    super();
  }
}

export class RecordPromotionUsageCommand extends BaseCommand {
  constructor(
    public readonly promotionId: string,
    public readonly orderId: string,
    public readonly customerId: string,
    public readonly discountAmount: number,
    public readonly currency: string,
  ) {
    super();
  }
}

export class UpdatePromotionCommand extends BaseCommand {
  constructor(
    public readonly promotionId: string,
    public readonly name?: string,
    public readonly description?: string,
    public readonly priority?: number,
  ) {
    super();
  }
}

export class AddPromotionRuleCommand extends BaseCommand {
  constructor(
    public readonly promotionId: string,
    public readonly rule: PromotionRuleInput,
  ) {
    super();
  }
}

export class DeletePromotionCommand extends BaseCommand {
  constructor(public readonly promotionId: string) {
    super();
  }
}
