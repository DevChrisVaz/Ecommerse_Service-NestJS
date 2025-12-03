import { Identifier } from '../../../../shared/domain/identifier';
import { ValueObject } from '../../../../shared/domain/value-object';

export class PriceListId extends Identifier {
  static create(value: string): PriceListId {
    return new PriceListId(value);
  }
  static generate(): PriceListId {
    return new PriceListId(Identifier.generateUUID());
  }
}

export class PriceEntryId extends Identifier {
  static create(value: string): PriceEntryId {
    return new PriceEntryId(value);
  }
  static generate(): PriceEntryId {
    return new PriceEntryId(Identifier.generateUUID());
  }
}

export enum PriceListType {
  STANDARD = 'STANDARD',
  SALE = 'SALE',
  B2B = 'B2B',
  MEMBER = 'MEMBER',
  CLEARANCE = 'CLEARANCE',
}

interface PriceTierProps {
  minQuantity: number;
  maxQuantity: number | null;
  priceAmount: number;
  currency: string;
}

export class PriceTier extends ValueObject<PriceTierProps> {
  private constructor(props: PriceTierProps) {
    super(props);
  }

  static create(params: {
    minQuantity: number;
    maxQuantity?: number;
    priceAmount: number;
    currency: string;
  }): PriceTier {
    if (params.minQuantity < 1)
      throw new Error('Min quantity must be at least 1');
    if (params.maxQuantity && params.maxQuantity < params.minQuantity) {
      throw new Error('Max quantity must be greater than min quantity');
    }
    return new PriceTier({
      minQuantity: params.minQuantity,
      maxQuantity: params.maxQuantity ?? null,
      priceAmount: params.priceAmount,
      currency: params.currency,
    });
  }

  get minQuantity(): number {
    return this.props.minQuantity;
  }
  get maxQuantity(): number | null {
    return this.props.maxQuantity;
  }
  get priceAmount(): number {
    return this.props.priceAmount;
  }
  get currency(): string {
    return this.props.currency;
  }

  matchesQuantity(quantity: number): boolean {
    if (quantity < this.minQuantity) return false;
    if (this.maxQuantity && quantity > this.maxQuantity) return false;
    return true;
  }
}
