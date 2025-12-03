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
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { CommandBus, QueryBus } from '../../../../shared/application';
import {
  PlaceOrderCommand,
  ConfirmOrderCommand,
  RecordPaymentCommand,
  ShipOrderCommand,
  DeliverOrderCommand,
  CancelOrderCommand,
  RefundOrderCommand,
} from '../../application/commands';
import { GetOrderQuery, ListOrdersQuery } from '../../application/queries';
import {
  PlaceOrderDto,
  RecordPaymentDto,
  ShipOrderDto,
  DeliverOrderDto,
  CancelOrderDto,
  RefundOrderDto,
  OrderResponseDto,
} from './dto';

@ApiTags('Orders')
@ApiBearerAuth()
@Controller('orders')
export class OrderController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Place a new order' })
  @ApiResponse({ status: 201, description: 'Order placed successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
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
  @ApiOperation({ summary: 'Get an order by ID' })
  @ApiResponse({ status: 200, description: 'Order found' })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async getOrder(@Param('id') id: string): Promise<OrderResponseDto | null> {
    const query = new GetOrderQuery(id);
    return this.queryBus.execute(query);
  }

  @Get()
  @ApiOperation({ summary: 'List orders with optional filters' })
  @ApiResponse({ status: 200, description: 'Orders retrieved' })
  @ApiQuery({
    name: 'customerId',
    required: false,
    description: 'Filter by customer ID',
  })
  @ApiQuery({
    name: 'status',
    required: false,
    description: 'Filter by order status',
  })
  async listOrders(
    @Query('customerId') customerId?: string,
    @Query('status') status?: string,
  ): Promise<OrderResponseDto[]> {
    const query = new ListOrdersQuery(customerId, status);
    return this.queryBus.execute(query);
  }

  @Post(':id/confirm')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Confirm an order' })
  @ApiResponse({ status: 204, description: 'Order confirmed' })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async confirmOrder(@Param('id') orderId: string): Promise<void> {
    const command = new ConfirmOrderCommand(orderId);
    await this.commandBus.execute(command);
  }

  @Post(':id/payment')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Record a payment for an order' })
  @ApiResponse({ status: 204, description: 'Payment recorded' })
  @ApiResponse({ status: 404, description: 'Order not found' })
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
  @ApiOperation({ summary: 'Mark an order as shipped' })
  @ApiResponse({ status: 204, description: 'Order shipped' })
  @ApiResponse({ status: 404, description: 'Order not found' })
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
  @ApiOperation({ summary: 'Mark an order as delivered' })
  @ApiResponse({ status: 204, description: 'Order delivered' })
  @ApiResponse({ status: 404, description: 'Order not found' })
  async deliverOrder(
    @Param('id') orderId: string,
    @Body() dto: DeliverOrderDto,
  ): Promise<void> {
    const command = new DeliverOrderCommand(orderId, dto.signedBy);
    await this.commandBus.execute(command);
  }

  @Post(':id/cancel')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Cancel an order' })
  @ApiResponse({ status: 204, description: 'Order cancelled' })
  @ApiResponse({ status: 404, description: 'Order not found' })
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
  @ApiOperation({ summary: 'Process a refund for an order' })
  @ApiResponse({ status: 204, description: 'Refund processed' })
  @ApiResponse({ status: 404, description: 'Order not found' })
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
