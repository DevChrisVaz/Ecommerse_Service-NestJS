import { BaseQuery } from '../../../../shared/application/query';
import { ProductDto } from '../dtos/product.dto';

export interface ListProductsInput {
  categoryId?: string;
  includeInactive?: boolean;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface ListProductsResult {
  items: ProductDto[];
  total: number;
  page: number;
  pageSize: number;
}

export class ListProductsQuery extends BaseQuery<ListProductsResult> {
  constructor(public readonly input: ListProductsInput = {}) {
    super();
  }
}
