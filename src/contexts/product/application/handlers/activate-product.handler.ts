import { Injectable } from '@nestjs/common';
import {
  CommandHandler,
  CommandHandlerFor,
} from '../../../../shared/application/command-handler';
import { UnitOfWork } from '../../../../shared/application/unit-of-work';
import { EventBus } from '../../../../shared/application/event-bus';
import { EntityNotFoundError } from '../../../../shared/domain/errors';
import { ActivateProductCommand } from '../commands/activate-product.command';
import { ProductRepository } from '../../domain/repositories/product.repository';
import { ProductId } from '../../domain/value-objects';

@Injectable()
@CommandHandlerFor(ActivateProductCommand)
export class ActivateProductHandler implements CommandHandler<
  ActivateProductCommand,
  void
> {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: ActivateProductCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const product = await this.productRepository.findById(
        ProductId.create(command.productId),
      );

      if (!product) {
        throw new EntityNotFoundError('Product', command.productId);
      }

      product.activate();

      await this.productRepository.save(product);

      for (const event of product.domainEvents) {
        await this.eventBus.publish(event);
      }
      product.clearDomainEvents();
    });
  }
}
