import { BaseQuery } from '../../../../shared/application';
import { OrderDto } from '../dtos/order.dto';

export class GetOrderQuery extends BaseQuery<OrderDto | null> {
  constructor(public readonly orderId: string) {
    super();
  }
}
