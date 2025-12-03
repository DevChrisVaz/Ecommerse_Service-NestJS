import { BaseQuery } from '../../../../shared/application';
import { PriceListResponseDto } from '../../infrastructure/api/dto';

export class ListPriceListsQuery extends BaseQuery<PriceListResponseDto[]> {
  constructor(
    public readonly currency?: string,
    public readonly type?: string,
  ) {
    super();
  }
}
