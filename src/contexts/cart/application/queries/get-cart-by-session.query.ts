import { BaseQuery } from '../../../../shared/application';
import { CartResponseDto } from '../../infrastructure/api/dto';

export class GetCartBySessionQuery extends BaseQuery<CartResponseDto | null> {
  constructor(public readonly sessionId: string) {
    super();
  }
}
