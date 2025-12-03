import { BaseQuery } from '../../../../shared/application';
import { CartResponseDto } from '../../infrastructure/api/dto';

export class GetCartQuery extends BaseQuery<CartResponseDto | null> {
  constructor(public readonly cartId: string) {
    super();
  }
}
