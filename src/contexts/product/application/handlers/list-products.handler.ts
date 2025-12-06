import { Injectable } from '@nestjs/common';
import { QueryHandlerFor } from '../../../../shared/application/query-handler';
import {
  ListProductsQuery,
  ListProductsResult,
} from '../queries/list-products.query';
import { ProductRepository } from '../../domain/repositories/product.repository';
import {
  ProductResponseDto,
  VariantResponseDto,
} from '../../infrastructure/api/dto';
import { Product } from '../../domain/entities/product';

@Injectable()
@QueryHandlerFor(ListProductsQuery)
export class ListProductsHandler {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(query: ListProductsQuery): Promise<ListProductsResult> {
    const { input } = query;
    const page = input.page ?? 1;
    const pageSize = Math.min(input.pageSize ?? 20, 100);
    const offset = (page - 1) * pageSize;

    let products: Product[];
    let total: number;

    if (input.search) {
      products = await this.productRepository.search(input.search, {
        categoryId: input.categoryId,
        includeInactive: input.includeInactive,
        limit: pageSize,
        offset,
      });
      // For search, we'd need a count method - simplified here
      total =
        products.length >= pageSize
          ? offset + pageSize + 1
          : offset + products.length;
    } else if (input.categoryId) {
      products = await this.productRepository.findByCategoryId(
        input.categoryId,
        {
          includeInactive: input.includeInactive,
          limit: pageSize,
          offset,
        },
      );
      total = await this.productRepository.countByCategoryId(
        input.categoryId,
        input.includeInactive,
      );
    } else {
      products = await this.productRepository.findAll({
        includeInactive: input.includeInactive,
        limit: pageSize,
        offset,
      });
      total = await this.productRepository.count(input.includeInactive);
    }

    return {
      items: products.map((p) => this.toDto(p)),
      total,
      page,
      pageSize,
    };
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
