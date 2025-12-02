import { Identifier } from '../../../../shared/domain/identifier';

/**
 * Product aggregate identifier.
 */
export class ProductId extends Identifier {
  private constructor(value: string) {
    super(value);
  }

  static create(value: string): ProductId {
    return new ProductId(value);
  }

  static generate(): ProductId {
    return new ProductId(Identifier.generateUUID());
  }
}
