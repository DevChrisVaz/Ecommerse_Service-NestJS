import {
  CommandHandlerFor,
  ICommandHandler,
} from '../../../../shared/application';
import { PriceListRepository } from '../../domain/repositories/price-list.repository';
import { PriceListId, PriceTier } from '../../domain/value-objects';
import { UpdatePriceListCommand } from '../commands/update-price-list.command';
import { Money } from '../../../../shared/domain/money';
import { NotFoundError } from '../../../../shared/domain/errors';

@CommandHandlerFor(UpdatePriceListCommand)
export class UpdatePriceListHandler implements ICommandHandler<
  UpdatePriceListCommand,
  void
> {
  constructor(private readonly priceListRepository: PriceListRepository) {}

  async execute(command: UpdatePriceListCommand): Promise<void> {
    const id = PriceListId.create(command.priceListId);
    const priceList = await this.priceListRepository.findById(id);

    if (!priceList) {
      throw new NotFoundError('PriceList', command.priceListId);
    }

    // Note: The domain entity doesn't support updating name/priority/validity
    // These would need to be added to the domain if needed

    if (command.entries !== undefined) {
      // Remove existing entries and add new ones
      for (const existingEntry of priceList.entries) {
        priceList.removePrice(existingEntry.variantId);
      }

      for (const entry of command.entries) {
        const baseTier =
          entry.tiers.find((t) => t.minQuantity === 1) ?? entry.tiers[0];
        const basePrice = Money.create(baseTier.price, priceList.currency);

        const tiers = entry.tiers
          .filter((t) => t.minQuantity > 1)
          .map((t) =>
            PriceTier.create({
              minQuantity: t.minQuantity,
              maxQuantity: t.maxQuantity,
              priceAmount: t.price,
              currency: priceList.currency,
            }),
          );

        priceList.setPrice(entry.variantId, basePrice, tiers);
      }
    }

    await this.priceListRepository.save(priceList);
  }
}
