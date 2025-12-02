import { ProductStatus } from '../../domain/value-objects/product-status';

export interface VariantDto {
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

export interface ProductDto {
  id: string;
  name: string;
  description: string;
  categoryIds: string[];
  status: ProductStatus;
  variants: VariantDto[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductSummaryDto {
  id: string;
  name: string;
  status: ProductStatus;
  variantCount: number;
  activeVariantCount: number;
  lowestPrice: {
    amount: number;
    currency: string;
  } | null;
}
