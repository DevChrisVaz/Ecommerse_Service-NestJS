export interface VariantResponseDto {
  id: string;
  sku: string;
  attributes: Record<string, string>;
  basePrice: {
    amount: number;
    currency: string;
  };
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductResponseDto {
  id: string;
  name: string;
  description: string;
  categoryIds: string[];
  status: string;
  variants: VariantResponseDto[];
  createdAt: string;
  updatedAt: string;
}
