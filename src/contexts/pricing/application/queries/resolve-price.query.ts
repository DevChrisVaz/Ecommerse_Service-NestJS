import { BaseQuery } from '../../../../shared/application';
import { ResolvedPriceDto } from '../dtos/resolved-price.dto';

export class ResolvePriceQuery extends BaseQuery<ResolvedPriceDto | null> {
  constructor(
    public readonly variantId: string,
    public readonly quantity: number,
    public readonly customerGroupId?: string,
    public readonly currency?: string,
  ) {
    super();
  }
}
