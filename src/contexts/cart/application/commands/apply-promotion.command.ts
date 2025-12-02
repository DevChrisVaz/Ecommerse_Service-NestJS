import { BaseCommand } from '../../../../shared/application';

export class ApplyPromotionCommand extends BaseCommand {
  constructor(
    public readonly cartId: string,
    public readonly promotionId: string,
    public readonly discountAmount: number,
  ) {
    super();
  }
}
