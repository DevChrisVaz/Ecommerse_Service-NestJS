import { Injectable } from '@nestjs/common';
import {
  CommandHandler,
  CommandHandlerFor,
} from '../../../../shared/application/command-handler';
import { UnitOfWork } from '../../../../shared/application/unit-of-work';
import { EventBus } from '../../../../shared/application/event-bus';
import {
  CreateProductCommand,
  CreateProductResult,
} from '../commands/create-product.command';
import { Product } from '../../domain/entities/product';
import { ProductRepository } from '../../domain/repositories/product.repository';

@Injectable()
@CommandHandlerFor(CreateProductCommand)
export class CreateProductHandler implements CommandHandler<
  CreateProductCommand,
  CreateProductResult
> {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateProductCommand): Promise<CreateProductResult> {
    const { input } = command;

    return this.unitOfWork.transaction(async () => {
      const product = Product.create({
        name: input.name,
        description: input.description,
        categoryIds: input.categoryIds,
      });

      await this.productRepository.save(product);

      // Publish domain events
      for (const event of product.domainEvents) {
        await this.eventBus.publish(event);
      }
      product.clearDomainEvents();

      return { productId: product.id.value };
    });
  }
}
