import {
  CommandHandlerFor,
  ICommandHandler,
} from '../../../../shared/application';
import { OrderRepository } from '../../domain/repositories/order.repository';
import { OrderId } from '../../domain/value-objects';
import { RefundOrderCommand } from '../commands/refund-order.command';
import { NotFoundError } from '../../../../shared/domain/errors';

@CommandHandlerFor(RefundOrderCommand)
export class RefundOrderHandler implements ICommandHandler<
  RefundOrderCommand,
  void
> {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(command: RefundOrderCommand): Promise<void> {
    const orderId = OrderId.create(command.orderId);
    const order = await this.orderRepository.findById(orderId);

    if (!order) {
      throw new NotFoundError('Order', command.orderId);
    }

    order.refund({
      refundId: command.refundId,
      amount: command.amount,
      reason: command.reason,
    });

    await this.orderRepository.save(order);
  }
}
