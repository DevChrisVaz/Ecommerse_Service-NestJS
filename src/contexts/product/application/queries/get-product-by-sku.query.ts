import { BaseQuery } from '../../../../shared/application/query';
import { ProductDto } from '../dtos/product.dto';

export type GetProductBySkuResult = ProductDto | null;

export class GetProductBySkuQuery extends BaseQuery<GetProductBySkuResult> {
  constructor(public readonly sku: string) {
    super();
  }
}
