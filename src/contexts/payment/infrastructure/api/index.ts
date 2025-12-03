import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  Headers,
  HttpCode,
  HttpStatus,
  Req,
} from '@nestjs/common';
import type { RawBodyRequest } from '@nestjs/common';
import type { Request } from 'express';
import { CommandBus, QueryBus } from '../../../../shared/application';
import {
  CreatePaymentCommand,
  CreatePaymentIntentCommand,
  CapturePaymentCommand,
  RefundPaymentCommand,
  CancelPaymentCommand,
  AddPaymentMethodCommand,
  RemovePaymentMethodCommand,
  SetDefaultPaymentMethodCommand,
} from '../../application/commands';
import {
  GetPaymentQuery,
  GetPaymentsByOrderQuery,
  GetPaymentsByCustomerQuery,
  GetPaymentMethodsQuery,
  GetPaymentMethodQuery,
} from '../../application/queries';
import {
  PaymentDto,
  PaymentMethodDto,
  PaymentIntentDto,
} from '../../application/dtos';

// Request DTOs
class CreatePaymentDto {
  orderId!: string;
  customerId!: string;
  amount!: number;
  currency!: string;
  paymentMethodId?: string;
  metadata?: Record<string, unknown>;
}

class CreatePaymentIntentDto {
  orderId!: string;
  customerId!: string;
  amount!: number;
  currency!: string;
  paymentMethodToken?: string;
  metadata?: Record<string, unknown>;
}

class CapturePaymentDto {
  amount?: number;
}

class RefundPaymentDto {
  amount!: number;
  reason!: string;
}

class CancelPaymentDto {
  reason!: string;
}

class AddPaymentMethodDto {
  customerId!: string;
  paymentMethodToken!: string;
  setAsDefault?: boolean;
}

@Controller('payments')
export class PaymentController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createPayment(@Body() dto: CreatePaymentDto): Promise<{ id: string }> {
    const command = new CreatePaymentCommand(
      dto.orderId,
      dto.customerId,
      dto.amount,
      dto.currency,
      dto.paymentMethodId,
      dto.metadata,
    );

    const id = await this.commandBus.execute<CreatePaymentCommand, string>(
      command,
    );
    return { id };
  }

  @Post('intent')
  @HttpCode(HttpStatus.CREATED)
  async createPaymentIntent(
    @Body() dto: CreatePaymentIntentDto,
  ): Promise<PaymentIntentDto> {
    const command = new CreatePaymentIntentCommand(
      dto.orderId,
      dto.customerId,
      dto.amount,
      dto.currency,
      dto.paymentMethodToken,
      dto.metadata,
    );

    return this.commandBus.execute<
      CreatePaymentIntentCommand,
      PaymentIntentDto
    >(command);
  }

  @Get(':id')
  async getPayment(@Param('id') id: string): Promise<PaymentDto | null> {
    const query = new GetPaymentQuery(id);
    return this.queryBus.execute(query);
  }

  @Get('order/:orderId')
  async getPaymentsByOrder(
    @Param('orderId') orderId: string,
  ): Promise<PaymentDto[]> {
    const query = new GetPaymentsByOrderQuery(orderId);
    return this.queryBus.execute(query);
  }

  @Get('customer/:customerId')
  async getPaymentsByCustomer(
    @Param('customerId') customerId: string,
  ): Promise<PaymentDto[]> {
    const query = new GetPaymentsByCustomerQuery(customerId);
    return this.queryBus.execute(query);
  }

  @Post(':id/capture')
  @HttpCode(HttpStatus.NO_CONTENT)
  async capturePayment(
    @Param('id') id: string,
    @Body() dto: CapturePaymentDto,
  ): Promise<void> {
    const command = new CapturePaymentCommand(id, dto.amount);
    await this.commandBus.execute(command);
  }

  @Post(':id/refund')
  async refundPayment(
    @Param('id') id: string,
    @Body() dto: RefundPaymentDto,
  ): Promise<{ refundId: string }> {
    const command = new RefundPaymentCommand(id, dto.amount, dto.reason);
    const refundId = await this.commandBus.execute<
      RefundPaymentCommand,
      string
    >(command);
    return { refundId };
  }

  @Post(':id/cancel')
  @HttpCode(HttpStatus.NO_CONTENT)
  async cancelPayment(
    @Param('id') id: string,
    @Body() dto: CancelPaymentDto,
  ): Promise<void> {
    const command = new CancelPaymentCommand(id, dto.reason);
    await this.commandBus.execute(command);
  }

  @Post('webhook')
  @HttpCode(HttpStatus.OK)
  handleWebhook(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    @Req() _req: RawBodyRequest<Request>,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    @Headers('stripe-signature') _signature: string,
  ): { received: boolean } {
    // Process webhook payload
    // const rawBody = req.rawBody?.toString() || '';
    // const command = new ProcessWebhookCommand(rawBody, signature, 'stripe');
    // await this.commandBus.execute(command);

    return { received: true };
  }
}

@Controller('payment-methods')
export class PaymentMethodController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async addPaymentMethod(
    @Body() dto: AddPaymentMethodDto,
  ): Promise<{ id: string }> {
    const command = new AddPaymentMethodCommand(
      dto.customerId,
      dto.paymentMethodToken,
      dto.setAsDefault,
    );

    const id = await this.commandBus.execute<AddPaymentMethodCommand, string>(
      command,
    );
    return { id };
  }

  @Get(':id')
  async getPaymentMethod(
    @Param('id') id: string,
  ): Promise<PaymentMethodDto | null> {
    const query = new GetPaymentMethodQuery(id);
    return this.queryBus.execute(query);
  }

  @Get('customer/:customerId')
  async getPaymentMethods(
    @Param('customerId') customerId: string,
  ): Promise<PaymentMethodDto[]> {
    const query = new GetPaymentMethodsQuery(customerId);
    return this.queryBus.execute(query);
  }

  @Post(':id/default')
  @HttpCode(HttpStatus.NO_CONTENT)
  async setDefaultPaymentMethod(
    @Param('id') id: string,
    @Body('customerId') customerId: string,
  ): Promise<void> {
    const command = new SetDefaultPaymentMethodCommand(id, customerId);
    await this.commandBus.execute(command);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async removePaymentMethod(
    @Param('id') id: string,
    @Body('customerId') customerId: string,
  ): Promise<void> {
    const command = new RemovePaymentMethodCommand(id, customerId);
    await this.commandBus.execute(command);
  }
}
