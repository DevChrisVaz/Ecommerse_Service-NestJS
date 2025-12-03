import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '../../../../shared/application';
import {
  CreateCartCommand,
  AddItemCommand,
  RemoveItemCommand,
  UpdateItemQuantityCommand,
  ClearCartCommand,
  ApplyPromotionCommand,
} from '../../application/commands';
import { GetCartQuery, GetCartBySessionQuery } from '../../application/queries';
import { CartDto } from '../../application/dtos';

class CreateCartDto {
  sessionId!: string;
  customerId?: string;
  currency?: string;
}

class AddItemDto {
  variantId!: string;
  productId!: string;
  productName!: string;
  variantName!: string;
  sku!: string;
  quantity!: number;
  unitPrice!: number;
  currency!: string;
}

class UpdateQuantityDto {
  quantity!: number;
}

class ApplyPromotionDto {
  promotionId!: string;
  discountAmount!: number;
}

@Controller('carts')
export class CartController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createCart(@Body() dto: CreateCartDto): Promise<{ id: string }> {
    const command = new CreateCartCommand(
      dto.sessionId,
      dto.customerId,
      dto.currency,
    );

    const id = await this.commandBus.execute<CreateCartCommand, string>(
      command,
    );
    return { id };
  }

  @Get(':id')
  async getCart(@Param('id') id: string): Promise<CartDto | null> {
    const query = new GetCartQuery(id);
    return this.queryBus.execute(query);
  }

  @Get('session/:sessionId')
  async getCartBySession(
    @Param('sessionId') sessionId: string,
  ): Promise<CartDto | null> {
    const query = new GetCartBySessionQuery(sessionId);
    return this.queryBus.execute(query);
  }

  @Post(':id/items')
  @HttpCode(HttpStatus.CREATED)
  async addItem(
    @Param('id') cartId: string,
    @Body() dto: AddItemDto,
  ): Promise<void> {
    const command = new AddItemCommand(
      cartId,
      dto.variantId,
      dto.productId,
      dto.productName,
      dto.variantName,
      dto.sku,
      dto.quantity,
      dto.unitPrice,
      dto.currency,
    );

    await this.commandBus.execute(command);
  }

  @Put(':id/items/:variantId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async updateItemQuantity(
    @Param('id') cartId: string,
    @Param('variantId') variantId: string,
    @Body() dto: UpdateQuantityDto,
  ): Promise<void> {
    const command = new UpdateItemQuantityCommand(
      cartId,
      variantId,
      dto.quantity,
    );
    await this.commandBus.execute(command);
  }

  @Delete(':id/items/:variantId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async removeItem(
    @Param('id') cartId: string,
    @Param('variantId') variantId: string,
  ): Promise<void> {
    const command = new RemoveItemCommand(cartId, variantId);
    await this.commandBus.execute(command);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async clearCart(@Param('id') cartId: string): Promise<void> {
    const command = new ClearCartCommand(cartId);
    await this.commandBus.execute(command);
  }

  @Post(':id/promotions')
  @HttpCode(HttpStatus.NO_CONTENT)
  async applyPromotion(
    @Param('id') cartId: string,
    @Body() dto: ApplyPromotionDto,
  ): Promise<void> {
    const command = new ApplyPromotionCommand(
      cartId,
      dto.promotionId,
      dto.discountAmount,
    );
    await this.commandBus.execute(command);
  }
}
