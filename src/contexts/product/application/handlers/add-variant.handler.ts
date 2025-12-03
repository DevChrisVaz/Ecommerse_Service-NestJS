import { Injectable } from '@nestjs/common';
import {
  CommandHandler,
  CommandHandlerFor,
} from '../../../../shared/application/command-handler';
import { UnitOfWork } from '../../../../shared/application/unit-of-work';
import { EventBus } from '../../../../shared/application/event-bus';
import {
  EntityNotFoundError,
  BusinessRuleViolationError,
} from '../../../../shared/domain/errors';
import { Money } from '../../../../shared/domain/money';
import {
  AddVariantCommand,
  AddVariantResult,
} from '../commands/add-variant.command';
import { ProductRepository } from '../../domain/repositories/product.repository';
import { ProductId } from '../../domain/value-objects';

@Injectable()
@CommandHandlerFor(AddVariantCommand)
export class AddVariantHandler implements CommandHandler<
  AddVariantCommand,
  AddVariantResult
> {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: AddVariantCommand): Promise<AddVariantResult> {
    const { input } = command;

    return this.unitOfWork.transaction(async () => {
      const product = await this.productRepository.findById(
        ProductId.create(input.productId),
      );

      if (!product) {
        throw new EntityNotFoundError('Product', input.productId);
      }

      // Check if SKU already exists globally
      const skuExists = await this.productRepository.skuExists(
        input.sku,
        product.id,
      );
      if (skuExists) {
        throw new BusinessRuleViolationError(
          `SKU ${input.sku} is already in use by another product`,
          'GlobalSkuUniqueness',
        );
      }

      const variant = product.addVariant({
        sku: input.sku,
        attributes: input.attributes,
        basePrice: Money.create(
          input.basePrice.amount,
          input.basePrice.currency,
        ),
      });

      await this.productRepository.save(product);

      for (const event of product.domainEvents) {
        await this.eventBus.publish(event);
      }
      product.clearDomainEvents();

      return { variantId: variant.id.value };
    });
  }
}
