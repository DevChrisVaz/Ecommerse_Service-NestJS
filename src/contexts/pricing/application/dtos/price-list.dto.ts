export interface PriceTierDto {
  minQuantity: number;
  maxQuantity?: number;
  price: number;
  currency: string;
}

export interface PriceEntryDto {
  id: string;
  variantId: string;
  tiers: PriceTierDto[];
}

export interface PriceListDto {
  id: string;
  name: string;
  type: string;
  currency: string;
  priority: number;
  startDate?: Date;
  endDate?: Date;
  customerGroupIds: string[];
  entries: PriceEntryDto[];
  createdAt: Date;
  updatedAt: Date;
}
