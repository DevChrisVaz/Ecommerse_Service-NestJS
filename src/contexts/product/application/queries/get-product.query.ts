import { BaseQuery } from '../../../../shared/application/query';
import { ProductResponseDto } from '../../infrastructure/api/dto';

export type GetProductResult = ProductResponseDto | null;

export class GetProductQuery extends BaseQuery<GetProductResult> {
  constructor(public readonly productId: string) {
    super();
  }
}
