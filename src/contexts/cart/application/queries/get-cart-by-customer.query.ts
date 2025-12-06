import { BaseQuery } from '../../../../shared/application';
import { CartResponseDto } from '../../infrastructure/api/dto';

export class GetCartByCustomerQuery extends BaseQuery<CartResponseDto | null> {
  constructor(public readonly customerId: string) {
    super();
  }
}
