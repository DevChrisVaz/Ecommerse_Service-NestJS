import { BaseCommand } from '../../../../shared/application';

export class RecordPaymentCommand extends BaseCommand {
  constructor(
    public readonly orderId: string,
    public readonly paymentId: string,
    public readonly amount: number,
    public readonly currency: string,
    public readonly paymentMethod: string,
  ) {
    super();
  }
}
