import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SharedApplicationModule } from '../../shared/application/shared-application.module';
import { StockItemRepository } from './domain/repositories/stock-item.repository';
import { StockItemEntity } from './infrastructure/persistence/stock-item.entity';
import { ReservationEntity } from './infrastructure/persistence/reservation.entity';
import { TypeOrmStockItemRepository } from './infrastructure/persistence/typeorm-stock-item.repository';
import {
  InventoryCommandHandlers,
  InventoryQueryHandlers,
} from './application/handlers';
import { InventoryController } from './infrastructure/api/inventory.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([StockItemEntity, ReservationEntity]),
    SharedApplicationModule,
  ],
  controllers: [InventoryController],
  providers: [
    { provide: StockItemRepository, useClass: TypeOrmStockItemRepository },
    ...InventoryCommandHandlers,
    ...InventoryQueryHandlers,
  ],
  exports: [StockItemRepository],
})
export class InventoryModule {}
