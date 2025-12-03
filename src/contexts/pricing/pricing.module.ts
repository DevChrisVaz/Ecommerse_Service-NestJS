import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SharedApplicationModule } from '../../shared/application/shared-application.module';
import {
  PriceListEntity,
  PriceEntryEntity,
} from './infrastructure/persistence/entities';
import { TypeOrmPriceListRepository } from './infrastructure/persistence/repositories';
import { PriceListRepository } from './domain/repositories/price-list.repository';
import { PriceResolver } from './domain/services/price-resolver';
import {
  PricingCommandHandlers,
  PricingQueryHandlers,
} from './application/handlers';
import { PricingController } from './infrastructure/api/pricing.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([PriceListEntity, PriceEntryEntity]),
    SharedApplicationModule,
  ],
  controllers: [PricingController],
  providers: [
    // Repository
    {
      provide: PriceListRepository,
      useClass: TypeOrmPriceListRepository,
    },
    // Domain services
    PriceResolver,
    // Handlers
    ...PricingCommandHandlers,
    ...PricingQueryHandlers,
  ],
  exports: [PriceListRepository, PriceResolver],
})
export class PricingModule {}
