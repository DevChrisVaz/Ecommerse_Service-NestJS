import {
  CommandHandlerFor,
  ICommandHandler,
} from '../../../../shared/application';
import { OrderRepository } from '../../domain/repositories/order.repository';
import { OrderId } from '../../domain/value-objects';
import { ConfirmOrderCommand } from '../commands/confirm-order.command';
import { NotFoundError } from '../../../../shared/domain/errors';

@CommandHandlerFor(ConfirmOrderCommand)
export class ConfirmOrderHandler implements ICommandHandler<
  ConfirmOrderCommand,
  void
> {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(command: ConfirmOrderCommand): Promise<void> {
    const orderId = OrderId.create(command.orderId);
    const order = await this.orderRepository.findById(orderId);

    if (!order) {
      throw new NotFoundError('Order', command.orderId);
    }

    order.confirm();
    await this.orderRepository.save(order);
  }
}
