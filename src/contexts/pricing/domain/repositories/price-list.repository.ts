import { PriceList } from '../entities/price-list';
import { PriceListId } from '../value-objects';

export abstract class PriceListRepository {
  abstract findById(id: PriceListId): Promise<PriceList | null>;
  abstract save(priceList: PriceList): Promise<void>;
  abstract delete(id: PriceListId): Promise<void>;
  abstract findAll(): Promise<PriceList[]>;
  abstract findApplicable(params: {
    currency?: string;
    customerGroupId?: string;
    date?: Date;
  }): Promise<PriceList[]>;
  abstract findByVariantId(variantId: string): Promise<PriceList[]>;
}
