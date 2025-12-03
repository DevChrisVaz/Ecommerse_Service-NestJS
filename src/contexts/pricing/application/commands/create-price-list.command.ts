import { BaseCommand } from '../../../../shared/application';

export interface PriceTierInput {
  minQuantity: number;
  maxQuantity?: number;
  price: number;
}

export interface PriceEntryInput {
  variantId: string;
  tiers: PriceTierInput[];
}

export class CreatePriceListCommand extends BaseCommand {
  constructor(
    public readonly name: string,
    public readonly type: 'base' | 'sale' | 'customer_group' | 'volume',
    public readonly currency: string,
    public readonly priority: number,
    public readonly entries: PriceEntryInput[],
    public readonly startDate?: Date,
    public readonly endDate?: Date,
    public readonly customerGroupIds?: string[],
  ) {
    super();
  }
}
