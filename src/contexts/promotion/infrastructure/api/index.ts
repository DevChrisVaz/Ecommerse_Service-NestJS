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
  CreatePromotionCommand,
  ActivatePromotionCommand,
  PausePromotionCommand,
  UpdatePromotionCommand,
  AddPromotionRuleCommand,
  DeletePromotionCommand,
  PromotionRuleInput,
} from '../../application/commands';
import {
  GetPromotionQuery,
  GetPromotionByCodeQuery,
  ListActivePromotionsQuery,
  ValidatePromotionCodeQuery,
  GetApplicablePromotionsQuery,
} from '../../application/queries';
import { PromotionResponseDto, ApplicablePromotionResponseDto } from './dto';
import { DiscountType, RuleType } from '../../domain/value-objects';

// Request DTOs
class CreatePromotionDto {
  code!: string;
  name!: string;
  description!: string;
  discountType!: DiscountType;
  discountAmount!: number;
  discountCurrency?: string;
  discountMaxAmount?: number;
  startDate!: string;
  endDate!: string;
  totalLimit?: number;
  perCustomerLimit?: number;
  stackable?: boolean;
  priority?: number;
  rules?: PromotionRuleInput[];
}

class UpdatePromotionDto {
  name?: string;
  description?: string;
  priority?: number;
}

class AddRuleDto {
  type!: RuleType;
  value!: unknown;
}

class ValidateCodeDto {
  code!: string;
  cartItems!: Array<{
    productId: string;
    variantId: string;
    categoryIds: string[];
    quantity: number;
    unitPrice: number;
    currency: string;
  }>;
  customerId!: string;
  isFirstOrder?: boolean;
  customerSegmentIds?: string[];
}

class GetApplicableDto {
  cartItems!: Array<{
    productId: string;
    variantId: string;
    categoryIds: string[];
    quantity: number;
    unitPrice: number;
    currency: string;
  }>;
  customerId!: string;
  isFirstOrder?: boolean;
  customerSegmentIds?: string[];
}

@Controller('promotions')
export class PromotionController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createPromotion(
    @Body() dto: CreatePromotionDto,
  ): Promise<{ id: string }> {
    const command = new CreatePromotionCommand(
      dto.code,
      dto.name,
      dto.description,
      dto.discountType,
      dto.discountAmount,
      dto.discountCurrency,
      dto.discountMaxAmount,
      new Date(dto.startDate),
      new Date(dto.endDate),
      dto.totalLimit,
      dto.perCustomerLimit,
      dto.stackable,
      dto.priority,
      dto.rules,
    );

    const id = await this.commandBus.execute<CreatePromotionCommand, string>(
      command,
    );
    return { id };
  }

  @Get()
  async listActivePromotions(): Promise<PromotionResponseDto[]> {
    const query = new ListActivePromotionsQuery();
    return this.queryBus.execute(query);
  }

  @Get(':id')
  async getPromotion(
    @Param('id') id: string,
  ): Promise<PromotionResponseDto | null> {
    const query = new GetPromotionQuery(id);
    return this.queryBus.execute(query);
  }

  @Get('code/:code')
  async getPromotionByCode(
    @Param('code') code: string,
  ): Promise<PromotionResponseDto | null> {
    const query = new GetPromotionByCodeQuery(code);
    return this.queryBus.execute(query);
  }

  @Put(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async updatePromotion(
    @Param('id') id: string,
    @Body() dto: UpdatePromotionDto,
  ): Promise<void> {
    const command = new UpdatePromotionCommand(
      id,
      dto.name,
      dto.description,
      dto.priority,
    );
    await this.commandBus.execute(command);
  }

  @Post(':id/activate')
  @HttpCode(HttpStatus.NO_CONTENT)
  async activatePromotion(@Param('id') id: string): Promise<void> {
    const command = new ActivatePromotionCommand(id);
    await this.commandBus.execute(command);
  }

  @Post(':id/pause')
  @HttpCode(HttpStatus.NO_CONTENT)
  async pausePromotion(
    @Param('id') id: string,
    @Body() body: { reason?: string },
  ): Promise<void> {
    const command = new PausePromotionCommand(id, body.reason);
    await this.commandBus.execute(command);
  }

  @Post(':id/rules')
  @HttpCode(HttpStatus.NO_CONTENT)
  async addRule(
    @Param('id') id: string,
    @Body() dto: AddRuleDto,
  ): Promise<void> {
    const command = new AddPromotionRuleCommand(id, {
      type: dto.type,
      value: dto.value,
    });
    await this.commandBus.execute(command);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deletePromotion(@Param('id') id: string): Promise<void> {
    const command = new DeletePromotionCommand(id);
    await this.commandBus.execute(command);
  }

  @Post('validate')
  async validateCode(
    @Body() dto: ValidateCodeDto,
  ): Promise<{ valid: boolean; discountAmount?: number; error?: string }> {
    const query = new ValidatePromotionCodeQuery(
      dto.code,
      dto.cartItems,
      dto.customerId,
      dto.isFirstOrder,
      dto.customerSegmentIds,
    );
    return this.queryBus.execute(query);
  }

  @Post('applicable')
  async getApplicablePromotions(
    @Body() dto: GetApplicableDto,
  ): Promise<ApplicablePromotionResponseDto[]> {
    const query = new GetApplicablePromotionsQuery(
      dto.cartItems,
      dto.customerId,
      dto.isFirstOrder,
      dto.customerSegmentIds,
    );
    return this.queryBus.execute(query);
  }
}
