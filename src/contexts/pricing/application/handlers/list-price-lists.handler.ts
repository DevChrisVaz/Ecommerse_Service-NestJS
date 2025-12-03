import { QueryHandlerFor, IQueryHandler } from '../../../../shared/application';
import { PriceListRepository } from '../../domain/repositories/price-list.repository';
import { ListPriceListsQuery } from '../queries/list-price-lists.query';
import { PriceListResponseDto } from '../../infrastructure/api/dto';

@QueryHandlerFor(ListPriceListsQuery)
export class ListPriceListsHandler implements IQueryHandler<
  ListPriceListsQuery,
  PriceListResponseDto[]
> {
  constructor(private readonly priceListRepository: PriceListRepository) {}

  async execute(query: ListPriceListsQuery): Promise<PriceListResponseDto[]> {
    const priceLists = await this.priceListRepository.findAll();

    return priceLists
      .filter((pl) => {
        if (query.currency && pl.currency !== query.currency) return false;
        if (query.type && pl.type.toString() !== query.type) return false;
        return true;
      })
      .map((priceList) => ({
        id: priceList.id.value,
        name: priceList.name,
        type: priceList.type.toString(),
        currency: priceList.currency,
        priority: priceList.priority,
        startDate: priceList.validFrom ?? undefined,
        endDate: priceList.validUntil ?? undefined,
        customerGroupIds: priceList.customerGroupIds,
        entries: priceList.entries.map((entry) => ({
          id: entry.id.value,
          variantId: entry.variantId,
          tiers: [
            {
              minQuantity: 1,
              price: entry.basePrice.amount,
              currency: entry.basePrice.currency,
            },
            ...entry.tiers.map((tier) => ({
              minQuantity: tier.minQuantity,
              maxQuantity: tier.maxQuantity ?? undefined,
              price: tier.priceAmount,
              currency: tier.currency,
            })),
          ],
        })),
        createdAt: priceList.createdAt,
        updatedAt: priceList.updatedAt,
      }));
  }
}
