import { BaseCommand } from '../../../../shared/application';

export class CancelOrderCommand extends BaseCommand {
  constructor(
    public readonly orderId: string,
    public readonly reason: string,
    public readonly cancelledBy: string,
  ) {
    super();
  }
}
