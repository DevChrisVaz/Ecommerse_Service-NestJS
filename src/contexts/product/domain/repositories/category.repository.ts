import { Category } from '../entities/category';
import { CategoryId } from '../value-objects';

/**
 * Category repository interface.
 * Defines the contract for category persistence.
 */
export abstract class CategoryRepository {
  /**
   * Find a category by its ID.
   */
  abstract findById(id: CategoryId): Promise<Category | null>;

  /**
   * Find a category by its slug.
   */
  abstract findBySlug(slug: string): Promise<Category | null>;

  /**
   * Find multiple categories by their IDs.
   */
  abstract findByIds(ids: CategoryId[]): Promise<Category[]>;

  /**
   * Save a category (create or update).
   */
  abstract save(category: Category): Promise<void>;

  /**
   * Delete a category.
   */
  abstract delete(id: CategoryId): Promise<void>;

  /**
   * Find all root categories (no parent).
   */
  abstract findRoots(options?: {
    includeInactive?: boolean;
  }): Promise<Category[]>;

  /**
   * Find children of a category.
   */
  abstract findChildren(
    parentId: CategoryId,
    options?: {
      includeInactive?: boolean;
    },
  ): Promise<Category[]>;

  /**
   * Find all descendants of a category (recursive).
   */
  abstract findDescendants(
    categoryId: CategoryId,
    options?: {
      includeInactive?: boolean;
    },
  ): Promise<Category[]>;

  /**
   * Find ancestors of a category (path to root).
   */
  abstract findAncestors(categoryId: CategoryId): Promise<Category[]>;

  /**
   * Find all categories.
   */
  abstract findAll(options?: {
    includeInactive?: boolean;
  }): Promise<Category[]>;

  /**
   * Check if a category has any products.
   */
  abstract hasProducts(categoryId: CategoryId): Promise<boolean>;

  /**
   * Count products in a category (optionally including descendants).
   */
  abstract countProducts(
    categoryId: CategoryId,
    includeDescendants?: boolean,
  ): Promise<number>;
}
