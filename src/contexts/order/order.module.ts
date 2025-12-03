import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SharedApplicationModule } from '../../shared/application/shared-application.module';
import {
  OrderEntity,
  OrderItemEntity,
  OrderEventEntity,
  OrderNoteEntity,
} from './infrastructure/persistence/entities';
import {
  TypeOrmOrderRepository,
  TypeOrmOrderEventStore,
} from './infrastructure/persistence/repositories';
import {
  OrderRepository,
  OrderEventStore,
} from './domain/repositories/order.repository';
import {
  OrderCommandHandlers,
  OrderQueryHandlers,
} from './application/handlers';
import { OrderController } from './infrastructure/api/order.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      OrderEntity,
      OrderItemEntity,
      OrderEventEntity,
      OrderNoteEntity,
    ]),
    SharedApplicationModule,
  ],
  controllers: [OrderController],
  providers: [
    // Repositories
    {
      provide: OrderRepository,
      useClass: TypeOrmOrderRepository,
    },
    {
      provide: OrderEventStore,
      useClass: TypeOrmOrderEventStore,
    },
    // Handlers
    ...OrderCommandHandlers,
    ...OrderQueryHandlers,
  ],
  exports: [OrderRepository, OrderEventStore],
})
export class OrderModule {}
