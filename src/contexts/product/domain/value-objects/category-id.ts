import { Identifier } from '../../../../shared/domain/identifier';

/**
 * Category identifier.
 */
export class CategoryId extends Identifier {
  private constructor(value: string) {
    super(value);
  }

  static create(value: string): CategoryId {
    return new CategoryId(value);
  }

  static generate(): CategoryId {
    return new CategoryId(Identifier.generateUUID());
  }
}
