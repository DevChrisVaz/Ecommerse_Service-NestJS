import { BaseQuery } from '../../../../shared/application';
import { ResolvedPriceResponseDto } from '../../infrastructure/api/dto';

export class ResolvePriceQuery extends BaseQuery<ResolvedPriceResponseDto | null> {
  constructor(
    public readonly variantId: string,
    public readonly quantity: number,
    public readonly customerGroupId?: string,
    public readonly currency?: string,
  ) {
    super();
  }
}
