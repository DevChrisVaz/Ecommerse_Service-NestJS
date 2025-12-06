import { Injectable } from '@nestjs/common';
import {
  CommandHandler,
  CommandHandlerFor,
  QueryHandler,
  QueryHandlerFor,
  EventBus,
  UnitOfWork,
} from '../../../../shared/application';
import { EntityNotFoundError } from '../../../../shared/domain/errors';
import { Identifier } from '../../../../shared/domain/identifier';
import { Payment } from '../../domain/entities/payment';
import { PaymentMethod } from '../../domain/entities/payment-method';
import { PaymentRepository } from '../../domain/repositories/payment.repository';
import { PaymentMethodRepository } from '../../domain/repositories/payment-method.repository';
import { PaymentGateway } from '../../domain/services/payment-gateway';
import { PaymentMethodType } from '../../domain/value-objects';
import {
  CreatePaymentCommand,
  CreatePaymentIntentCommand,
  AuthorizePaymentCommand,
  CapturePaymentCommand,
  RefundPaymentCommand,
  CancelPaymentCommand,
  AddPaymentMethodCommand,
  RemovePaymentMethodCommand,
  SetDefaultPaymentMethodCommand,
} from '../commands';
import {
  GetPaymentQuery,
  GetPaymentsByOrderQuery,
  GetPaymentsByCustomerQuery,
  GetPaymentMethodsQuery,
  GetPaymentMethodQuery,
} from '../queries';
import {
  PaymentResponseDto,
  PaymentMethodResponseDto,
  PaymentIntentResponseDto,
  mapPaymentToResponseDto,
  mapPaymentMethodToResponseDto,
} from '../../infrastructure/api/dto';

// Command Handlers

@Injectable()
@CommandHandlerFor(CreatePaymentCommand)
export class CreatePaymentHandler implements CommandHandler<
  CreatePaymentCommand,
  string
> {
  constructor(
    private readonly paymentRepository: PaymentRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreatePaymentCommand): Promise<string> {
    const payment = Payment.create({
      orderId: command.orderId,
      customerId: command.customerId,
      amount: command.amount,
      currency: command.currency,
      paymentMethodId: command.paymentMethodId,
      metadata: command.metadata,
    });

    await this.unitOfWork.transaction(async () => {
      await this.paymentRepository.save(payment);
      for (const event of payment.domainEvents) {
        await this.eventBus.publish(event);
      }
      payment.clearDomainEvents();
    });

    return payment.id.value;
  }
}

@Injectable()
@CommandHandlerFor(CreatePaymentIntentCommand)
export class CreatePaymentIntentHandler implements CommandHandler<
  CreatePaymentIntentCommand,
  PaymentIntentResponseDto
> {
  constructor(private readonly paymentGateway: PaymentGateway) {}

  async execute(
    command: CreatePaymentIntentCommand,
  ): Promise<PaymentIntentResponseDto> {
    const response = await this.paymentGateway.createPaymentIntent({
      amount: command.amount,
      currency: command.currency,
      customerId: command.customerId,
      paymentMethodToken: command.paymentMethodToken,
      metadata: {
        orderId: command.orderId,
        ...command.metadata,
      },
      idempotencyKey: `${command.orderId}-${Date.now()}`,
    });

    return {
      clientSecret: response.clientSecret,
      intentId: response.intentId,
      status: response.status,
    };
  }
}

@Injectable()
@CommandHandlerFor(AuthorizePaymentCommand)
export class AuthorizePaymentHandler implements CommandHandler<
  AuthorizePaymentCommand,
  void
> {
  constructor(
    private readonly paymentRepository: PaymentRepository,
    private readonly paymentGateway: PaymentGateway,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: AuthorizePaymentCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const payment = await this.paymentRepository.findById(command.paymentId);
      if (!payment) {
        throw new EntityNotFoundError('Payment', command.paymentId);
      }

      const response = await this.paymentGateway.authorizePayment({
        amount: payment.amount.amount,
        currency: payment.amount.currency,
        paymentMethodToken: command.paymentMethodToken,
        customerId: payment.customerId,
        orderId: payment.orderId,
        idempotencyKey: `auth-${payment.id.value}`,
      });

      if (response.success && response.transactionId) {
        payment.authorize(
          this.paymentGateway.gatewayId,
          response.transactionId,
          response.authorizationCode,
          response.metadata,
        );
      } else {
        payment.fail(
          response.errorCode || 'UNKNOWN',
          response.errorMessage || 'Authorization failed',
        );
      }

      await this.paymentRepository.save(payment);
      for (const event of payment.domainEvents) {
        await this.eventBus.publish(event);
      }
      payment.clearDomainEvents();
    });
  }
}

@Injectable()
@CommandHandlerFor(CapturePaymentCommand)
export class CapturePaymentHandler implements CommandHandler<
  CapturePaymentCommand,
  void
> {
  constructor(
    private readonly paymentRepository: PaymentRepository,
    private readonly paymentGateway: PaymentGateway,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CapturePaymentCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const payment = await this.paymentRepository.findById(command.paymentId);
      if (!payment) {
        throw new EntityNotFoundError('Payment', command.paymentId);
      }

      if (!payment.gatewayTransactionId) {
        throw new Error('Payment has not been authorized');
      }

      const response = await this.paymentGateway.capturePayment({
        transactionId: payment.gatewayTransactionId.transactionId,
        amount: command.amount,
        idempotencyKey: `capture-${payment.id.value}-${Date.now()}`,
      });

      if (response.success) {
        payment.capture(command.amount, response.transactionId);
      } else {
        payment.fail(
          response.errorCode || 'CAPTURE_FAILED',
          response.errorMessage || 'Capture failed',
        );
      }

      await this.paymentRepository.save(payment);
      for (const event of payment.domainEvents) {
        await this.eventBus.publish(event);
      }
      payment.clearDomainEvents();
    });
  }
}

@Injectable()
@CommandHandlerFor(RefundPaymentCommand)
export class RefundPaymentHandler implements CommandHandler<
  RefundPaymentCommand,
  string
> {
  constructor(
    private readonly paymentRepository: PaymentRepository,
    private readonly paymentGateway: PaymentGateway,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: RefundPaymentCommand): Promise<string> {
    let refundId = '';

    await this.unitOfWork.transaction(async () => {
      const payment = await this.paymentRepository.findById(command.paymentId);
      if (!payment) {
        throw new EntityNotFoundError('Payment', command.paymentId);
      }

      if (!payment.gatewayTransactionId) {
        throw new Error('Payment has no gateway transaction');
      }

      const response = await this.paymentGateway.refundPayment({
        transactionId: payment.gatewayTransactionId.transactionId,
        amount: command.amount,
        reason: command.reason,
        idempotencyKey: `refund-${payment.id.value}-${Date.now()}`,
      });

      if (!response.success) {
        throw new Error(response.errorMessage || 'Refund failed');
      }

      refundId = Identifier.generateUUID();
      payment.refund(
        refundId,
        command.amount,
        command.reason,
        response.refundId,
      );

      await this.paymentRepository.save(payment);
      for (const event of payment.domainEvents) {
        await this.eventBus.publish(event);
      }
      payment.clearDomainEvents();
    });

    return refundId;
  }
}

@Injectable()
@CommandHandlerFor(CancelPaymentCommand)
export class CancelPaymentHandler implements CommandHandler<
  CancelPaymentCommand,
  void
> {
  constructor(
    private readonly paymentRepository: PaymentRepository,
    private readonly paymentGateway: PaymentGateway,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CancelPaymentCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const payment = await this.paymentRepository.findById(command.paymentId);
      if (!payment) {
        throw new EntityNotFoundError('Payment', command.paymentId);
      }

      if (payment.gatewayTransactionId) {
        const response = await this.paymentGateway.cancelPayment({
          transactionId: payment.gatewayTransactionId.transactionId,
          reason: command.reason,
        });

        if (!response.success) {
          throw new Error(response.errorMessage || 'Cancel failed');
        }
      }

      payment.cancel(command.reason);

      await this.paymentRepository.save(payment);
      for (const event of payment.domainEvents) {
        await this.eventBus.publish(event);
      }
      payment.clearDomainEvents();
    });
  }
}

@Injectable()
@CommandHandlerFor(AddPaymentMethodCommand)
export class AddPaymentMethodHandler implements CommandHandler<
  AddPaymentMethodCommand,
  string
> {
  constructor(
    private readonly paymentMethodRepository: PaymentMethodRepository,
    private readonly paymentGateway: PaymentGateway,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: AddPaymentMethodCommand): Promise<string> {
    let methodId = '';

    await this.unitOfWork.transaction(async () => {
      const response = await this.paymentGateway.savePaymentMethod({
        customerId: command.customerId,
        paymentMethodToken: command.paymentMethodToken,
        setAsDefault: command.setAsDefault,
      });

      // If setting as default, unset other defaults
      if (command.setAsDefault) {
        const existingMethods =
          await this.paymentMethodRepository.findActiveByCustomerId(
            command.customerId,
          );
        for (const method of existingMethods) {
          if (method.isDefault) {
            method.unsetDefault();
            await this.paymentMethodRepository.save(method);
          }
        }
      }

      const paymentMethod = PaymentMethod.create({
        customerId: command.customerId,
        type: response.type,
        gatewayToken: command.paymentMethodToken,
        cardInfo:
          response.type === PaymentMethodType.CARD &&
          response.cardBrand &&
          response.last4
            ? {
                brand: response.cardBrand,
                last4: response.last4,
                expiryMonth: response.expiryMonth || 12,
                expiryYear: response.expiryYear || 2030,
              }
            : undefined,
        isDefault: command.setAsDefault,
      });

      await this.paymentMethodRepository.save(paymentMethod);
      for (const event of paymentMethod.domainEvents) {
        await this.eventBus.publish(event);
      }
      paymentMethod.clearDomainEvents();

      methodId = paymentMethod.id.value;
    });

    return methodId;
  }
}

@Injectable()
@CommandHandlerFor(RemovePaymentMethodCommand)
export class RemovePaymentMethodHandler implements CommandHandler<
  RemovePaymentMethodCommand,
  void
> {
  constructor(
    private readonly paymentMethodRepository: PaymentMethodRepository,
    private readonly paymentGateway: PaymentGateway,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: RemovePaymentMethodCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const paymentMethod = await this.paymentMethodRepository.findById(
        command.paymentMethodId,
      );
      if (!paymentMethod) {
        throw new EntityNotFoundError('PaymentMethod', command.paymentMethodId);
      }

      if (paymentMethod.customerId !== command.customerId) {
        throw new Error('Payment method does not belong to customer');
      }

      await this.paymentGateway.deletePaymentMethod({
        paymentMethodId: paymentMethod.gatewayToken,
      });

      paymentMethod.remove();

      await this.paymentMethodRepository.save(paymentMethod);
      for (const event of paymentMethod.domainEvents) {
        await this.eventBus.publish(event);
      }
      paymentMethod.clearDomainEvents();
    });
  }
}

@Injectable()
@CommandHandlerFor(SetDefaultPaymentMethodCommand)
export class SetDefaultPaymentMethodHandler implements CommandHandler<
  SetDefaultPaymentMethodCommand,
  void
> {
  constructor(
    private readonly paymentMethodRepository: PaymentMethodRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: SetDefaultPaymentMethodCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const paymentMethod = await this.paymentMethodRepository.findById(
        command.paymentMethodId,
      );
      if (!paymentMethod) {
        throw new EntityNotFoundError('PaymentMethod', command.paymentMethodId);
      }

      if (paymentMethod.customerId !== command.customerId) {
        throw new Error('Payment method does not belong to customer');
      }

      // Unset other defaults
      const existingMethods =
        await this.paymentMethodRepository.findActiveByCustomerId(
          command.customerId,
        );
      for (const method of existingMethods) {
        if (method.isDefault && method.id.value !== command.paymentMethodId) {
          method.unsetDefault();
          await this.paymentMethodRepository.save(method);
        }
      }

      paymentMethod.setAsDefault();

      await this.paymentMethodRepository.save(paymentMethod);
      for (const event of paymentMethod.domainEvents) {
        await this.eventBus.publish(event);
      }
      paymentMethod.clearDomainEvents();
    });
  }
}

// Query Handlers

@Injectable()
@QueryHandlerFor(GetPaymentQuery)
export class GetPaymentQueryHandler implements QueryHandler<
  GetPaymentQuery,
  PaymentResponseDto | null
> {
  constructor(private readonly paymentRepository: PaymentRepository) {}

  async execute(query: GetPaymentQuery): Promise<PaymentResponseDto | null> {
    const payment = await this.paymentRepository.findById(query.paymentId);
    if (!payment) {
      return null;
    }
    return mapPaymentToResponseDto(payment);
  }
}

@Injectable()
@QueryHandlerFor(GetPaymentsByOrderQuery)
export class GetPaymentsByOrderQueryHandler implements QueryHandler<
  GetPaymentsByOrderQuery,
  PaymentResponseDto[]
> {
  constructor(private readonly paymentRepository: PaymentRepository) {}

  async execute(query: GetPaymentsByOrderQuery): Promise<PaymentResponseDto[]> {
    const payments = await this.paymentRepository.findByOrderId(query.orderId);
    return payments.map(mapPaymentToResponseDto);
  }
}

@Injectable()
@QueryHandlerFor(GetPaymentsByCustomerQuery)
export class GetPaymentsByCustomerQueryHandler implements QueryHandler<
  GetPaymentsByCustomerQuery,
  PaymentResponseDto[]
> {
  constructor(private readonly paymentRepository: PaymentRepository) {}

  async execute(
    query: GetPaymentsByCustomerQuery,
  ): Promise<PaymentResponseDto[]> {
    const payments = await this.paymentRepository.findByCustomerId(
      query.customerId,
    );
    // Apply pagination if needed
    const start = query.offset || 0;
    const end = query.limit ? start + query.limit : undefined;
    return payments.slice(start, end).map(mapPaymentToResponseDto);
  }
}

@Injectable()
@QueryHandlerFor(GetPaymentMethodsQuery)
export class GetPaymentMethodsQueryHandler implements QueryHandler<
  GetPaymentMethodsQuery,
  PaymentMethodResponseDto[]
> {
  constructor(
    private readonly paymentMethodRepository: PaymentMethodRepository,
  ) {}

  async execute(
    query: GetPaymentMethodsQuery,
  ): Promise<PaymentMethodResponseDto[]> {
    const methods = await this.paymentMethodRepository.findActiveByCustomerId(
      query.customerId,
    );
    return methods.map((m) =>
      mapPaymentMethodToResponseDto({
        id: m.id,
        customerId: m.customerId,
        type: m.type,
        displayName: m.displayName,
        cardInfo: m.cardInfo
          ? {
              brand: m.cardInfo.brand,
              last4: m.cardInfo.last4,
              expiryMonth: m.cardInfo.expiryMonth,
              expiryYear: m.cardInfo.expiryYear,
              holderName: m.cardInfo.holderName,
            }
          : undefined,
        isDefault: m.isDefault,
        isExpired: () => m.isExpired(),
        createdAt: m.createdAt,
      }),
    );
  }
}

@Injectable()
@QueryHandlerFor(GetPaymentMethodQuery)
export class GetPaymentMethodQueryHandler implements QueryHandler<
  GetPaymentMethodQuery,
  PaymentMethodResponseDto | null
> {
  constructor(
    private readonly paymentMethodRepository: PaymentMethodRepository,
  ) {}

  async execute(
    query: GetPaymentMethodQuery,
  ): Promise<PaymentMethodResponseDto | null> {
    const method = await this.paymentMethodRepository.findById(
      query.paymentMethodId,
    );
    if (!method) {
      return null;
    }
    return mapPaymentMethodToResponseDto({
      id: method.id,
      customerId: method.customerId,
      type: method.type,
      displayName: method.displayName,
      cardInfo: method.cardInfo
        ? {
            brand: method.cardInfo.brand,
            last4: method.cardInfo.last4,
            expiryMonth: method.cardInfo.expiryMonth,
            expiryYear: method.cardInfo.expiryYear,
            holderName: method.cardInfo.holderName,
          }
        : undefined,
      isDefault: method.isDefault,
      isExpired: () => method.isExpired(),
      createdAt: method.createdAt,
    });
  }
}

// Export arrays
export const PaymentCommandHandlers = [
  CreatePaymentHandler,
  CreatePaymentIntentHandler,
  AuthorizePaymentHandler,
  CapturePaymentHandler,
  RefundPaymentHandler,
  CancelPaymentHandler,
  AddPaymentMethodHandler,
  RemovePaymentMethodHandler,
  SetDefaultPaymentMethodHandler,
];

export const PaymentQueryHandlers = [
  GetPaymentQueryHandler,
  GetPaymentsByOrderQueryHandler,
  GetPaymentsByCustomerQueryHandler,
  GetPaymentMethodsQueryHandler,
  GetPaymentMethodQueryHandler,
];
