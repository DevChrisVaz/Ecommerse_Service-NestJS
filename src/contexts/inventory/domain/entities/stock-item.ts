import { AggregateRoot } from '../../../../shared/domain/aggregate-root';
import { BusinessRuleViolationError } from '../../../../shared/domain/errors';
import { StockItemId, ReservationId, Quantity } from '../value-objects';
import { Reservation } from './reservation';
import {
  StockItemCreatedEvent,
  StockAddedEvent,
  StockRemovedEvent,
  StockReservedEvent,
  ReservationReleasedEvent,
  ReservationConfirmedEvent,
  LowStockAlertEvent,
  OutOfStockEvent,
} from '../events';

interface StockItemProps {
  variantId: string;
  sku: string;
  availableQuantity: Quantity;
  reservedQuantity: Quantity;
  lowStockThreshold: number;
  reservations: Map<string, Reservation>;
  createdAt: Date;
  updatedAt: Date;
}

export class StockItem extends AggregateRoot<StockItemId> {
  private _variantId: string;
  private _sku: string;
  private _availableQuantity: Quantity;
  private _reservedQuantity: Quantity;
  private _lowStockThreshold: number;
  private _reservations: Map<string, Reservation>;
  private _createdAt: Date;
  private _updatedAt: Date;

  private constructor(id: StockItemId, props: StockItemProps) {
    super(id);
    this._variantId = props.variantId;
    this._sku = props.sku;
    this._availableQuantity = props.availableQuantity;
    this._reservedQuantity = props.reservedQuantity;
    this._lowStockThreshold = props.lowStockThreshold;
    this._reservations = props.reservations;
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
  }

  static create(params: {
    id?: StockItemId;
    variantId: string;
    sku: string;
    initialQuantity?: number;
    lowStockThreshold?: number;
  }): StockItem {
    const id = params.id ?? StockItemId.generate();
    const now = new Date();
    const quantity = Quantity.create(params.initialQuantity ?? 0);

    const stockItem = new StockItem(id, {
      variantId: params.variantId,
      sku: params.sku,
      availableQuantity: quantity,
      reservedQuantity: Quantity.zero(),
      lowStockThreshold: params.lowStockThreshold ?? 10,
      reservations: new Map(),
      createdAt: now,
      updatedAt: now,
    });

    stockItem.addDomainEvent(
      new StockItemCreatedEvent(id.value, {
        variantId: params.variantId,
        sku: params.sku,
        quantity: quantity.value,
        lowStockThreshold: stockItem._lowStockThreshold,
      }),
    );

    return stockItem;
  }

  static reconstitute(id: StockItemId, props: StockItemProps): StockItem {
    return new StockItem(id, props);
  }

  get variantId(): string {
    return this._variantId;
  }

  get sku(): string {
    return this._sku;
  }

  get availableQuantity(): Quantity {
    return this._availableQuantity;
  }

  get reservedQuantity(): Quantity {
    return this._reservedQuantity;
  }

  get totalQuantity(): Quantity {
    return this._availableQuantity.add(this._reservedQuantity);
  }

  get lowStockThreshold(): number {
    return this._lowStockThreshold;
  }

  get reservations(): Reservation[] {
    return [...this._reservations.values()];
  }

  get activeReservations(): Reservation[] {
    return this.reservations.filter((r) => r.isActive);
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  get isLowStock(): boolean {
    return this._availableQuantity.value <= this._lowStockThreshold;
  }

  get isOutOfStock(): boolean {
    return this._availableQuantity.isZero();
  }

  addStock(quantity: number, reason?: string): void {
    const addQty = Quantity.create(quantity);
    const previousQuantity = this._availableQuantity.value;

    this._availableQuantity = this._availableQuantity.add(addQty);
    this._updatedAt = new Date();

    this.addDomainEvent(
      new StockAddedEvent(this.id.value, {
        quantity,
        previousQuantity,
        newQuantity: this._availableQuantity.value,
        reason,
      }),
    );
  }

  removeStock(quantity: number, reason?: string): void {
    const removeQty = Quantity.create(quantity);

    if (this._availableQuantity.isLessThan(removeQty)) {
      throw new BusinessRuleViolationError(
        `Cannot remove ${quantity} items: only ${this._availableQuantity.value} available`,
        'InsufficientStock',
      );
    }

    const previousQuantity = this._availableQuantity.value;
    this._availableQuantity = this._availableQuantity.subtract(removeQty);
    this._updatedAt = new Date();

    this.addDomainEvent(
      new StockRemovedEvent(this.id.value, {
        quantity,
        previousQuantity,
        newQuantity: this._availableQuantity.value,
        reason,
      }),
    );

    this.checkStockLevels();
  }

  reserve(params: {
    quantity: number;
    orderId?: string;
    cartId?: string;
    ttlMinutes?: number;
  }): Reservation {
    const reserveQty = Quantity.create(params.quantity);

    if (this._availableQuantity.isLessThan(reserveQty)) {
      throw new BusinessRuleViolationError(
        `Cannot reserve ${params.quantity} items: only ${this._availableQuantity.value} available`,
        'InsufficientStock',
      );
    }

    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + (params.ttlMinutes ?? 15));

    const reservation = Reservation.create({
      quantity: reserveQty,
      orderId: params.orderId,
      cartId: params.cartId,
      expiresAt,
    });

    this._reservations.set(reservation.id.value, reservation);
    this._availableQuantity = this._availableQuantity.subtract(reserveQty);
    this._reservedQuantity = this._reservedQuantity.add(reserveQty);
    this._updatedAt = new Date();

    this.addDomainEvent(
      new StockReservedEvent(this.id.value, {
        reservationId: reservation.id.value,
        quantity: params.quantity,
        orderId: params.orderId,
        cartId: params.cartId,
        expiresAt: expiresAt.toISOString(),
      }),
    );

    this.checkStockLevels();

    return reservation;
  }

  releaseReservation(reservationId: ReservationId, reason: string): void {
    const reservation = this._reservations.get(reservationId.value);

    if (!reservation) {
      throw new BusinessRuleViolationError(
        `Reservation ${reservationId.value} not found`,
        'ReservationNotFound',
      );
    }

    if (!reservation.isActive) {
      return; // Already released or confirmed
    }

    reservation.release();

    this._availableQuantity = this._availableQuantity.add(reservation.quantity);
    this._reservedQuantity = this._reservedQuantity.subtract(
      reservation.quantity,
    );
    this._updatedAt = new Date();

    this.addDomainEvent(
      new ReservationReleasedEvent(this.id.value, {
        reservationId: reservationId.value,
        quantity: reservation.quantity.value,
        reason,
      }),
    );
  }

  confirmReservation(reservationId: ReservationId, orderId: string): void {
    const reservation = this._reservations.get(reservationId.value);

    if (!reservation) {
      throw new BusinessRuleViolationError(
        `Reservation ${reservationId.value} not found`,
        'ReservationNotFound',
      );
    }

    if (!reservation.isActive) {
      throw new BusinessRuleViolationError(
        `Reservation ${reservationId.value} is not active`,
        'ReservationNotActive',
      );
    }

    reservation.confirm(orderId);
    this._reservedQuantity = this._reservedQuantity.subtract(
      reservation.quantity,
    );
    this._updatedAt = new Date();

    this.addDomainEvent(
      new ReservationConfirmedEvent(this.id.value, {
        reservationId: reservationId.value,
        quantity: reservation.quantity.value,
        orderId,
      }),
    );
  }

  releaseExpiredReservations(): number {
    let releasedCount = 0;
    const now = new Date();

    for (const reservation of this._reservations.values()) {
      if (reservation.isActive && now > reservation.expiresAt) {
        reservation.markExpired();
        this._availableQuantity = this._availableQuantity.add(
          reservation.quantity,
        );
        this._reservedQuantity = this._reservedQuantity.subtract(
          reservation.quantity,
        );
        releasedCount++;

        this.addDomainEvent(
          new ReservationReleasedEvent(this.id.value, {
            reservationId: reservation.id.value,
            quantity: reservation.quantity.value,
            reason: 'Reservation expired',
          }),
        );
      }
    }

    if (releasedCount > 0) {
      this._updatedAt = new Date();
    }

    return releasedCount;
  }

  setLowStockThreshold(threshold: number): void {
    if (threshold < 0) {
      throw new Error('Threshold cannot be negative');
    }
    this._lowStockThreshold = threshold;
    this._updatedAt = new Date();
    this.checkStockLevels();
  }

  private checkStockLevels(): void {
    if (this.isOutOfStock) {
      this.addDomainEvent(
        new OutOfStockEvent(this.id.value, {
          variantId: this._variantId,
          sku: this._sku,
        }),
      );
    } else if (this.isLowStock) {
      this.addDomainEvent(
        new LowStockAlertEvent(this.id.value, {
          variantId: this._variantId,
          sku: this._sku,
          currentQuantity: this._availableQuantity.value,
          threshold: this._lowStockThreshold,
        }),
      );
    }
  }

  getReservation(reservationId: ReservationId): Reservation | undefined {
    return this._reservations.get(reservationId.value);
  }
}
