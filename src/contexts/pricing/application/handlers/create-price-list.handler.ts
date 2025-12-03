import {
  CommandHandlerFor,
  ICommandHandler,
} from '../../../../shared/application';
import { PriceList } from '../../domain/entities/price-list';
import { PriceListRepository } from '../../domain/repositories/price-list.repository';
import {
  PriceListId,
  PriceListType,
  PriceTier,
} from '../../domain/value-objects';
import { CreatePriceListCommand } from '../commands/create-price-list.command';
import { Money } from '../../../../shared/domain/money';

const typeMap: Record<string, PriceListType> = {
  base: PriceListType.STANDARD,
  sale: PriceListType.SALE,
  customer_group: PriceListType.B2B,
  volume: PriceListType.MEMBER,
};

@CommandHandlerFor(CreatePriceListCommand)
export class CreatePriceListHandler implements ICommandHandler<
  CreatePriceListCommand,
  string
> {
  constructor(private readonly priceListRepository: PriceListRepository) {}

  async execute(command: CreatePriceListCommand): Promise<string> {
    const id = PriceListId.generate();
    const type = typeMap[command.type] ?? PriceListType.STANDARD;

    const priceList = PriceList.create({
      id,
      name: command.name,
      type,
      currency: command.currency,
      priority: command.priority,
      validFrom: command.startDate,
      validUntil: command.endDate,
      customerGroupIds: command.customerGroupIds ?? [],
    });

    // Add entries - each entry has a base price and optional tiers
    for (const entry of command.entries) {
      const baseTier =
        entry.tiers.find((t) => t.minQuantity === 1) ?? entry.tiers[0];
      const basePrice = Money.create(baseTier.price, command.currency);

      const tiers = entry.tiers
        .filter((t) => t.minQuantity > 1)
        .map((t) =>
          PriceTier.create({
            minQuantity: t.minQuantity,
            maxQuantity: t.maxQuantity,
            priceAmount: t.price,
            currency: command.currency,
          }),
        );

      priceList.setPrice(entry.variantId, basePrice, tiers);
    }

    await this.priceListRepository.save(priceList);
    return id.value;
  }
}
