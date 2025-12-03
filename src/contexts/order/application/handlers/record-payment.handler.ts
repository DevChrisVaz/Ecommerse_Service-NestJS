import {
  CommandHandlerFor,
  ICommandHandler,
} from '../../../../shared/application';
import { OrderRepository } from '../../domain/repositories/order.repository';
import { OrderId } from '../../domain/value-objects';
import { RecordPaymentCommand } from '../commands/record-payment.command';
import { NotFoundError } from '../../../../shared/domain/errors';

@CommandHandlerFor(RecordPaymentCommand)
export class RecordPaymentHandler implements ICommandHandler<
  RecordPaymentCommand,
  void
> {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(command: RecordPaymentCommand): Promise<void> {
    const orderId = OrderId.create(command.orderId);
    const order = await this.orderRepository.findById(orderId);

    if (!order) {
      throw new NotFoundError('Order', command.orderId);
    }

    order.recordPayment({
      paymentId: command.paymentId,
      amount: command.amount,
      currency: command.currency,
      paymentMethod: command.paymentMethod,
    });

    await this.orderRepository.save(order);
  }
}
