import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { ProductRepository } from '../../domain/repositories/product.repository';
import { Product } from '../../domain/entities/product';
import { ProductVariant } from '../../domain/entities/product-variant';
import {
  ProductId,
  VariantId,
  CategoryId,
  SKU,
  ProductStatus,
  VariantAttributes,
} from '../../domain/value-objects';
import { Money } from '../../../../shared/domain/money';
import { ProductEntity } from './product.entity';
import { ProductVariantEntity } from './product-variant.entity';

/**
 * TypeORM implementation of the ProductRepository.
 */
@Injectable()
export class TypeOrmProductRepository extends ProductRepository {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productRepo: Repository<ProductEntity>,
    @InjectRepository(ProductVariantEntity)
    private readonly variantRepo: Repository<ProductVariantEntity>,
  ) {
    super();
  }

  async findById(id: ProductId): Promise<Product | null> {
    const entity = await this.productRepo.findOne({
      where: { id: id.value },
      relations: ['variants'],
    });

    if (!entity) {
      return null;
    }

    return this.toDomain(entity);
  }

  async findBySku(sku: string): Promise<Product | null> {
    const variant = await this.variantRepo.findOne({
      where: { sku: sku.toUpperCase() },
      relations: ['product', 'product.variants'],
    });

    if (!variant) {
      return null;
    }

    return this.toDomain(variant.product);
  }

  async save(product: Product): Promise<void> {
    const entity = this.toEntity(product);
    await this.productRepo.save(entity);
  }

  async delete(id: ProductId): Promise<void> {
    await this.productRepo.delete({ id: id.value });
  }

  async skuExists(sku: string, excludeProductId?: ProductId): Promise<boolean> {
    const query = this.variantRepo
      .createQueryBuilder('v')
      .where('UPPER(v.sku) = :sku', { sku: sku.toUpperCase() });

    if (excludeProductId) {
      query.andWhere('v.product_id != :productId', {
        productId: excludeProductId.value,
      });
    }

    const count = await query.getCount();
    return count > 0;
  }

  async findByCategoryId(
    categoryId: string,
    options?: {
      includeInactive?: boolean;
      limit?: number;
      offset?: number;
    },
  ): Promise<Product[]> {
    const query = this.productRepo
      .createQueryBuilder('p')
      .leftJoinAndSelect('p.variants', 'v')
      .where(':categoryId = ANY(p.categoryIds)', { categoryId });

    if (!options?.includeInactive) {
      query.andWhere('p.status = :status', { status: ProductStatus.ACTIVE });
    }

    query.orderBy('p.createdAt', 'DESC');

    if (options?.limit) {
      query.take(options.limit);
    }
    if (options?.offset) {
      query.skip(options.offset);
    }

    const entities = await query.getMany();
    return entities.map((e) => this.toDomain(e));
  }

  async countByCategoryId(
    categoryId: string,
    includeInactive?: boolean,
  ): Promise<number> {
    const query = this.productRepo
      .createQueryBuilder('p')
      .where(':categoryId = ANY(p.categoryIds)', { categoryId });

    if (!includeInactive) {
      query.andWhere('p.status = :status', { status: ProductStatus.ACTIVE });
    }

    return query.getCount();
  }

  async findAll(options?: {
    includeInactive?: boolean;
    limit?: number;
    offset?: number;
  }): Promise<Product[]> {
    const query = this.productRepo
      .createQueryBuilder('p')
      .leftJoinAndSelect('p.variants', 'v');

    if (!options?.includeInactive) {
      query.where('p.status = :status', { status: ProductStatus.ACTIVE });
    }

    query.orderBy('p.createdAt', 'DESC');

    if (options?.limit) {
      query.take(options.limit);
    }
    if (options?.offset) {
      query.skip(options.offset);
    }

    const entities = await query.getMany();
    return entities.map((e) => this.toDomain(e));
  }

  async count(includeInactive?: boolean): Promise<number> {
    if (includeInactive) {
      return this.productRepo.count();
    }

    return this.productRepo.count({
      where: { status: ProductStatus.ACTIVE },
    });
  }

  async search(
    query: string,
    options?: {
      categoryId?: string;
      includeInactive?: boolean;
      limit?: number;
      offset?: number;
    },
  ): Promise<Product[]> {
    const qb = this.productRepo
      .createQueryBuilder('p')
      .leftJoinAndSelect('p.variants', 'v')
      .where('(p.name ILIKE :query OR p.description ILIKE :query)', {
        query: `%${query}%`,
      });

    if (options?.categoryId) {
      qb.andWhere(':categoryId = ANY(p.categoryIds)', {
        categoryId: options.categoryId,
      });
    }

    if (!options?.includeInactive) {
      qb.andWhere('p.status = :status', { status: ProductStatus.ACTIVE });
    }

    qb.orderBy('p.createdAt', 'DESC');

    if (options?.limit) {
      qb.take(options.limit);
    }
    if (options?.offset) {
      qb.skip(options.offset);
    }

    const entities = await qb.getMany();
    return entities.map((e) => this.toDomain(e));
  }

  private toDomain(entity: ProductEntity): Product {
    const variants = new Map<string, ProductVariant>();

    for (const ve of entity.variants || []) {
      const variant = ProductVariant.reconstitute(VariantId.create(ve.id), {
        sku: SKU.create(ve.sku),
        attributes: VariantAttributes.create(ve.attributes),
        basePrice: Money.fromMinorUnits(
          ve.basePriceAmount,
          ve.basePriceCurrency,
        ),
        isActive: ve.isActive,
        createdAt: ve.createdAt,
        updatedAt: ve.updatedAt,
      });
      variants.set(ve.id, variant);
    }

    return Product.reconstitute(ProductId.create(entity.id), {
      name: entity.name,
      description: entity.description,
      categoryIds: entity.categoryIds.map((c) => CategoryId.create(c)),
      status: entity.status,
      variants,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    });
  }

  private toEntity(product: Product): ProductEntity {
    const entity = new ProductEntity();
    entity.id = product.id.value;
    entity.name = product.name;
    entity.description = product.description;
    entity.status = product.status;
    entity.categoryIds = product.categoryIds.map((c) => c.value);
    entity.version = product.version;
    entity.createdAt = product.createdAt;
    entity.updatedAt = product.updatedAt;

    entity.variants = product.variants.map((v) => {
      const ve = new ProductVariantEntity();
      ve.id = v.id.value;
      ve.productId = product.id.value;
      ve.sku = v.sku.value;
      ve.attributes = v.attributes.toRecord();
      ve.basePriceAmount = v.basePrice.amountInMinorUnits;
      ve.basePriceCurrency = v.basePrice.currency;
      ve.isActive = v.isActive;
      ve.createdAt = v.createdAt;
      ve.updatedAt = v.updatedAt;
      return ve;
    });

    return entity;
  }
}
