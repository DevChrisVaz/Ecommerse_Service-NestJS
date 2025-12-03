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
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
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
import {
  CreateCartDto,
  AddItemDto,
  UpdateQuantityDto,
  ApplyPromotionDto,
  CartResponseDto,
} from './dto';

@ApiTags('Carts')
@ApiBearerAuth()
@Controller('carts')
export class CartController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new cart' })
  @ApiResponse({ status: 201, description: 'Cart created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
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
  @ApiOperation({ summary: 'Get a cart by ID' })
  @ApiResponse({ status: 200, description: 'Cart found' })
  @ApiResponse({ status: 404, description: 'Cart not found' })
  async getCart(@Param('id') id: string): Promise<CartResponseDto | null> {
    const query = new GetCartQuery(id);
    return this.queryBus.execute(query);
  }

  @Get('session/:sessionId')
  @ApiOperation({ summary: 'Get a cart by session ID' })
  @ApiResponse({ status: 200, description: 'Cart found' })
  @ApiResponse({ status: 404, description: 'Cart not found' })
  async getCartBySession(
    @Param('sessionId') sessionId: string,
  ): Promise<CartResponseDto | null> {
    const query = new GetCartBySessionQuery(sessionId);
    return this.queryBus.execute(query);
  }

  @Post(':id/items')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Add an item to cart' })
  @ApiResponse({ status: 201, description: 'Item added' })
  @ApiResponse({ status: 404, description: 'Cart not found' })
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
  @ApiOperation({ summary: 'Update item quantity' })
  @ApiResponse({ status: 204, description: 'Quantity updated' })
  @ApiResponse({ status: 404, description: 'Cart or item not found' })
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
  @ApiOperation({ summary: 'Remove an item from cart' })
  @ApiResponse({ status: 204, description: 'Item removed' })
  @ApiResponse({ status: 404, description: 'Cart or item not found' })
  async removeItem(
    @Param('id') cartId: string,
    @Param('variantId') variantId: string,
  ): Promise<void> {
    const command = new RemoveItemCommand(cartId, variantId);
    await this.commandBus.execute(command);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Clear all items from cart' })
  @ApiResponse({ status: 204, description: 'Cart cleared' })
  @ApiResponse({ status: 404, description: 'Cart not found' })
  async clearCart(@Param('id') cartId: string): Promise<void> {
    const command = new ClearCartCommand(cartId);
    await this.commandBus.execute(command);
  }

  @Post(':id/promotions')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Apply a promotion to cart' })
  @ApiResponse({ status: 204, description: 'Promotion applied' })
  @ApiResponse({ status: 404, description: 'Cart not found' })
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
