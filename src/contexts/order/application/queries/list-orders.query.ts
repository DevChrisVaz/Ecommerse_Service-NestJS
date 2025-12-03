import { BaseQuery } from '../../../../shared/application';
import { OrderResponseDto } from '../../infrastructure/api/dto';

export class ListOrdersQuery extends BaseQuery<OrderResponseDto[]> {
  constructor(
    public readonly customerId?: string,
    public readonly status?: string,
  ) {
    super();
  }
}
