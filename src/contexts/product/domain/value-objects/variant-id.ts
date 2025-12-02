import { Identifier } from '../../../../shared/domain/identifier';

/**
 * Product variant identifier.
 */
export class VariantId extends Identifier {
  private constructor(value: string) {
    super(value);
  }

  static create(value: string): VariantId {
    return new VariantId(value);
  }

  static generate(): VariantId {
    return new VariantId(Identifier.generateUUID());
  }
}
