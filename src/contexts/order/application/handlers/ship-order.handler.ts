import {
  CommandHandlerFor,
  ICommandHandler,
} from '../../../../shared/application';
import { OrderRepository } from '../../domain/repositories/order.repository';
import { OrderId } from '../../domain/value-objects';
import { ShipOrderCommand } from '../commands/ship-order.command';
import { NotFoundError } from '../../../../shared/domain/errors';

@CommandHandlerFor(ShipOrderCommand)
export class ShipOrderHandler implements ICommandHandler<
  ShipOrderCommand,
  void
> {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(command: ShipOrderCommand): Promise<void> {
    const orderId = OrderId.create(command.orderId);
    const order = await this.orderRepository.findById(orderId);

    if (!order) {
      throw new NotFoundError('Order', command.orderId);
    }

    order.startProcessing();
    order.ship({
      trackingNumber: command.trackingNumber,
      carrier: command.carrier,
      estimatedDeliveryDate: command.estimatedDeliveryDate
        ? new Date(command.estimatedDeliveryDate)
        : undefined,
    });

    await this.orderRepository.save(order);
  }
}
