import { BaseQuery } from '../../../../shared/application/query';
import { ProductDto } from '../dtos/product.dto';

export type GetProductResult = ProductDto | null;

export class GetProductQuery extends BaseQuery<GetProductResult> {
  constructor(public readonly productId: string) {
    super();
  }
}
