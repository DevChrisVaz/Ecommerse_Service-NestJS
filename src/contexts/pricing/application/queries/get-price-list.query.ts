import { BaseQuery } from '../../../../shared/application';
import { PriceListDto } from '../dtos/price-list.dto';

export class GetPriceListQuery extends BaseQuery<PriceListDto | null> {
  constructor(public readonly priceListId: string) {
    super();
  }
}
