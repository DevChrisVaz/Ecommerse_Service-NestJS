import { AggregateRoot } from '../../../../shared/domain/aggregate-root';
import { Money } from '../../../../shared/domain/money';
import {
  BusinessRuleViolationError,
  ValidationError,
} from '../../../../shared/domain/errors';
import {
  ProductId,
  CategoryId,
  VariantId,
  ProductStatus,
  isValidTransition,
  VariantAttributes,
  SKU,
} from '../value-objects';
import { ProductVariant } from './product-variant';
import {
  ProductCreatedEvent,
  ProductUpdatedEvent,
  ProductActivatedEvent,
  ProductDeactivatedEvent,
  ProductDiscontinuedEvent,
  VariantAddedEvent,
  VariantUpdatedEvent,
  VariantRemovedEvent,
} from '../events';

interface ProductProps {
  name: string;
  description: string;
  categoryIds: CategoryId[];
  status: ProductStatus;
  variants: Map<string, ProductVariant>;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Product aggregate root - the main entity for product catalog management.
 * Contains variants which represent purchasable configurations.
 */
export class Product extends AggregateRoot<ProductId> {
  private _name: string;
  private _description: string;
  private _categoryIds: CategoryId[];
  private _status: ProductStatus;
  private _variants: Map<string, ProductVariant>;
  private _createdAt: Date;
  private _updatedAt: Date;

  private constructor(id: ProductId, props: ProductProps) {
    super(id);
    this._name = props.name;
    this._description = props.description;
    this._categoryIds = props.categoryIds;
    this._status = props.status;
    this._variants = props.variants;
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
  }

  /**
   * Create a new product.
   */
  static create(params: {
    id?: ProductId;
    name: string;
    description: string;
    categoryIds?: string[];
  }): Product {
    Product.validateName(params.name);
    Product.validateDescription(params.description);

    const id = params.id ?? ProductId.generate();
    const now = new Date();
    const categoryIds = (params.categoryIds ?? []).map((c) =>
      CategoryId.create(c),
    );

    const product = new Product(id, {
      name: params.name.trim(),
      description: params.description.trim(),
      categoryIds,
      status: ProductStatus.DRAFT,
      variants: new Map(),
      createdAt: now,
      updatedAt: now,
    });

    product.addDomainEvent(
      new ProductCreatedEvent(id.value, {
        name: product._name,
        description: product._description,
        categoryIds: categoryIds.map((c) => c.value),
        status: ProductStatus.DRAFT,
      }),
    );

    return product;
  }

  /**
   * Reconstitute a product from persistence.
   */
  static reconstitute(id: ProductId, props: ProductProps): Product {
    return new Product(id, props);
  }

  private static validateName(name: string): void {
    if (!name?.trim()) {
      throw new ValidationError('Product name is required', 'name');
    }
    if (name.length > 200) {
      throw new ValidationError(
        'Product name cannot exceed 200 characters',
        'name',
      );
    }
  }

  private static validateDescription(description: string): void {
    if (description.length > 5000) {
      throw new ValidationError(
        'Product description cannot exceed 5000 characters',
        'description',
      );
    }
  }

  // Getters
  get name(): string {
    return this._name;
  }

  get description(): string {
    return this._description;
  }

  get categoryIds(): CategoryId[] {
    return [...this._categoryIds];
  }

  get status(): ProductStatus {
    return this._status;
  }

  get variants(): ProductVariant[] {
    return [...this._variants.values()];
  }

  get activeVariants(): ProductVariant[] {
    return this.variants.filter((v) => v.isActive);
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  get isActive(): boolean {
    return this._status === ProductStatus.ACTIVE;
  }

  get isDraft(): boolean {
    return this._status === ProductStatus.DRAFT;
  }

  get isDiscontinued(): boolean {
    return this._status === ProductStatus.DISCONTINUED;
  }

  // Commands
  updateDetails(params: {
    name?: string;
    description?: string;
    categoryIds?: string[];
  }): void {
    const changes: Record<string, unknown> = {};

    if (params.name !== undefined) {
      Product.validateName(params.name);
      this._name = params.name.trim();
      changes.name = this._name;
    }

    if (params.description !== undefined) {
      Product.validateDescription(params.description);
      this._description = params.description.trim();
      changes.description = this._description;
    }

    if (params.categoryIds !== undefined) {
      this._categoryIds = params.categoryIds.map((c) => CategoryId.create(c));
      changes.categoryIds = this._categoryIds.map((c) => c.value);
    }

    if (Object.keys(changes).length > 0) {
      this._updatedAt = new Date();
      this.addDomainEvent(
        new ProductUpdatedEvent(
          this.id.value,
          changes as {
            name?: string;
            description?: string;
            categoryIds?: string[];
          },
        ),
      );
    }
  }

  /**
   * Activate the product, making it available for sale.
   */
  activate(): void {
    if (this._status === ProductStatus.ACTIVE) {
      return; // Already active
    }

    if (!isValidTransition(this._status, ProductStatus.ACTIVE)) {
      throw new BusinessRuleViolationError(
        `Cannot activate product in ${this._status} status`,
        'ProductActivation',
      );
    }

    if (this._variants.size === 0) {
      throw new BusinessRuleViolationError(
        'Product must have at least one variant to be activated',
        'ProductActivation',
      );
    }

    if (this.activeVariants.length === 0) {
      throw new BusinessRuleViolationError(
        'Product must have at least one active variant to be activated',
        'ProductActivation',
      );
    }

    const previousStatus = this._status;
    this._status = ProductStatus.ACTIVE;
    this._updatedAt = new Date();

    this.addDomainEvent(
      new ProductActivatedEvent(this.id.value, { previousStatus }),
    );
  }

  /**
   * Deactivate the product, making it unavailable for sale.
   */
  deactivate(): void {
    if (this._status === ProductStatus.INACTIVE) {
      return; // Already inactive
    }

    if (!isValidTransition(this._status, ProductStatus.INACTIVE)) {
      throw new BusinessRuleViolationError(
        `Cannot deactivate product in ${this._status} status`,
        'ProductDeactivation',
      );
    }

    const previousStatus = this._status;
    this._status = ProductStatus.INACTIVE;
    this._updatedAt = new Date();

    this.addDomainEvent(
      new ProductDeactivatedEvent(this.id.value, { previousStatus }),
    );
  }

  /**
   * Discontinue the product permanently.
   */
  discontinue(reason?: string): void {
    if (this._status === ProductStatus.DISCONTINUED) {
      return; // Already discontinued
    }

    if (!isValidTransition(this._status, ProductStatus.DISCONTINUED)) {
      throw new BusinessRuleViolationError(
        `Cannot discontinue product in ${this._status} status`,
        'ProductDiscontinuation',
      );
    }

    const previousStatus = this._status;
    this._status = ProductStatus.DISCONTINUED;
    this._updatedAt = new Date();

    this.addDomainEvent(
      new ProductDiscontinuedEvent(this.id.value, { previousStatus, reason }),
    );
  }

  /**
   * Add a new variant to the product.
   */
  addVariant(params: {
    id?: VariantId;
    sku: string;
    attributes: Record<string, string>;
    basePrice: Money;
  }): ProductVariant {
    // Check for duplicate SKU
    const sku = SKU.create(params.sku);
    for (const variant of this._variants.values()) {
      if (variant.sku.equals(sku)) {
        throw new BusinessRuleViolationError(
          `Variant with SKU ${sku.value} already exists`,
          'DuplicateSKU',
        );
      }
    }

    // Check for duplicate attributes
    const attributes = VariantAttributes.create(params.attributes);
    for (const variant of this._variants.values()) {
      if (variant.matchesAttributes(attributes)) {
        throw new BusinessRuleViolationError(
          'Variant with these attributes already exists',
          'DuplicateAttributes',
        );
      }
    }

    const variant = ProductVariant.create({
      id: params.id,
      sku: params.sku,
      attributes: params.attributes,
      basePrice: params.basePrice,
    });

    this._variants.set(variant.id.value, variant);
    this._updatedAt = new Date();

    this.addDomainEvent(
      new VariantAddedEvent(this.id.value, {
        variantId: variant.id.value,
        sku: variant.sku.value,
        attributes: variant.attributes.toRecord(),
        basePrice: variant.basePrice.toJSON(),
      }),
    );

    return variant;
  }

  /**
   * Update an existing variant.
   */
  updateVariant(
    variantId: VariantId,
    params: {
      sku?: string;
      basePrice?: Money;
      isActive?: boolean;
    },
  ): void {
    const variant = this._variants.get(variantId.value);
    if (!variant) {
      throw new BusinessRuleViolationError(
        `Variant ${variantId.value} not found`,
        'VariantNotFound',
      );
    }

    const changes: Record<string, unknown> = {};

    if (params.sku !== undefined) {
      // Check for duplicate SKU
      const sku = SKU.create(params.sku);
      for (const [id, v] of this._variants) {
        if (id !== variantId.value && v.sku.equals(sku)) {
          throw new BusinessRuleViolationError(
            `Variant with SKU ${sku.value} already exists`,
            'DuplicateSKU',
          );
        }
      }
      variant.updateSku(params.sku);
      changes.sku = params.sku;
    }

    if (params.basePrice !== undefined) {
      variant.updateBasePrice(params.basePrice);
      changes.basePrice = params.basePrice.toJSON();
    }

    if (params.isActive !== undefined) {
      if (params.isActive) {
        variant.activate();
      } else {
        variant.deactivate();
      }
      changes.isActive = params.isActive;
    }

    if (Object.keys(changes).length > 0) {
      this._updatedAt = new Date();
      this.addDomainEvent(
        new VariantUpdatedEvent(this.id.value, {
          variantId: variantId.value,
          changes: changes as {
            sku?: string;
            basePrice?: { amount: number; currency: string };
            isActive?: boolean;
          },
        }),
      );
    }
  }

  /**
   * Remove a variant from the product.
   */
  removeVariant(variantId: VariantId): void {
    const variant = this._variants.get(variantId.value);
    if (!variant) {
      throw new BusinessRuleViolationError(
        `Variant ${variantId.value} not found`,
        'VariantNotFound',
      );
    }

    // Can't remove the last variant from an active product
    if (this.isActive && this._variants.size === 1) {
      throw new BusinessRuleViolationError(
        'Cannot remove the last variant from an active product',
        'LastVariantRemoval',
      );
    }

    this._variants.delete(variantId.value);
    this._updatedAt = new Date();

    this.addDomainEvent(
      new VariantRemovedEvent(this.id.value, {
        variantId: variantId.value,
        sku: variant.sku.value,
      }),
    );
  }

  /**
   * Get a variant by ID.
   */
  getVariant(variantId: VariantId): ProductVariant | undefined {
    return this._variants.get(variantId.value);
  }

  /**
   * Find a variant by SKU.
   */
  findVariantBySku(sku: string): ProductVariant | undefined {
    const targetSku = SKU.create(sku);
    for (const variant of this._variants.values()) {
      if (variant.sku.equals(targetSku)) {
        return variant;
      }
    }
    return undefined;
  }

  /**
   * Find a variant by attributes.
   */
  findVariantByAttributes(
    attributes: Record<string, string>,
  ): ProductVariant | undefined {
    const targetAttrs = VariantAttributes.create(attributes);
    for (const variant of this._variants.values()) {
      if (variant.matchesAttributes(targetAttrs)) {
        return variant;
      }
    }
    return undefined;
  }

  toJSON(): Record<string, unknown> {
    return {
      id: this.id.value,
      name: this._name,
      description: this._description,
      categoryIds: this._categoryIds.map((c) => c.value),
      status: this._status,
      variants: this.variants.map((v) => v.toJSON()),
      createdAt: this._createdAt.toISOString(),
      updatedAt: this._updatedAt.toISOString(),
    };
  }
}
