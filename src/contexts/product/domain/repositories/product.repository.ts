import { Product } from '../entities/product';
import { ProductId } from '../value-objects';

/**
 * Product repository interface.
 * Defines the contract for product persistence.
 */
export abstract class ProductRepository {
  /**
   * Find a product by its ID.
   */
  abstract findById(id: ProductId): Promise<Product | null>;

  /**
   * Find a product by one of its variant SKUs.
   */
  abstract findBySku(sku: string): Promise<Product | null>;

  /**
   * Save a product (create or update).
   */
  abstract save(product: Product): Promise<void>;

  /**
   * Delete a product.
   */
  abstract delete(id: ProductId): Promise<void>;

  /**
   * Check if a SKU exists across all products.
   */
  abstract skuExists(
    sku: string,
    excludeProductId?: ProductId,
  ): Promise<boolean>;

  /**
   * Find products by category ID.
   */
  abstract findByCategoryId(
    categoryId: string,
    options?: {
      includeInactive?: boolean;
      limit?: number;
      offset?: number;
    },
  ): Promise<Product[]>;

  /**
   * Count products by category ID.
   */
  abstract countByCategoryId(
    categoryId: string,
    includeInactive?: boolean,
  ): Promise<number>;

  /**
   * Find all products with pagination.
   */
  abstract findAll(options?: {
    includeInactive?: boolean;
    limit?: number;
    offset?: number;
  }): Promise<Product[]>;

  /**
   * Count all products.
   */
  abstract count(includeInactive?: boolean): Promise<number>;

  /**
   * Search products by name or description.
   */
  abstract search(
    query: string,
    options?: {
      categoryId?: string;
      includeInactive?: boolean;
      limit?: number;
      offset?: number;
    },
  ): Promise<Product[]>;
}
