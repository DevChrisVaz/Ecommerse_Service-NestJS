import { BaseQuery } from '../../../../shared/application';
import { PriceListResponseDto } from '../../infrastructure/api/dto';

export class GetPriceListQuery extends BaseQuery<PriceListResponseDto | null> {
  constructor(public readonly priceListId: string) {
    super();
  }
}
