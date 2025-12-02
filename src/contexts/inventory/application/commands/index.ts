import { BaseCommand } from '../../../../shared/application/command';

export class CreateStockItemCommand extends BaseCommand {
  constructor(
    public readonly variantId: string,
    public readonly sku: string,
    public readonly initialQuantity?: number,
    public readonly lowStockThreshold?: number,
  ) {
    super();
  }
}

export class AddStockCommand extends BaseCommand {
  constructor(
    public readonly stockItemId: string,
    public readonly quantity: number,
    public readonly reason?: string,
  ) {
    super();
  }
}

export class RemoveStockCommand extends BaseCommand {
  constructor(
    public readonly stockItemId: string,
    public readonly quantity: number,
    public readonly reason?: string,
  ) {
    super();
  }
}

export class ReserveStockCommand extends BaseCommand {
  constructor(
    public readonly variantId: string,
    public readonly quantity: number,
    public readonly orderId?: string,
    public readonly cartId?: string,
    public readonly ttlMinutes?: number,
  ) {
    super();
  }
}

export class ReleaseReservationCommand extends BaseCommand {
  constructor(
    public readonly stockItemId: string,
    public readonly reservationId: string,
    public readonly reason: string,
  ) {
    super();
  }
}

export class ConfirmReservationCommand extends BaseCommand {
  constructor(
    public readonly stockItemId: string,
    public readonly reservationId: string,
    public readonly orderId: string,
  ) {
    super();
  }
}
