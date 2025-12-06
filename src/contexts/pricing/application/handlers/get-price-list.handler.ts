import { QueryHandlerFor, IQueryHandler } from '../../../../shared/application';
import { PriceListRepository } from '../../domain/repositories/price-list.repository';
import { PriceListId } from '../../domain/value-objects';
import { GetPriceListQuery } from '../queries/get-price-list.query';
import { PriceListResponseDto } from '../../infrastructure/api/dto';

@QueryHandlerFor(GetPriceListQuery)
export class GetPriceListHandler implements IQueryHandler<
  GetPriceListQuery,
  PriceListResponseDto | null
> {
  constructor(private readonly priceListRepository: PriceListRepository) {}

  async execute(
    query: GetPriceListQuery,
  ): Promise<PriceListResponseDto | null> {
    const id = PriceListId.create(query.priceListId);
    const priceList = await this.priceListRepository.findById(id);

    if (!priceList) {
      return null;
    }

    return {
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
    };
  }
}
