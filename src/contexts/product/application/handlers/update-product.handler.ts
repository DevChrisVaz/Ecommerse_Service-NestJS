import { Injectable } from '@nestjs/common';
import {
  CommandHandler,
  CommandHandlerFor,
} from '../../../../shared/application/command-handler';
import { UnitOfWork } from '../../../../shared/application/unit-of-work';
import { EventBus } from '../../../../shared/application/event-bus';
import { EntityNotFoundError } from '../../../../shared/domain/errors';
import { UpdateProductCommand } from '../commands/update-product.command';
import { ProductRepository } from '../../domain/repositories/product.repository';
import { ProductId } from '../../domain/value-objects';

@Injectable()
@CommandHandlerFor(UpdateProductCommand)
export class UpdateProductHandler implements CommandHandler<
  UpdateProductCommand,
  void
> {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: UpdateProductCommand): Promise<void> {
    const { input } = command;

    await this.unitOfWork.transaction(async () => {
      const product = await this.productRepository.findById(
        ProductId.create(input.productId),
      );

      if (!product) {
        throw new EntityNotFoundError('Product', input.productId);
      }

      product.updateDetails({
        name: input.name,
        description: input.description,
        categoryIds: input.categoryIds,
      });

      await this.productRepository.save(product);

      for (const event of product.domainEvents) {
        await this.eventBus.publish(event);
      }
      product.clearDomainEvents();
    });
  }
}
