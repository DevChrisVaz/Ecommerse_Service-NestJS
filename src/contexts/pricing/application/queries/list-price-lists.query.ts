import { BaseQuery } from '../../../../shared/application';
import { PriceListDto } from '../dtos/price-list.dto';

export class ListPriceListsQuery extends BaseQuery<PriceListDto[]> {
  constructor(
    public readonly currency?: string,
    public readonly type?: string,
  ) {
    super();
  }
}
