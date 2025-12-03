import { BaseQuery } from '../../../../shared/application/query';
import { ProductResponseDto } from '../../infrastructure/api/dto';

export interface ListProductsInput {
  categoryId?: string;
  includeInactive?: boolean;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface ListProductsResult {
  items: ProductResponseDto[];
  total: number;
  page: number;
  pageSize: number;
}

export class ListProductsQuery extends BaseQuery<ListProductsResult> {
  constructor(public readonly input: ListProductsInput = {}) {
    super();
  }
}
