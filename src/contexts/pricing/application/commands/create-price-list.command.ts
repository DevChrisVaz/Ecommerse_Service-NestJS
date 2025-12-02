import { BaseCommand } from '../../../../shared/application';

export interface PriceTierData {
  minQuantity: number;
  maxQuantity?: number;
  price: number;
}

export interface PriceEntryData {
  variantId: string;
  tiers: PriceTierData[];
}

export class CreatePriceListCommand extends BaseCommand {
  constructor(
    public readonly name: string,
    public readonly type: 'base' | 'sale' | 'customer_group' | 'volume',
    public readonly currency: string,
    public readonly priority: number,
    public readonly entries: PriceEntryData[],
    public readonly startDate?: Date,
    public readonly endDate?: Date,
    public readonly customerGroupIds?: string[],
  ) {
    super();
  }
}
