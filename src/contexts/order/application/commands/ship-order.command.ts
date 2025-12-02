import { BaseCommand } from '../../../../shared/application';

export class ShipOrderCommand extends BaseCommand {
  constructor(
    public readonly orderId: string,
    public readonly trackingNumber: string,
    public readonly carrier: string,
    public readonly estimatedDeliveryDate?: string,
  ) {
    super();
  }
}
