import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Domain
import { ProductRepository } from './domain/repositories/product.repository';

// Application
import {
  ProductCommandHandlers,
  ProductQueryHandlers,
} from './application/handlers';

// Infrastructure
import { ProductEntity } from './infrastructure/persistence/product.entity';
import { ProductVariantEntity } from './infrastructure/persistence/product-variant.entity';
import { TypeOrmProductRepository } from './infrastructure/persistence/typeorm-product.repository';
import { ProductController } from './infrastructure/api/product.controller';

/**
 * Product bounded context module.
 * Handles product catalog management including variants and categories.
 */
@Module({
  imports: [TypeOrmModule.forFeature([ProductEntity, ProductVariantEntity])],
  controllers: [ProductController],
  providers: [
    // Repository
    {
      provide: ProductRepository,
      useClass: TypeOrmProductRepository,
    },

    // Command Handlers
    ...ProductCommandHandlers,

    // Query Handlers
    ...ProductQueryHandlers,
  ],
  exports: [ProductRepository],
})
export class ProductModule {}
