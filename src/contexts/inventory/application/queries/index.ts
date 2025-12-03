import { BaseQuery } from '../../../../shared/application/query';

export interface StockItemDto {
  id: string;
  variantId: string;
  sku: string;
  availableQuantity: number;
  reservedQuantity: number;
  totalQuantity: number;
  lowStockThreshold: number;
  isLowStock: boolean;
  isOutOfStock: boolean;
}

export class GetStockQuery extends BaseQuery<StockItemDto | null> {
  constructor(public readonly variantId: string) {
    super();
  }
}

export class CheckAvailabilityQuery extends BaseQuery<{
  available: boolean;
  quantity: number;
}> {
  constructor(
    public readonly variantId: string,
    public readonly requestedQuantity: number,
  ) {
    super();
  }
}

export class GetLowStockItemsQuery extends BaseQuery<StockItemDto[]> {
  constructor(public readonly threshold?: number) {
    super();
  }
}
