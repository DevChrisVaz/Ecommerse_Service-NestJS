import { BaseQuery } from '../../../../shared/application/query';
import { ProductResponseDto } from '../../infrastructure/api/dto';

export type GetProductBySkuResult = ProductResponseDto | null;

export class GetProductBySkuQuery extends BaseQuery<GetProductBySkuResult> {
  constructor(public readonly sku: string) {
    super();
  }
}
