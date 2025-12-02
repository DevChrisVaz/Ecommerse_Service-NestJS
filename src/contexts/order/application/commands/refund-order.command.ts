import { BaseCommand } from '../../../../shared/application';

export class RefundOrderCommand extends BaseCommand {
  constructor(
    public readonly orderId: string,
    public readonly refundId: string,
    public readonly amount: number,
    public readonly reason: string,
  ) {
    super();
  }
}
