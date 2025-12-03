export interface PriceTierResponseDto {
  minQuantity: number;
  maxQuantity?: number;
  price: number;
  currency: string;
}

export interface PriceEntryResponseDto {
  id: string;
  variantId: string;
  tiers: PriceTierResponseDto[];
}

export interface PriceListResponseDto {
  id: string;
  name: string;
  type: string;
  currency: string;
  priority: number;
  startDate?: Date;
  endDate?: Date;
  customerGroupIds: string[];
  entries: PriceEntryResponseDto[];
  createdAt: Date;
  updatedAt: Date;
}
