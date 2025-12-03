import { Global, Module } from '@nestjs/common';
import { CommandBus, InMemoryCommandBus } from './command-bus';
import { QueryBus, InMemoryQueryBus } from './query-bus';
import { EventBus, InMemoryEventBus } from './event-bus';
import { UnitOfWork } from './unit-of-work';
import { TypeOrmUnitOfWork } from '../infrastructure/persistence/typeorm-unit-of-work';

/**
 * Shared application module providing CQRS infrastructure.
 * This module is global so it only needs to be imported once in AppModule.
 */
@Global()
@Module({
  providers: [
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
    {
      provide: UnitOfWork,
      useClass: TypeOrmUnitOfWork,
    },
  ],
  exports: [CommandBus, QueryBus, EventBus, UnitOfWork],
})
export class SharedApplicationModule {}
