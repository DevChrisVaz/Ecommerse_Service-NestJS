import { ValueObject } from '../../../../shared/domain/value-object';

interface VariantAttributesProps {
  attributes: Map<string, string>;
}

/**
 * Attributes that differentiate product variants (e.g., size, color).
 */
export class VariantAttributes extends ValueObject<VariantAttributesProps> {
  private static readonly MAX_ATTRIBUTES = 10;
  private static readonly MAX_KEY_LENGTH = 50;
  private static readonly MAX_VALUE_LENGTH = 100;

  private constructor(props: VariantAttributesProps) {
    super(props);
  }

  static create(attributes: Record<string, string>): VariantAttributes {
    const entries = Object.entries(attributes);

    if (entries.length === 0) {
      throw new Error('Variant must have at least one attribute');
    }

    if (entries.length > VariantAttributes.MAX_ATTRIBUTES) {
      throw new Error(
        `Variant cannot have more than ${VariantAttributes.MAX_ATTRIBUTES} attributes`,
      );
    }

    for (const [key, value] of entries) {
      if (!key.trim()) {
        throw new Error('Attribute key cannot be empty');
      }
      if (key.length > VariantAttributes.MAX_KEY_LENGTH) {
        throw new Error(
          `Attribute key cannot exceed ${VariantAttributes.MAX_KEY_LENGTH} characters`,
        );
      }
      if (!value.trim()) {
        throw new Error(`Attribute value for '${key}' cannot be empty`);
      }
      if (value.length > VariantAttributes.MAX_VALUE_LENGTH) {
        throw new Error(
          `Attribute value for '${key}' cannot exceed ${VariantAttributes.MAX_VALUE_LENGTH} characters`,
        );
      }
    }

    const attributeMap = new Map(
      entries.map(([k, v]) => [k.toLowerCase().trim(), v.trim()]),
    );

    return new VariantAttributes({ attributes: attributeMap });
  }

  static empty(): VariantAttributes {
    return new VariantAttributes({ attributes: new Map() });
  }

  get(key: string): string | undefined {
    return this.props.attributes.get(key.toLowerCase());
  }

  has(key: string): boolean {
    return this.props.attributes.has(key.toLowerCase());
  }

  get size(): number {
    return this.props.attributes.size;
  }

  get isEmpty(): boolean {
    return this.size === 0;
  }

  toRecord(): Record<string, string> {
    const record: Record<string, string> = {};
    for (const [key, value] of this.props.attributes) {
      record[key] = value;
    }
    return record;
  }

  /**
   * Generate a unique key for this attribute combination.
   * Used for variant lookups.
   */
  toKey(): string {
    const sorted = [...this.props.attributes.entries()].sort(([a], [b]) =>
      a.localeCompare(b),
    );
    return sorted.map(([k, v]) => `${k}:${v}`).join('|');
  }

  equals(other: VariantAttributes | null | undefined): boolean {
    if (!other) return false;
    if (this.size !== other.size) return false;

    for (const [key, value] of this.props.attributes) {
      if (other.get(key) !== value) return false;
    }

    return true;
  }
}
