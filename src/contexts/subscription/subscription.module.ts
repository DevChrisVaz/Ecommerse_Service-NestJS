import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SharedApplicationModule } from '../../shared/application/shared-application.module';
import {
  SubscriptionEntity,
  SubscriptionItemEntity,
} from './infrastructure/persistence/entities';
import { TypeOrmSubscriptionRepository } from './infrastructure/persistence/repositories';
import { SubscriptionRepository } from './domain/repositories';
import { SubscriptionBillingService } from './domain/services';
import {
  SubscriptionCommandHandlers,
  SubscriptionQueryHandlers,
} from './application/handlers';
import { SubscriptionController } from './infrastructure/api';

@Module({
  imports: [
    TypeOrmModule.forFeature([SubscriptionEntity, SubscriptionItemEntity]),
    SharedApplicationModule,
  ],
  controllers: [SubscriptionController],
  providers: [
    // Repository
    {
      provide: SubscriptionRepository,
      useClass: TypeOrmSubscriptionRepository,
    },
    // Domain Services
    SubscriptionBillingService,
    // Handlers
    ...SubscriptionCommandHandlers,
    ...SubscriptionQueryHandlers,
  ],
  exports: [SubscriptionRepository, SubscriptionBillingService],
})
export class SubscriptionModule {}
