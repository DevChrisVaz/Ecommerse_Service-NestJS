import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SharedApplicationModule } from '../../shared/application/shared-application.module';
import {
  PaymentEntity,
  PaymentMethodEntity,
} from './infrastructure/persistence/entities';
import {
  TypeOrmPaymentRepository,
  TypeOrmPaymentMethodRepository,
} from './infrastructure/persistence/repositories';
import { PaymentRepository } from './domain/repositories/payment.repository';
import { PaymentMethodRepository } from './domain/repositories/payment-method.repository';
import { PaymentGateway } from './domain/services/payment-gateway';
import { StripeAdapter } from './infrastructure/gateways/stripe.adapter';
import {
  PaymentCommandHandlers,
  PaymentQueryHandlers,
} from './application/handlers';
import {
  PaymentController,
  PaymentMethodController,
} from './infrastructure/api';

@Module({
  imports: [
    TypeOrmModule.forFeature([PaymentEntity, PaymentMethodEntity]),
    SharedApplicationModule,
  ],
  controllers: [PaymentController, PaymentMethodController],
  providers: [
    // Repositories
    {
      provide: PaymentRepository,
      useClass: TypeOrmPaymentRepository,
    },
    {
      provide: PaymentMethodRepository,
      useClass: TypeOrmPaymentMethodRepository,
    },
    // Payment Gateway
    {
      provide: PaymentGateway,
      useClass: StripeAdapter,
    },
    // Handlers
    ...PaymentCommandHandlers,
    ...PaymentQueryHandlers,
  ],
  exports: [PaymentRepository, PaymentMethodRepository, PaymentGateway],
})
export class PaymentModule {}
