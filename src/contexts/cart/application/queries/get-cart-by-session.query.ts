import { BaseQuery } from '../../../../shared/application';
import { CartDto } from '../dtos/cart.dto';

export class GetCartBySessionQuery extends BaseQuery<CartDto | null> {
  constructor(public readonly sessionId: string) {
    super();
  }
}
