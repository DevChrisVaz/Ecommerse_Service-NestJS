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

class CreateStockItemDto {
  variantId!: string;
  sku!: string;
  initialQuantity?: number;
  lowStockThreshold?: number;
}

class AddStockDto {
  quantity!: number;
  reason?: string;
}

class ReserveStockDto {
  variantId!: string;
  quantity!: number;
  orderId?: string;
  cartId?: string;
  ttlMinutes?: number;
}

class ConfirmReservationDto {
  orderId!: string;
}

class ReleaseReservationDto {
  reason!: string;
}

@Controller('inventory')
export class InventoryController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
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
  async getStock(
    @Param('variantId') variantId: string,
  ): Promise<StockItemDto | null> {
    const query = new GetStockQuery(variantId);
    return this.queryBus.execute(query);
  }

  @Get('variant/:variantId/availability')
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
  async addStock(
    @Param('id') stockItemId: string,
    @Body() dto: AddStockDto,
  ): Promise<void> {
    const command = new AddStockCommand(stockItemId, dto.quantity, dto.reason);
    await this.commandBus.execute(command);
  }

  @Post('reserve')
  @HttpCode(HttpStatus.CREATED)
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
