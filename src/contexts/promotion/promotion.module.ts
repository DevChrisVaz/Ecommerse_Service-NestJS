import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SharedApplicationModule } from '../../shared/application/shared-application.module';
import { PromotionEntity } from './infrastructure/persistence/entities';
import { TypeOrmPromotionRepository } from './infrastructure/persistence/repositories';
import { PromotionRepository } from './domain/repositories';
import { PromotionEvaluationService } from './domain/services';
import {
  PromotionCommandHandlers,
  PromotionQueryHandlers,
} from './application/handlers';
import { PromotionController } from './infrastructure/api';

@Module({
  imports: [
    TypeOrmModule.forFeature([PromotionEntity]),
    SharedApplicationModule,
  ],
  controllers: [PromotionController],
  providers: [
    // Repository
    {
      provide: PromotionRepository,
      useClass: TypeOrmPromotionRepository,
    },
    // Domain Services
    PromotionEvaluationService,
    // Handlers
    ...PromotionCommandHandlers,
    ...PromotionQueryHandlers,
  ],
  exports: [PromotionRepository, PromotionEvaluationService],
})
export class PromotionModule {}
