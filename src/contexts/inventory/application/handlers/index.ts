import { Injectable } from '@nestjs/common';
import {
  CommandHandlerFor,
  CommandHandler,
} from '../../../../shared/application/command-handler';
import { QueryHandlerFor } from '../../../../shared/application/query-handler';
import { UnitOfWork } from '../../../../shared/application/unit-of-work';
import { EventBus } from '../../../../shared/application/event-bus';
import { EntityNotFoundError } from '../../../../shared/domain/errors';
import { StockItemRepository } from '../../domain/repositories/stock-item.repository';
import { StockItem } from '../../domain/entities/stock-item';
import { StockItemId, ReservationId } from '../../domain/value-objects';
import {
  CreateStockItemCommand,
  AddStockCommand,
  ReserveStockCommand,
  ReleaseReservationCommand,
  ConfirmReservationCommand,
} from '../commands';
import {
  GetStockQuery,
  CheckAvailabilityQuery,
  GetLowStockItemsQuery,
  StockItemDto,
} from '../queries';

@Injectable()
@CommandHandlerFor(CreateStockItemCommand)
export class CreateStockItemHandler implements CommandHandler<
  CreateStockItemCommand,
  string
> {
  constructor(
    private readonly repository: StockItemRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateStockItemCommand): Promise<string> {
    return this.unitOfWork.transaction(async () => {
      const stockItem = StockItem.create({
        variantId: command.variantId,
        sku: command.sku,
        initialQuantity: command.initialQuantity,
        lowStockThreshold: command.lowStockThreshold,
      });

      await this.repository.save(stockItem);

      for (const event of stockItem.domainEvents) {
        await this.eventBus.publish(event);
      }
      stockItem.clearDomainEvents();

      return stockItem.id.value;
    });
  }
}

@Injectable()
@CommandHandlerFor(AddStockCommand)
export class AddStockHandler implements CommandHandler<AddStockCommand, void> {
  constructor(
    private readonly repository: StockItemRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: AddStockCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const stockItem = await this.repository.findById(
        StockItemId.create(command.stockItemId),
      );
      if (!stockItem) {
        throw new EntityNotFoundError('StockItem', command.stockItemId);
      }

      stockItem.addStock(command.quantity, command.reason);
      await this.repository.save(stockItem);

      for (const event of stockItem.domainEvents) {
        await this.eventBus.publish(event);
      }
      stockItem.clearDomainEvents();
    });
  }
}

@Injectable()
@CommandHandlerFor(ReserveStockCommand)
export class ReserveStockHandler implements CommandHandler<
  ReserveStockCommand,
  string
> {
  constructor(
    private readonly repository: StockItemRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: ReserveStockCommand): Promise<string> {
    return this.unitOfWork.transaction(async () => {
      const stockItem = await this.repository.findByVariantId(
        command.variantId,
      );
      if (!stockItem) {
        throw new EntityNotFoundError('StockItem', command.variantId);
      }

      const reservation = stockItem.reserve({
        quantity: command.quantity,
        orderId: command.orderId,
        cartId: command.cartId,
        ttlMinutes: command.ttlMinutes,
      });

      await this.repository.save(stockItem);

      for (const event of stockItem.domainEvents) {
        await this.eventBus.publish(event);
      }
      stockItem.clearDomainEvents();

      return reservation.id.value;
    });
  }
}

@Injectable()
@CommandHandlerFor(ConfirmReservationCommand)
export class ConfirmReservationHandler implements CommandHandler<
  ConfirmReservationCommand,
  void
> {
  constructor(
    private readonly repository: StockItemRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: ConfirmReservationCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const stockItem = await this.repository.findById(
        StockItemId.create(command.stockItemId),
      );
      if (!stockItem) {
        throw new EntityNotFoundError('StockItem', command.stockItemId);
      }

      stockItem.confirmReservation(
        ReservationId.create(command.reservationId),
        command.orderId,
      );

      await this.repository.save(stockItem);

      for (const event of stockItem.domainEvents) {
        await this.eventBus.publish(event);
      }
      stockItem.clearDomainEvents();
    });
  }
}

@Injectable()
@CommandHandlerFor(ReleaseReservationCommand)
export class ReleaseReservationHandler implements CommandHandler<
  ReleaseReservationCommand,
  void
> {
  constructor(
    private readonly repository: StockItemRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: ReleaseReservationCommand): Promise<void> {
    await this.unitOfWork.transaction(async () => {
      const stockItem = await this.repository.findById(
        StockItemId.create(command.stockItemId),
      );
      if (!stockItem) {
        throw new EntityNotFoundError('StockItem', command.stockItemId);
      }

      stockItem.releaseReservation(
        ReservationId.create(command.reservationId),
        command.reason,
      );

      await this.repository.save(stockItem);

      for (const event of stockItem.domainEvents) {
        await this.eventBus.publish(event);
      }
      stockItem.clearDomainEvents();
    });
  }
}

@Injectable()
@QueryHandlerFor(GetStockQuery)
export class GetStockHandler {
  constructor(private readonly repository: StockItemRepository) {}

  async execute(query: GetStockQuery): Promise<StockItemDto | null> {
    const stockItem = await this.repository.findByVariantId(query.variantId);
    if (!stockItem) return null;

    return {
      id: stockItem.id.value,
      variantId: stockItem.variantId,
      sku: stockItem.sku,
      availableQuantity: stockItem.availableQuantity.value,
      reservedQuantity: stockItem.reservedQuantity.value,
      totalQuantity: stockItem.totalQuantity.value,
      lowStockThreshold: stockItem.lowStockThreshold,
      isLowStock: stockItem.isLowStock,
      isOutOfStock: stockItem.isOutOfStock,
    };
  }
}

@Injectable()
@QueryHandlerFor(CheckAvailabilityQuery)
export class CheckAvailabilityHandler {
  constructor(private readonly repository: StockItemRepository) {}

  async execute(
    query: CheckAvailabilityQuery,
  ): Promise<{ available: boolean; quantity: number }> {
    const stockItem = await this.repository.findByVariantId(query.variantId);
    if (!stockItem) {
      return { available: false, quantity: 0 };
    }

    return {
      available: stockItem.availableQuantity.value >= query.requestedQuantity,
      quantity: stockItem.availableQuantity.value,
    };
  }
}

@Injectable()
@QueryHandlerFor(GetLowStockItemsQuery)
export class GetLowStockItemsHandler {
  constructor(private readonly repository: StockItemRepository) {}

  async execute(query: GetLowStockItemsQuery): Promise<StockItemDto[]> {
    const stockItems = await this.repository.findLowStock(query.threshold);
    return stockItems.map((item) => ({
      id: item.id.value,
      variantId: item.variantId,
      sku: item.sku,
      availableQuantity: item.availableQuantity.value,
      reservedQuantity: item.reservedQuantity.value,
      totalQuantity: item.totalQuantity.value,
      lowStockThreshold: item.lowStockThreshold,
      isLowStock: item.isLowStock,
      isOutOfStock: item.isOutOfStock,
    }));
  }
}

export const InventoryCommandHandlers = [
  CreateStockItemHandler,
  AddStockHandler,
  ReserveStockHandler,
  ConfirmReservationHandler,
  ReleaseReservationHandler,
];

export const InventoryQueryHandlers = [
  GetStockHandler,
  CheckAvailabilityHandler,
  GetLowStockItemsHandler,
];
