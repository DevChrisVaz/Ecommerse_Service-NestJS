import { BaseQuery } from '../../../../shared/application';
import { OrderDto } from '../dtos/order.dto';

export class ListOrdersQuery extends BaseQuery<OrderDto[]> {
  constructor(
    public readonly customerId?: string,
    public readonly status?: string,
  ) {
    super();
  }
}
