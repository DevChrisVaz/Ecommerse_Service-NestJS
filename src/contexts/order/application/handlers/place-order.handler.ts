import {
  CommandHandlerFor,
  ICommandHandler,
} from '../../../../shared/application';
import { Order } from '../../domain/entities/order';
import { OrderRepository } from '../../domain/repositories/order.repository';
import { ShippingAddress } from '../../domain/value-objects';
import { PlaceOrderCommand } from '../commands/place-order.command';
import { Money } from '../../../../shared/domain/money';

@CommandHandlerFor(PlaceOrderCommand)
export class PlaceOrderHandler implements ICommandHandler<
  PlaceOrderCommand,
  string
> {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(command: PlaceOrderCommand): Promise<string> {
    const shippingAddress = ShippingAddress.create({
      recipientName: command.shippingAddress.recipientName,
      street: command.shippingAddress.street,
      city: command.shippingAddress.city,
      state: command.shippingAddress.state,
      postalCode: command.shippingAddress.postalCode,
      country: command.shippingAddress.country,
      phone: command.shippingAddress.phone,
    });

    const order = Order.place({
      customerId: command.customerId,
      cartId: command.cartId,
      items: command.items.map((item) => ({
        variantId: item.variantId,
        productId: item.productId,
        productName: item.productName,
        variantName: item.variantName,
        sku: item.sku,
        quantity: item.quantity,
        unitPrice: Money.create(item.unitPrice, item.currency),
      })),
      shippingAddress,
      subtotal: command.subtotal,
      discount: command.discount,
      shipping: command.shipping,
      tax: command.tax,
      currency: command.currency,
      promotionIds: command.promotionIds,
    });

    await this.orderRepository.save(order);
    return order.id.value;
  }
}
