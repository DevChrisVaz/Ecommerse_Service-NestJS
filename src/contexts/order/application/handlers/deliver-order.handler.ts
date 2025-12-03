import {
  CommandHandlerFor,
  ICommandHandler,
} from '../../../../shared/application';
import { OrderRepository } from '../../domain/repositories/order.repository';
import { OrderId } from '../../domain/value-objects';
import { DeliverOrderCommand } from '../commands/deliver-order.command';
import { NotFoundError } from '../../../../shared/domain/errors';

@CommandHandlerFor(DeliverOrderCommand)
export class DeliverOrderHandler implements ICommandHandler<
  DeliverOrderCommand,
  void
> {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(command: DeliverOrderCommand): Promise<void> {
    const orderId = OrderId.create(command.orderId);
    const order = await this.orderRepository.findById(orderId);

    if (!order) {
      throw new NotFoundError('Order', command.orderId);
    }

    order.deliver(command.signedBy);
    await this.orderRepository.save(order);
  }
}
