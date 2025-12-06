import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Shared modules (must be imported first)
import { SharedInfrastructureModule } from './shared/infrastructure/shared-infrastructure.module';

// Context modules
import { CartModule } from './contexts/cart/cart.module';
import { InventoryModule } from './contexts/inventory/inventory.module';
import { OrderModule } from './contexts/order/order.module';
import { PaymentModule } from './contexts/payment/payment.module';
import { PricingModule } from './contexts/pricing/pricing.module';
import { ProductModule } from './contexts/product/product.module';
import { PromotionModule } from './contexts/promotion/promotion.module';
import { SubscriptionModule } from './contexts/subscription/subscription.module';

@Module({
  imports: [
    // Infrastructure (global - provides TypeORM, Config, CQRS buses)
    SharedInfrastructureModule,

    // Domain contexts
    CartModule,
    InventoryModule,
    OrderModule,
    PaymentModule,
    PricingModule,
    ProductModule,
    PromotionModule,
    SubscriptionModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
