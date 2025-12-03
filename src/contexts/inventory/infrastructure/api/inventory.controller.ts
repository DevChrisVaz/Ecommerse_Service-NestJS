import {
  Controller,
  Get,
  Post,
  Delete,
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
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { CommandBus, QueryBus } from '../../../../shared/application';
import {
  CreateStockItemCommand,
  AddStockCommand,
  ReserveStockCommand,
  ReleaseReservationCommand,
  ConfirmReservationCommand,
} from '../../application/commands';
import {
  GetStockQuery,
  CheckAvailabilityQuery,
  GetLowStockItemsQuery,
  StockItemDto,
} from '../../application/queries';
import {
  CreateStockItemDto,
  AddStockDto,
  ReserveStockDto,
  ConfirmReservationDto,
  ReleaseReservationDto,
} from './dto';

@ApiTags('Inventory')
@ApiBearerAuth()
@Controller('inventory')
export class InventoryController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create stock item',
    description: 'Create a new stock item for a product variant',
  })
  @ApiResponse({ status: 201, description: 'Stock item created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  @ApiResponse({
    status: 409,
    description: 'Stock item already exists for this variant',
  })
  async createStockItem(
    @Body() dto: CreateStockItemDto,
  ): Promise<{ id: string }> {
    const command = new CreateStockItemCommand(
      dto.variantId,
      dto.sku,
      dto.initialQuantity,
      dto.lowStockThreshold,
    );

    const id = await this.commandBus.execute<CreateStockItemCommand, string>(
      command,
    );
    return { id };
  }

  @Get('variant/:variantId')
  @ApiOperation({
    summary: 'Get stock by variant',
    description: 'Retrieve stock information for a specific product variant',
  })
  @ApiParam({ name: 'variantId', description: 'Product variant ID' })
  @ApiResponse({ status: 200, description: 'Stock item found' })
  @ApiResponse({ status: 404, description: 'Stock item not found' })
  async getStock(
    @Param('variantId') variantId: string,
  ): Promise<StockItemDto | null> {
    const query = new GetStockQuery(variantId);
    return this.queryBus.execute(query);
  }

  @Get('variant/:variantId/availability')
  @ApiOperation({
    summary: 'Check stock availability',
    description:
      'Check if requested quantity is available for a product variant',
  })
  @ApiParam({ name: 'variantId', description: 'Product variant ID' })
  @ApiQuery({
    name: 'quantity',
    description: 'Quantity to check availability for',
    required: false,
    example: '1',
  })
  @ApiResponse({ status: 200, description: 'Availability check result' })
  async checkAvailability(
    @Param('variantId') variantId: string,
    @Query('quantity') quantity: string,
  ): Promise<{ available: boolean; quantity: number }> {
    const query = new CheckAvailabilityQuery(
      variantId,
      parseInt(quantity, 10) || 1,
    );
    return this.queryBus.execute(query);
  }

  @Get('low-stock')
  @ApiOperation({
    summary: 'Get low stock items',
    description: 'Retrieve all stock items below the threshold',
  })
  @ApiQuery({
    name: 'threshold',
    description: 'Custom low stock threshold to check',
    required: false,
    example: '10',
  })
  @ApiResponse({ status: 200, description: 'List of low stock items' })
  async getLowStockItems(
    @Query('threshold') threshold?: string,
  ): Promise<StockItemDto[]> {
    const query = new GetLowStockItemsQuery(
      threshold ? parseInt(threshold, 10) : undefined,
    );
    return this.queryBus.execute(query);
  }

  @Post(':id/add')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Add stock',
    description: 'Add quantity to an existing stock item',
  })
  @ApiParam({ name: 'id', description: 'Stock item ID' })
  @ApiResponse({ status: 204, description: 'Stock added successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  @ApiResponse({ status: 404, description: 'Stock item not found' })
  async addStock(
    @Param('id') stockItemId: string,
    @Body() dto: AddStockDto,
  ): Promise<void> {
    const command = new AddStockCommand(stockItemId, dto.quantity, dto.reason);
    await this.commandBus.execute(command);
  }

  @Post('reserve')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Reserve stock',
    description: 'Create a stock reservation for a product variant',
  })
  @ApiResponse({ status: 201, description: 'Stock reserved successfully' })
  @ApiResponse({
    status: 400,
    description: 'Invalid input data or insufficient stock',
  })
  @ApiResponse({ status: 404, description: 'Stock item not found' })
  async reserveStock(
    @Body() dto: ReserveStockDto,
  ): Promise<{ reservationId: string }> {
    const command = new ReserveStockCommand(
      dto.variantId,
      dto.quantity,
      dto.orderId,
      dto.cartId,
      dto.ttlMinutes,
    );

    const reservationId = await this.commandBus.execute<
      ReserveStockCommand,
      string
    >(command);
    return { reservationId };
  }

  @Post(':id/reservations/:reservationId/confirm')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Confirm reservation',
    description: 'Confirm a stock reservation and commit the stock',
  })
  @ApiParam({ name: 'id', description: 'Stock item ID' })
  @ApiParam({ name: 'reservationId', description: 'Reservation ID to confirm' })
  @ApiResponse({
    status: 204,
    description: 'Reservation confirmed successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Stock item or reservation not found',
  })
  async confirmReservation(
    @Param('id') stockItemId: string,
    @Param('reservationId') reservationId: string,
    @Body() dto: ConfirmReservationDto,
  ): Promise<void> {
    const command = new ConfirmReservationCommand(
      stockItemId,
      reservationId,
      dto.orderId,
    );
    await this.commandBus.execute(command);
  }

  @Delete(':id/reservations/:reservationId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Release reservation',
    description: 'Release a stock reservation and return stock to available',
  })
  @ApiParam({ name: 'id', description: 'Stock item ID' })
  @ApiParam({ name: 'reservationId', description: 'Reservation ID to release' })
  @ApiResponse({
    status: 204,
    description: 'Reservation released successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Stock item or reservation not found',
  })
  async releaseReservation(
    @Param('id') stockItemId: string,
    @Param('reservationId') reservationId: string,
    @Body() dto: ReleaseReservationDto,
  ): Promise<void> {
    const command = new ReleaseReservationCommand(
      stockItemId,
      reservationId,
      dto.reason,
    );
    await this.commandBus.execute(command);
  }
}
