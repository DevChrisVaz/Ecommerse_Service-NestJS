import { BaseQuery } from '../../../../shared/application';
import { OrderResponseDto } from '../../infrastructure/api/dto';

export class GetOrderQuery extends BaseQuery<OrderResponseDto | null> {
  constructor(public readonly orderId: string) {
    super();
  }
}
