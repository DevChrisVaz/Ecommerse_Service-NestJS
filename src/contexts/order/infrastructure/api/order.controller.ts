import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '../../../../shared/application';
import {
  PlaceOrderCommand,
  ConfirmOrderCommand,
  RecordPaymentCommand,
  ShipOrderCommand,
  DeliverOrderCommand,
  CancelOrderCommand,
  RefundOrderCommand,
  OrderItemData,
  ShippingAddressData,
} from '../../application/commands';
import { GetOrderQuery, ListOrdersQuery } from '../../application/queries';
import { OrderDto } from '../../application/dtos';

class PlaceOrderDto {
  customerId!: string;
  cartId!: string;
  items!: OrderItemData[];
  shippingAddress!: ShippingAddressData;
  subtotal!: number;
  discount!: number;
  shipping!: number;
  tax!: number;
  currency!: string;
  promotionIds!: string[];
}

class RecordPaymentDto {
  paymentId!: string;
  amount!: number;
  currency!: string;
  paymentMethod!: string;
}

class ShipOrderDto {
  trackingNumber!: string;
  carrier!: string;
  estimatedDeliveryDate?: string;
}

class DeliverOrderDto {
  signedBy?: string;
}

class CancelOrderDto {
  reason!: string;
  cancelledBy!: string;
}

class RefundOrderDto {
  refundId!: string;
  amount!: number;
  reason!: string;
}

@Controller('orders')
export class OrderController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async placeOrder(@Body() dto: PlaceOrderDto): Promise<{ id: string }> {
    const command = new PlaceOrderCommand(
      dto.customerId,
      dto.cartId,
      dto.items,
      dto.shippingAddress,
      dto.subtotal,
      dto.discount,
      dto.shipping,
      dto.tax,
      dto.currency,
      dto.promotionIds,
    );

    const id = await this.commandBus.execute<PlaceOrderCommand, string>(
      command,
    );
    return { id };
  }

  @Get(':id')
  async getOrder(@Param('id') id: string): Promise<OrderDto | null> {
    const query = new GetOrderQuery(id);
    return this.queryBus.execute(query);
  }

  @Get()
  async listOrders(
    @Query('customerId') customerId?: string,
    @Query('status') status?: string,
  ): Promise<OrderDto[]> {
    const query = new ListOrdersQuery(customerId, status);
    return this.queryBus.execute(query);
  }

  @Post(':id/confirm')
  @HttpCode(HttpStatus.NO_CONTENT)
  async confirmOrder(@Param('id') orderId: string): Promise<void> {
    const command = new ConfirmOrderCommand(orderId);
    await this.commandBus.execute(command);
  }

  @Post(':id/payment')
  @HttpCode(HttpStatus.NO_CONTENT)
  async recordPayment(
    @Param('id') orderId: string,
    @Body() dto: RecordPaymentDto,
  ): Promise<void> {
    const command = new RecordPaymentCommand(
      orderId,
      dto.paymentId,
      dto.amount,
      dto.currency,
      dto.paymentMethod,
    );
    await this.commandBus.execute(command);
  }

  @Post(':id/ship')
  @HttpCode(HttpStatus.NO_CONTENT)
  async shipOrder(
    @Param('id') orderId: string,
    @Body() dto: ShipOrderDto,
  ): Promise<void> {
    const command = new ShipOrderCommand(
      orderId,
      dto.trackingNumber,
      dto.carrier,
      dto.estimatedDeliveryDate,
    );
    await this.commandBus.execute(command);
  }

  @Post(':id/deliver')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deliverOrder(
    @Param('id') orderId: string,
    @Body() dto: DeliverOrderDto,
  ): Promise<void> {
    const command = new DeliverOrderCommand(orderId, dto.signedBy);
    await this.commandBus.execute(command);
  }

  @Post(':id/cancel')
  @HttpCode(HttpStatus.NO_CONTENT)
  async cancelOrder(
    @Param('id') orderId: string,
    @Body() dto: CancelOrderDto,
  ): Promise<void> {
    const command = new CancelOrderCommand(
      orderId,
      dto.reason,
      dto.cancelledBy,
    );
    await this.commandBus.execute(command);
  }

  @Post(':id/refund')
  @HttpCode(HttpStatus.NO_CONTENT)
  async refundOrder(
    @Param('id') orderId: string,
    @Body() dto: RefundOrderDto,
  ): Promise<void> {
    const command = new RefundOrderCommand(
      orderId,
      dto.refundId,
      dto.amount,
      dto.reason,
    );
    await this.commandBus.execute(command);
  }
}
