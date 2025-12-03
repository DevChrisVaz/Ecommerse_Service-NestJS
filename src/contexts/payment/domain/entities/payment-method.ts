import { AggregateRoot } from '../../../../shared/domain/aggregate-root';
import {
  PaymentMethodId,
  PaymentMethodType,
  CardInfo,
  CardBrand,
} from '../value-objects';
import {
  PaymentMethodCreatedEvent,
  PaymentMethodRemovedEvent,
  PaymentMethodSetAsDefaultEvent,
} from '../events';

export interface CreatePaymentMethodParams {
  customerId: string;
  type: PaymentMethodType;
  gatewayToken: string;
  cardInfo?: {
    brand: CardBrand;
    last4: string;
    expiryMonth: number;
    expiryYear: number;
    holderName?: string;
  };
  isDefault?: boolean;
  billingAddress?: {
    line1: string;
    line2?: string;
    city: string;
    state?: string;
    postalCode: string;
    country: string;
  };
}

export interface BillingAddress {
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
}

export class PaymentMethod extends AggregateRoot<PaymentMethodId> {
  private _customerId: string;
  private _type: PaymentMethodType;
  private _gatewayToken: string;
  private _cardInfo?: CardInfo;
  private _billingAddress?: BillingAddress;
  private _isDefault: boolean;
  private _isActive: boolean;
  private _createdAt: Date;
  private _updatedAt: Date;

  private constructor(id: PaymentMethodId) {
    super(id);
    this._isDefault = false;
    this._isActive = true;
    this._createdAt = new Date();
    this._updatedAt = new Date();
  }

  // Getters
  get customerId(): string {
    return this._customerId;
  }

  get type(): PaymentMethodType {
    return this._type;
  }

  get gatewayToken(): string {
    return this._gatewayToken;
  }

  get cardInfo(): CardInfo | undefined {
    return this._cardInfo;
  }

  get billingAddress(): BillingAddress | undefined {
    return this._billingAddress;
  }

  get isDefault(): boolean {
    return this._isDefault;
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

  get displayName(): string {
    if (this._cardInfo) {
      return `${this._cardInfo.brand} ${this._cardInfo.displayNumber}`;
    }
    return this._type;
  }

  // Factory method
  static create(params: CreatePaymentMethodParams): PaymentMethod {
    const id = PaymentMethodId.create();
    const method = new PaymentMethod(id);

    method._customerId = params.customerId;
    method._type = params.type;
    method._gatewayToken = params.gatewayToken;
    method._isDefault = params.isDefault ?? false;
    method._billingAddress = params.billingAddress;

    if (params.cardInfo) {
      method._cardInfo = CardInfo.create(params.cardInfo);
    }

    method.addDomainEvent(
      new PaymentMethodCreatedEvent(
        id.value,
        params.customerId,
        params.type,
        params.cardInfo?.brand,
        params.cardInfo?.last4,
        method._isDefault,
      ),
    );

    return method;
  }

  // Commands
  setAsDefault(): void {
    if (!this._isActive) {
      throw new Error('Cannot set inactive payment method as default');
    }

    this._isDefault = true;
    this._updatedAt = new Date();

    this.addDomainEvent(
      new PaymentMethodSetAsDefaultEvent(this.id.value, this._customerId),
    );
  }

  unsetDefault(): void {
    this._isDefault = false;
    this._updatedAt = new Date();
  }

  updateBillingAddress(address: BillingAddress): void {
    if (!this._isActive) {
      throw new Error('Cannot update inactive payment method');
    }

    this._billingAddress = address;
    this._updatedAt = new Date();
  }

  remove(): void {
    if (!this._isActive) {
      throw new Error('Payment method is already removed');
    }

    this._isActive = false;
    this._isDefault = false;
    this._updatedAt = new Date();

    this.addDomainEvent(
      new PaymentMethodRemovedEvent(this.id.value, this._customerId),
    );
  }

  isExpired(): boolean {
    if (!this._cardInfo) {
      return false;
    }
    return this._cardInfo.isExpired();
  }

  // Reconstitution
  static reconstitute(
    id: string,
    customerId: string,
    type: PaymentMethodType,
    gatewayToken: string,
    cardInfo:
      | {
          brand: CardBrand;
          last4: string;
          expiryMonth: number;
          expiryYear: number;
          holderName?: string;
        }
      | undefined,
    billingAddress: BillingAddress | undefined,
    isDefault: boolean,
    isActive: boolean,
    createdAt: Date,
    updatedAt: Date,
  ): PaymentMethod {
    const method = new PaymentMethod(PaymentMethodId.fromString(id));
    method._customerId = customerId;
    method._type = type;
    method._gatewayToken = gatewayToken;
    method._billingAddress = billingAddress;
    method._isDefault = isDefault;
    method._isActive = isActive;
    method._createdAt = createdAt;
    method._updatedAt = updatedAt;

    if (cardInfo) {
      method._cardInfo = CardInfo.create(cardInfo);
    }

    return method;
  }
}
