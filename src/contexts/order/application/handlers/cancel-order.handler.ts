import {
  CommandHandlerFor,
  ICommandHandler,
} from '../../../../shared/application';
import { OrderRepository } from '../../domain/repositories/order.repository';
import { OrderId } from '../../domain/value-objects';
import { CancelOrderCommand } from '../commands/cancel-order.command';
import { NotFoundError } from '../../../../shared/domain/errors';

@CommandHandlerFor(CancelOrderCommand)
export class CancelOrderHandler implements ICommandHandler<
  CancelOrderCommand,
  void
> {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(command: CancelOrderCommand): Promise<void> {
    const orderId = OrderId.create(command.orderId);
    const order = await this.orderRepository.findById(orderId);

    if (!order) {
      throw new NotFoundError('Order', command.orderId);
    }

    order.cancel(command.reason, command.cancelledBy);
    await this.orderRepository.save(order);
  }
}
