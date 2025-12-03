import { Module, Global } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TerminusModule } from '@nestjs/terminus';

// Config
import appConfig from './config/app.config';
import databaseConfig from './config/database.config';

// Persistence
import { TypeOrmUnitOfWork } from './persistence/typeorm-unit-of-work';
import { OutboxEvent } from './persistence/outbox.entity';
import { OutboxService } from './persistence/outbox.service';

// Cache
import { RedisCacheService } from './cache/redis-cache.service';

// Logging
import { StructuredLogger } from './logging/logger.service';

// Metrics
import { MetricsService } from './metrics/metrics.service';
import { MetricsController } from './metrics/metrics.controller';

// Application layer
import { UnitOfWork } from '../application/unit-of-work';
import { CommandBus, InMemoryCommandBus } from '../application/command-bus';
import { QueryBus, InMemoryQueryBus } from '../application/query-bus';
import { EventBus, InMemoryEventBus } from '../application/event-bus';

// Controllers
import { HealthController } from './api/controllers/health.controller';

/**
 * Shared infrastructure module providing cross-cutting concerns.
 * This module is global and its exports are available throughout the application.
 */
@Global()
@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, databaseConfig],
      envFilePath: ['.env.local', '.env'],
    }),

    // Database
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const dbConfig =
          configService.get<Record<string, unknown>>('database') ?? {};
        return {
          ...dbConfig,
          autoLoadEntities: true,
        };
      },
    }),
    TypeOrmModule.forFeature([OutboxEvent]),

    // Health checks
    TerminusModule,
  ],
  controllers: [HealthController, MetricsController],
  providers: [
    // Persistence
    {
      provide: UnitOfWork,
      useClass: TypeOrmUnitOfWork,
    },
    OutboxService,

    // Cache
    RedisCacheService,

    // Logging
    StructuredLogger,

    // Metrics
    MetricsService,

    // CQRS Buses
    {
      provide: CommandBus,
      useClass: InMemoryCommandBus,
    },
    {
      provide: QueryBus,
      useClass: InMemoryQueryBus,
    },
    {
      provide: EventBus,
      useClass: InMemoryEventBus,
    },
  ],
  exports: [
    UnitOfWork,
    OutboxService,
    RedisCacheService,
    StructuredLogger,
    MetricsService,
    CommandBus,
    QueryBus,
    EventBus,
    TypeOrmModule,
  ],
})
export class SharedInfrastructureModule {}
