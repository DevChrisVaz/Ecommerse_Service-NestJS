import {
  Controller,
  Get,
  Post,
  Put,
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
  CreatePriceListCommand,
  UpdatePriceListCommand,
  DeletePriceListCommand,
} from '../../application/commands';
import {
  GetPriceListQuery,
  ListPriceListsQuery,
  ResolvePriceQuery,
} from '../../application/queries';
import {
  CreatePriceListDto,
  UpdatePriceListDto,
  ResolvePriceDto,
  PriceListResponseDto,
  ResolvedPriceResponseDto,
} from './dto';

@ApiTags('Pricing')
@ApiBearerAuth()
@Controller('pricing')
export class PricingController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post('price-lists')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create price list',
    description: 'Create a new price list with pricing entries',
  })
  @ApiResponse({ status: 201, description: 'Price list created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  async createPriceList(
    @Body() dto: CreatePriceListDto,
  ): Promise<{ id: string }> {
    const command = new CreatePriceListCommand(
      dto.name,
      dto.type,
      dto.currency,
      dto.priority,
      dto.entries,
      dto.startDate ? new Date(dto.startDate) : undefined,
      dto.endDate ? new Date(dto.endDate) : undefined,
      dto.customerGroupIds,
    );

    const id = await this.commandBus.execute<CreatePriceListCommand, string>(
      command,
    );
    return { id };
  }

  @Get('price-lists')
  @ApiOperation({
    summary: 'List price lists',
    description: 'Retrieve all price lists with optional filters',
  })
  @ApiQuery({
    name: 'currency',
    description: 'Filter by currency code',
    required: false,
    example: 'USD',
  })
  @ApiQuery({
    name: 'type',
    description: 'Filter by price list type',
    required: false,
    example: 'sale',
  })
  @ApiResponse({ status: 200, description: 'List of price lists' })
  async listPriceLists(
    @Query('currency') currency?: string,
    @Query('type') type?: string,
  ): Promise<PriceListResponseDto[]> {
    const query = new ListPriceListsQuery(currency, type);
    return this.queryBus.execute(query);
  }

  @Get('price-lists/:id')
  @ApiOperation({
    summary: 'Get price list',
    description: 'Retrieve a specific price list by ID',
  })
  @ApiParam({ name: 'id', description: 'Price list ID' })
  @ApiResponse({ status: 200, description: 'Price list found' })
  @ApiResponse({ status: 404, description: 'Price list not found' })
  async getPriceList(
    @Param('id') id: string,
  ): Promise<PriceListResponseDto | null> {
    const query = new GetPriceListQuery(id);
    return this.queryBus.execute(query);
  }

  @Put('price-lists/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Update price list',
    description: 'Update an existing price list',
  })
  @ApiParam({ name: 'id', description: 'Price list ID' })
  @ApiResponse({ status: 204, description: 'Price list updated successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  @ApiResponse({ status: 404, description: 'Price list not found' })
  async updatePriceList(
    @Param('id') id: string,
    @Body() dto: UpdatePriceListDto,
  ): Promise<void> {
    const command = new UpdatePriceListCommand(
      id,
      dto.name,
      dto.priority,
      dto.startDate ? new Date(dto.startDate) : undefined,
      dto.endDate ? new Date(dto.endDate) : undefined,
      dto.entries,
    );

    await this.commandBus.execute(command);
  }

  @Delete('price-lists/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Delete price list',
    description: 'Delete a price list',
  })
  @ApiParam({ name: 'id', description: 'Price list ID' })
  @ApiResponse({ status: 204, description: 'Price list deleted successfully' })
  @ApiResponse({ status: 404, description: 'Price list not found' })
  async deletePriceList(@Param('id') id: string): Promise<void> {
    const command = new DeletePriceListCommand(id);
    await this.commandBus.execute(command);
  }

  @Post('resolve')
  @ApiOperation({
    summary: 'Resolve price',
    description:
      'Calculate the best price for a variant based on quantity and customer group',
  })
  @ApiResponse({ status: 200, description: 'Price resolved successfully' })
  @ApiResponse({ status: 404, description: 'No applicable price found' })
  async resolvePrice(
    @Body() dto: ResolvePriceDto,
  ): Promise<ResolvedPriceResponseDto | null> {
    const query = new ResolvePriceQuery(
      dto.variantId,
      dto.quantity,
      dto.customerGroupId,
      dto.currency,
    );
    return this.queryBus.execute(query);
  }
}
