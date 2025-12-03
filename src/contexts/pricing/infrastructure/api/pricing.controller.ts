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
import { CommandBus, QueryBus } from '../../../../shared/application';
import {
  CreatePriceListCommand,
  UpdatePriceListCommand,
  DeletePriceListCommand,
  PriceEntryInput,
} from '../../application/commands';
import {
  GetPriceListQuery,
  ListPriceListsQuery,
  ResolvePriceQuery,
} from '../../application/queries';
import { PriceListDto, ResolvedPriceDto } from '../../application/dtos';

class CreatePriceListDto {
  name!: string;
  type!: 'base' | 'sale' | 'customer_group' | 'volume';
  currency!: string;
  priority!: number;
  entries!: PriceEntryInput[];
  startDate?: string;
  endDate?: string;
  customerGroupIds?: string[];
}

class UpdatePriceListDto {
  name?: string;
  priority?: number;
  startDate?: string;
  endDate?: string;
  entries?: PriceEntryInput[];
}

class ResolvePriceDto {
  variantId!: string;
  quantity!: number;
  customerGroupId?: string;
  currency?: string;
}

@Controller('pricing')
export class PricingController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post('price-lists')
  @HttpCode(HttpStatus.CREATED)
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
  async listPriceLists(
    @Query('currency') currency?: string,
    @Query('type') type?: string,
  ): Promise<PriceListDto[]> {
    const query = new ListPriceListsQuery(currency, type);
    return this.queryBus.execute(query);
  }

  @Get('price-lists/:id')
  async getPriceList(@Param('id') id: string): Promise<PriceListDto | null> {
    const query = new GetPriceListQuery(id);
    return this.queryBus.execute(query);
  }

  @Put('price-lists/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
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
  async deletePriceList(@Param('id') id: string): Promise<void> {
    const command = new DeletePriceListCommand(id);
    await this.commandBus.execute(command);
  }

  @Post('resolve')
  async resolvePrice(
    @Body() dto: ResolvePriceDto,
  ): Promise<ResolvedPriceDto | null> {
    const query = new ResolvePriceQuery(
      dto.variantId,
      dto.quantity,
      dto.customerGroupId,
      dto.currency,
    );
    return this.queryBus.execute(query);
  }
}
