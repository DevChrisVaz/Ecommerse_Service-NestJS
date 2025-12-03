import { QueryHandlerFor, IQueryHandler } from '../../../../shared/application';
import { OrderRepository } from '../../domain/repositories/order.repository';
import { OrderStatus } from '../../domain/value-objects';
import { ListOrdersQuery } from '../queries/list-orders.query';
import { OrderResponseDto } from '../../infrastructure/api/dto';
import { Order } from '../../domain/entities/order';

@QueryHandlerFor(ListOrdersQuery)
export class ListOrdersHandler implements IQueryHandler<
  ListOrdersQuery,
  OrderResponseDto[]
> {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(query: ListOrdersQuery): Promise<OrderResponseDto[]> {
    let orders: Order[];

    if (query.customerId && query.status) {
      orders = await this.orderRepository.findByCustomerIdAndStatus(
        query.customerId,
        query.status as OrderStatus,
      );
    } else if (query.customerId) {
      orders = await this.orderRepository.findByCustomerId(query.customerId);
    } else if (query.status) {
      orders = await this.orderRepository.findByStatus(
        query.status as OrderStatus,
      );
    } else {
      orders = [];
    }

    return orders.map((order) => this.toDto(order));
  }

  private toDto(order: Order): OrderResponseDto {
    return {
      id: order.id.value,
      customerId: order.customerId,
      cartId: order.cartId,
      status: order.status.toString(),
      items: order.items.map((item) => ({
        id: item.id.value,
        variantId: item.line.variantId,
        productId: item.line.productId,
        productName: item.line.productName,
        variantName: item.line.variantName,
        sku: item.line.sku,
        quantity: item.line.quantity,
        unitPrice: item.line.unitPrice.amount,
        lineTotal: item.line.lineTotal.amount,
        currency: item.line.unitPrice.currency,
      })),
      shippingAddress: {
        recipientName: order.shippingAddress.recipientName,
        street: order.shippingAddress.street,
        city: order.shippingAddress.city,
        state: order.shippingAddress.state,
        postalCode: order.shippingAddress.postalCode,
        country: order.shippingAddress.country,
        phone: order.shippingAddress.phone,
      },
      totals: {
        subtotal: order.totals.subtotal,
        discount: order.totals.discount,
        shipping: order.totals.shipping,
        tax: order.totals.tax,
        total: order.totals.total,
        currency: order.totals.currency,
      },
      promotionIds: order.promotionIds,
      payment: order.payment
        ? {
            paymentId: order.payment.paymentId,
            amount: order.payment.amount,
            currency: order.payment.currency,
            paymentMethod: order.payment.paymentMethod,
            paidAt: order.payment.paidAt,
          }
        : undefined,
      shipping: order.shipping
        ? {
            trackingNumber: order.shipping.trackingNumber,
            carrier: order.shipping.carrier,
            shippedAt: order.shipping.shippedAt,
            estimatedDeliveryDate: order.shipping.estimatedDeliveryDate,
          }
        : undefined,
      deliveredAt: order.deliveredAt,
      notes: order.notes.map((note) => ({
        id: note.id,
        content: note.content,
        isInternal: note.isInternal,
        addedBy: note.addedBy,
        addedAt: note.addedAt,
      })),
      version: order.version,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    };
  }
}
