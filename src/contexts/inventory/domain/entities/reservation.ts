import { Entity } from '../../../../shared/domain/entity';
import { ReservationId, Quantity } from '../value-objects';

export enum ReservationStatus {
  ACTIVE = 'ACTIVE',
  CONFIRMED = 'CONFIRMED',
  RELEASED = 'RELEASED',
  EXPIRED = 'EXPIRED',
}

interface ReservationProps {
  quantity: Quantity;
  orderId: string | null;
  cartId: string | null;
  status: ReservationStatus;
  expiresAt: Date;
  createdAt: Date;
  confirmedAt: Date | null;
  releasedAt: Date | null;
}

export class Reservation extends Entity<ReservationId> {
  private _quantity: Quantity;
  private _orderId: string | null;
  private _cartId: string | null;
  private _status: ReservationStatus;
  private _expiresAt: Date;
  private _createdAt: Date;
  private _confirmedAt: Date | null;
  private _releasedAt: Date | null;

  private constructor(id: ReservationId, props: ReservationProps) {
    super(id);
    this._quantity = props.quantity;
    this._orderId = props.orderId;
    this._cartId = props.cartId;
    this._status = props.status;
    this._expiresAt = props.expiresAt;
    this._createdAt = props.createdAt;
    this._confirmedAt = props.confirmedAt;
    this._releasedAt = props.releasedAt;
  }

  static create(params: {
    id?: ReservationId;
    quantity: Quantity;
    orderId?: string;
    cartId?: string;
    expiresAt: Date;
  }): Reservation {
    const id = params.id ?? ReservationId.generate();
    const now = new Date();

    return new Reservation(id, {
      quantity: params.quantity,
      orderId: params.orderId ?? null,
      cartId: params.cartId ?? null,
      status: ReservationStatus.ACTIVE,
      expiresAt: params.expiresAt,
      createdAt: now,
      confirmedAt: null,
      releasedAt: null,
    });
  }

  static reconstitute(id: ReservationId, props: ReservationProps): Reservation {
    return new Reservation(id, props);
  }

  get quantity(): Quantity {
    return this._quantity;
  }

  get orderId(): string | null {
    return this._orderId;
  }

  get cartId(): string | null {
    return this._cartId;
  }

  get status(): ReservationStatus {
    return this._status;
  }

  get expiresAt(): Date {
    return this._expiresAt;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get confirmedAt(): Date | null {
    return this._confirmedAt;
  }

  get releasedAt(): Date | null {
    return this._releasedAt;
  }

  get isActive(): boolean {
    return this._status === ReservationStatus.ACTIVE;
  }

  get isExpired(): boolean {
    return (
      this._status === ReservationStatus.EXPIRED ||
      (this._status === ReservationStatus.ACTIVE &&
        new Date() > this._expiresAt)
    );
  }

  confirm(orderId: string): void {
    if (this._status !== ReservationStatus.ACTIVE) {
      throw new Error(`Cannot confirm reservation in ${this._status} status`);
    }
    this._status = ReservationStatus.CONFIRMED;
    this._orderId = orderId;
    this._confirmedAt = new Date();
  }

  release(): void {
    if (this._status !== ReservationStatus.ACTIVE) {
      throw new Error(`Cannot release reservation in ${this._status} status`);
    }
    this._status = ReservationStatus.RELEASED;
    this._releasedAt = new Date();
  }

  markExpired(): void {
    if (this._status !== ReservationStatus.ACTIVE) {
      return;
    }
    this._status = ReservationStatus.EXPIRED;
    this._releasedAt = new Date();
  }
}
