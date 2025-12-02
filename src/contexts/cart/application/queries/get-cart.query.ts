import { BaseQuery } from '../../../../shared/application';
import { CartDto } from '../dtos/cart.dto';

export class GetCartQuery extends BaseQuery<CartDto | null> {
  constructor(public readonly cartId: string) {
    super();
  }
}
