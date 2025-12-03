import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SharedApplicationModule } from '../../shared/application/shared-application.module';
import {
  CartEntity,
  CartItemEntity,
} from './infrastructure/persistence/entities';
import { TypeOrmCartRepository } from './infrastructure/persistence/repositories';
import { CartRepository } from './domain/repositories/cart.repository';
import { CartCommandHandlers, CartQueryHandlers } from './application/handlers';
import { CartController } from './infrastructure/api/cart.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([CartEntity, CartItemEntity]),
    SharedApplicationModule,
  ],
  controllers: [CartController],
  providers: [
    // Repository
    {
      provide: CartRepository,
      useClass: TypeOrmCartRepository,
    },
    // Handlers
    ...CartCommandHandlers,
    ...CartQueryHandlers,
  ],
  exports: [CartRepository],
})
export class CartModule {}
