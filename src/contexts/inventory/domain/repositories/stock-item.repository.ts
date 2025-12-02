import { StockItem } from '../entities/stock-item';
import { StockItemId } from '../value-objects';

export abstract class StockItemRepository {
  abstract findById(id: StockItemId): Promise<StockItem | null>;
  abstract findByVariantId(variantId: string): Promise<StockItem | null>;
  abstract findBySku(sku: string): Promise<StockItem | null>;
  abstract save(stockItem: StockItem): Promise<void>;
  abstract delete(id: StockItemId): Promise<void>;
  abstract findLowStock(threshold?: number): Promise<StockItem[]>;
  abstract findOutOfStock(): Promise<StockItem[]>;
  abstract findWithExpiredReservations(): Promise<StockItem[]>;
}
