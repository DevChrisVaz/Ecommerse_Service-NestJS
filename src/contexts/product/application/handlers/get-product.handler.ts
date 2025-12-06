import { Injectable } from '@nestjs/common';
import { QueryHandlerFor } from '../../../../shared/application/query-handler';
import {
  GetProductQuery,
  GetProductResult,
} from '../queries/get-product.query';
import { ProductRepository } from '../../domain/repositories/product.repository';
import { ProductId } from '../../domain/value-objects';
import {
  ProductResponseDto,
  VariantResponseDto,
} from '../../infrastructure/api/dto';
import { Product } from '../../domain/entities/product';

@Injectable()
@QueryHandlerFor(GetProductQuery)
export class GetProductHandler {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(query: GetProductQuery): Promise<GetProductResult> {
    const product = await this.productRepository.findById(
      ProductId.create(query.productId),
    );

    if (!product) {
      return null;
    }

    return this.toDto(product);
  }

  private toDto(product: Product): ProductResponseDto {
    return {
      id: product.id.value,
      name: product.name,
      description: product.description,
      categoryIds: product.categoryIds.map((c) => c.value),
      status: product.status,
      variants: product.variants.map((v) => this.variantToDto(v)),
      createdAt: product.createdAt.toISOString(),
      updatedAt: product.updatedAt.toISOString(),
    };
  }

  private variantToDto(variant: {
    id: { value: string };
    sku: { value: string };
    attributes: { toRecord(): Record<string, string> };
    basePrice: { toJSON(): { amount: number; currency: string } };
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
  }): VariantResponseDto {
    return {
      id: variant.id.value,
      sku: variant.sku.value,
      attributes: variant.attributes.toRecord(),
      basePrice: variant.basePrice.toJSON(),
      isActive: variant.isActive,
      createdAt: variant.createdAt.toISOString(),
      updatedAt: variant.updatedAt.toISOString(),
    };
  }
}
