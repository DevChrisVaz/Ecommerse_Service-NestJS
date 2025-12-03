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
  CreateSubscriptionCommand,
  ActivateSubscriptionCommand,
  PauseSubscriptionCommand,
  ResumeSubscriptionCommand,
  CancelSubscriptionCommand,
  AddSubscriptionItemCommand,
  RemoveSubscriptionItemCommand,
  UpdatePaymentMethodCommand,
  SubscriptionItemInput,
} from '../../application/commands';
import {
  GetSubscriptionQuery,
  GetSubscriptionsByCustomerQuery,
  ListSubscriptionsByStatusQuery,
  GetSubscriptionRenewalInfoQuery,
  GetTrialEndingSubscriptionsQuery,
} from '../../application/queries';
import { SubscriptionResponseDto } from './dto';
import {
  SubscriptionStatus,
  BillingInterval,
} from '../../domain/value-objects';

// Request DTOs
class CreateSubscriptionDto {
  customerId!: string;
  planId!: string;
  planName!: string;
  billingInterval!: BillingInterval;
  intervalCount?: number;
  priceAmount!: number;
  priceCurrency!: string;
  trialDays?: number;
  paymentMethodId?: string;
  items?: SubscriptionItemInput[];
  metadata?: Record<string, unknown>;
}

class PauseSubscriptionDto {
  reason!: string;
  resumeAt?: string;
}

class CancelSubscriptionDto {
  reason!: string;
  cancelAtPeriodEnd?: boolean;
  feedback?: string;
}

class AddItemDto {
  productId!: string;
  variantId?: string;
  name!: string;
  quantity!: number;
  unitPrice!: number;
  currency!: string;
}

class UpdatePaymentMethodDto {
  paymentMethodId!: string;
}

@Controller('subscriptions')
export class SubscriptionController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createSubscription(
    @Body() dto: CreateSubscriptionDto,
  ): Promise<{ id: string }> {
    const command = new CreateSubscriptionCommand(
      dto.customerId,
      dto.planId,
      dto.planName,
      dto.billingInterval,
      dto.intervalCount || 1,
      dto.priceAmount,
      dto.priceCurrency,
      dto.trialDays,
      dto.paymentMethodId,
      dto.items,
      dto.metadata,
    );

    const id = await this.commandBus.execute<CreateSubscriptionCommand, string>(
      command,
    );
    return { id };
  }

  @Get()
  async listSubscriptions(
    @Query('customerId') customerId?: string,
    @Query('status') status?: SubscriptionStatus,
    @Query('activeOnly') activeOnly?: string,
  ): Promise<SubscriptionResponseDto[]> {
    if (customerId) {
      const query = new GetSubscriptionsByCustomerQuery(
        customerId,
        activeOnly === 'true',
      );
      return this.queryBus.execute(query);
    }

    if (status) {
      const query = new ListSubscriptionsByStatusQuery(status);
      return this.queryBus.execute(query);
    }

    // Return empty list if no filters provided
    return [];
  }

  @Get('trial-ending')
  async getTrialEndingSubscriptions(
    @Query('withinDays') withinDays?: string,
  ): Promise<SubscriptionResponseDto[]> {
    const days = withinDays ? parseInt(withinDays, 10) : 3;
    const query = new GetTrialEndingSubscriptionsQuery(days);
    return this.queryBus.execute(query);
  }

  @Get(':id')
  async getSubscription(
    @Param('id') id: string,
  ): Promise<SubscriptionResponseDto | null> {
    const query = new GetSubscriptionQuery(id);
    return this.queryBus.execute(query);
  }

  @Get(':id/renewal-info')
  async getRenewalInfo(@Param('id') id: string): Promise<{
    nextBillingDate: Date | null;
    amount: number;
    currency: string;
  } | null> {
    const query = new GetSubscriptionRenewalInfoQuery(id);
    return this.queryBus.execute(query);
  }

  @Post(':id/activate')
  @HttpCode(HttpStatus.NO_CONTENT)
  async activateSubscription(@Param('id') id: string): Promise<void> {
    const command = new ActivateSubscriptionCommand(id);
    await this.commandBus.execute(command);
  }

  @Post(':id/pause')
  @HttpCode(HttpStatus.NO_CONTENT)
  async pauseSubscription(
    @Param('id') id: string,
    @Body() dto: PauseSubscriptionDto,
  ): Promise<void> {
    const command = new PauseSubscriptionCommand(
      id,
      dto.reason,
      dto.resumeAt ? new Date(dto.resumeAt) : undefined,
    );
    await this.commandBus.execute(command);
  }

  @Post(':id/resume')
  @HttpCode(HttpStatus.NO_CONTENT)
  async resumeSubscription(@Param('id') id: string): Promise<void> {
    const command = new ResumeSubscriptionCommand(id);
    await this.commandBus.execute(command);
  }

  @Post(':id/cancel')
  @HttpCode(HttpStatus.NO_CONTENT)
  async cancelSubscription(
    @Param('id') id: string,
    @Body() dto: CancelSubscriptionDto,
  ): Promise<void> {
    const command = new CancelSubscriptionCommand(
      id,
      dto.reason,
      dto.cancelAtPeriodEnd,
      dto.feedback,
    );
    await this.commandBus.execute(command);
  }

  @Post(':id/items')
  @HttpCode(HttpStatus.CREATED)
  async addItem(
    @Param('id') id: string,
    @Body() dto: AddItemDto,
  ): Promise<{ id: string }> {
    const command = new AddSubscriptionItemCommand(id, {
      productId: dto.productId,
      variantId: dto.variantId,
      name: dto.name,
      quantity: dto.quantity,
      unitPrice: dto.unitPrice,
      currency: dto.currency,
    });

    const itemId = await this.commandBus.execute<
      AddSubscriptionItemCommand,
      string
    >(command);
    return { id: itemId };
  }

  @Delete(':id/items/:itemId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async removeItem(
    @Param('id') id: string,
    @Param('itemId') itemId: string,
  ): Promise<void> {
    const command = new RemoveSubscriptionItemCommand(id, itemId);
    await this.commandBus.execute(command);
  }

  @Put(':id/payment-method')
  @HttpCode(HttpStatus.NO_CONTENT)
  async updatePaymentMethod(
    @Param('id') id: string,
    @Body() dto: UpdatePaymentMethodDto,
  ): Promise<void> {
    const command = new UpdatePaymentMethodCommand(id, dto.paymentMethodId);
    await this.commandBus.execute(command);
  }
}
