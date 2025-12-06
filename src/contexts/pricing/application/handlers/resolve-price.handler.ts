import { QueryHandlerFor, IQueryHandler } from '../../../../shared/application';
import { PriceResolver } from '../../domain/services/price-resolver';
import { ResolvePriceQuery } from '../queries/resolve-price.query';
import { ResolvedPriceResponseDto } from '../../infrastructure/api/dto';

@QueryHandlerFor(ResolvePriceQuery)
export class ResolvePriceHandler implements IQueryHandler<
  ResolvePriceQuery,
  ResolvedPriceResponseDto | null
> {
  constructor(private readonly priceResolver: PriceResolver) {}

  async execute(
    query: ResolvePriceQuery,
  ): Promise<ResolvedPriceResponseDto | null> {
    const resolved = await this.priceResolver.resolvePrice({
      variantId: query.variantId,
      quantity: query.quantity,
      customerGroupId: query.customerGroupId,
      currency: query.currency,
    });

    if (!resolved) {
      return null;
    }

    return {
      amount: resolved.price.amount,
      currency: resolved.price.currency,
      priceListId: resolved.priceListId,
      priceListName: resolved.priceListName,
      priceListType: resolved.priceListType,
    };
  }
}
