import { ValueObject } from '../../../../shared/domain/value-object';

interface SKUProps {
  value: string;
}

/**
 * Stock Keeping Unit - unique identifier for a product variant.
 */
export class SKU extends ValueObject<SKUProps> {
  private static readonly SKU_PATTERN = /^[A-Z0-9][A-Z0-9-]{2,49}$/;

  private constructor(props: SKUProps) {
    super(props);
  }

  static create(value: string): SKU {
    const normalized = value.toUpperCase().trim();

    if (!normalized) {
      throw new Error('SKU cannot be empty');
    }

    if (!SKU.SKU_PATTERN.test(normalized)) {
      throw new Error(
        'SKU must be 3-50 characters, start with alphanumeric, and contain only letters, numbers, and hyphens',
      );
    }

    return new SKU({ value: normalized });
  }

  get value(): string {
    return this.props.value;
  }

  toString(): string {
    return this.value;
  }
}
