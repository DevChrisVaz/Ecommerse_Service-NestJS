import { BaseCommand } from '../../../../shared/application';

export class DeliverOrderCommand extends BaseCommand {
  constructor(
    public readonly orderId: string,
    public readonly signedBy?: string,
  ) {
    super();
  }
}
