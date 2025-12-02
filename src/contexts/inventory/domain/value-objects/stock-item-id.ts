import { Identifier } from '../../../../shared/domain/identifier';

export class StockItemId extends Identifier {
  private constructor(value: string) {
    super(value);
  }

  static create(value: string): StockItemId {
    return new StockItemId(value);
  }

  static generate(): StockItemId {
    return new StockItemId(Identifier.generateUUID());
  }
}
