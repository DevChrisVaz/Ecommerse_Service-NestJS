import { AggregateRoot } from '../../../../shared/domain/aggregate-root';
import { Money } from '../../../../shared/domain/money';
import {
  PriceListId,
  PriceEntryId,
  PriceListType,
  PriceTier,
} from '../value-objects';

interface PriceEntry {
  id: PriceEntryId;
  variantId: string;
  basePrice: Money;
  tiers: PriceTier[];
  isActive: boolean;
}

interface PriceListProps {
  name: string;
  type: PriceListType;
  currency: string;
  priority: number;
  isActive: boolean;
  validFrom: Date | null;
  validUntil: Date | null;
  customerGroupIds: string[];
  entries: Map<string, PriceEntry>;
  createdAt: Date;
  updatedAt: Date;
}

export class PriceList extends AggregateRoot<PriceListId> {
  private _name: string;
  private _type: PriceListType;
  private _currency: string;
  private _priority: number;
  private _isActive: boolean;
  private _validFrom: Date | null;
  private _validUntil: Date | null;
  private _customerGroupIds: string[];
  private _entries: Map<string, PriceEntry>;
  private _createdAt: Date;
  private _updatedAt: Date;

  private constructor(id: PriceListId, props: PriceListProps) {
    super(id);
    this._name = props.name;
    this._type = props.type;
    this._currency = props.currency;
    this._priority = props.priority;
    this._isActive = props.isActive;
    this._validFrom = props.validFrom;
    this._validUntil = props.validUntil;
    this._customerGroupIds = props.customerGroupIds;
    this._entries = props.entries;
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
  }

  static create(params: {
    id?: PriceListId;
    name: string;
    type: PriceListType;
    currency: string;
    priority?: number;
    validFrom?: Date;
    validUntil?: Date;
    customerGroupIds?: string[];
  }): PriceList {
    const now = new Date();
    return new PriceList(params.id ?? PriceListId.generate(), {
      name: params.name,
      type: params.type,
      currency: params.currency,
      priority: params.priority ?? 0,
      isActive: true,
      validFrom: params.validFrom ?? null,
      validUntil: params.validUntil ?? null,
      customerGroupIds: params.customerGroupIds ?? [],
      entries: new Map(),
      createdAt: now,
      updatedAt: now,
    });
  }

  static reconstitute(id: PriceListId, props: PriceListProps): PriceList {
    return new PriceList(id, props);
  }

  get name(): string {
    return this._name;
  }
  get type(): PriceListType {
    return this._type;
  }
  get currency(): string {
    return this._currency;
  }
  get priority(): number {
    return this._priority;
  }
  get isActive(): boolean {
    return this._isActive;
  }
  get validFrom(): Date | null {
    return this._validFrom;
  }
  get validUntil(): Date | null {
    return this._validUntil;
  }
  get customerGroupIds(): string[] {
    return [...this._customerGroupIds];
  }
  get entries(): PriceEntry[] {
    return [...this._entries.values()];
  }
  get createdAt(): Date {
    return this._createdAt;
  }
  get updatedAt(): Date {
    return this._updatedAt;
  }

  isValidAt(date: Date = new Date()): boolean {
    if (!this._isActive) return false;
    if (this._validFrom && date < this._validFrom) return false;
    if (this._validUntil && date > this._validUntil) return false;
    return true;
  }

  appliesToCustomerGroup(groupId?: string): boolean {
    if (this._customerGroupIds.length === 0) return true;
    if (!groupId) return false;
    return this._customerGroupIds.includes(groupId);
  }

  setPrice(variantId: string, price: Money, tiers?: PriceTier[]): void {
    const entry: PriceEntry = {
      id: PriceEntryId.generate(),
      variantId,
      basePrice: price,
      tiers: tiers ?? [],
      isActive: true,
    };
    this._entries.set(variantId, entry);
    this._updatedAt = new Date();
  }

  getPrice(variantId: string, quantity: number = 1): Money | null {
    const entry = this._entries.get(variantId);
    if (!entry || !entry.isActive) return null;

    // Check for tier pricing
    for (const tier of entry.tiers.sort(
      (a, b) => b.minQuantity - a.minQuantity,
    )) {
      if (tier.matchesQuantity(quantity)) {
        return Money.fromMinorUnits(tier.priceAmount, tier.currency);
      }
    }

    return entry.basePrice;
  }

  removePrice(variantId: string): void {
    this._entries.delete(variantId);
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
}
