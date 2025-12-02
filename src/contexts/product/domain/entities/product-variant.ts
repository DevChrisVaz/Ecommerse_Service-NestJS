import { Entity } from '../../../../shared/domain/entity';
import { Money } from '../../../../shared/domain/money';
import { VariantId, SKU, VariantAttributes } from '../value-objects';

interface ProductVariantProps {
  sku: SKU;
  attributes: VariantAttributes;
  basePrice: Money;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Product variant entity - represents a specific purchasable configuration
 * of a product (e.g., "Large Blue T-Shirt").
 */
export class ProductVariant extends Entity<VariantId> {
  private _sku: SKU;
  private _attributes: VariantAttributes;
  private _basePrice: Money;
  private _isActive: boolean;
  private _createdAt: Date;
  private _updatedAt: Date;

  private constructor(id: VariantId, props: ProductVariantProps) {
    super(id);
    this._sku = props.sku;
    this._attributes = props.attributes;
    this._basePrice = props.basePrice;
    this._isActive = props.isActive;
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
  }

  static create(params: {
    id?: VariantId;
    sku: string;
    attributes: Record<string, string>;
    basePrice: Money;
  }): ProductVariant {
    const id = params.id ?? VariantId.generate();
    const now = new Date();

    return new ProductVariant(id, {
      sku: SKU.create(params.sku),
      attributes: VariantAttributes.create(params.attributes),
      basePrice: params.basePrice,
      isActive: true,
      createdAt: now,
      updatedAt: now,
    });
  }

  static reconstitute(
    id: VariantId,
    props: ProductVariantProps,
  ): ProductVariant {
    return new ProductVariant(id, props);
  }

  // Getters
  get sku(): SKU {
    return this._sku;
  }

  get attributes(): VariantAttributes {
    return this._attributes;
  }

  get basePrice(): Money {
    return this._basePrice;
  }

  get isActive(): boolean {
    return this._isActive;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  // Commands
  updateSku(sku: string): void {
    this._sku = SKU.create(sku);
    this._updatedAt = new Date();
  }

  updateBasePrice(price: Money): void {
    if (price.isZero()) {
      throw new Error('Base price cannot be zero');
    }
    this._basePrice = price;
    this._updatedAt = new Date();
  }

  activate(): void {
    this._isActive = true;
    this._updatedAt = new Date();
  }

  deactivate(): void {
    this._isActive = false;
    this._updatedAt = new Date();
  }

  /**
   * Check if this variant matches the given attributes.
   */
  matchesAttributes(attributes: VariantAttributes): boolean {
    return this._attributes.equals(attributes);
  }

  toJSON(): Record<string, unknown> {
    return {
      id: this.id.value,
      sku: this._sku.value,
      attributes: this._attributes.toRecord(),
      basePrice: this._basePrice.toJSON(),
      isActive: this._isActive,
      createdAt: this._createdAt.toISOString(),
      updatedAt: this._updatedAt.toISOString(),
    };
  }
}
