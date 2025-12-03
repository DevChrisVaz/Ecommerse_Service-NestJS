import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StockItemRepository } from '../../domain/repositories/stock-item.repository';
import { StockItem } from '../../domain/entities/stock-item';
import {
  Reservation,
  ReservationStatus,
} from '../../domain/entities/reservation';
import {
  StockItemId,
  ReservationId,
  Quantity,
} from '../../domain/value-objects';
import { StockItemEntity } from './stock-item.entity';
import { ReservationEntity } from './reservation.entity';

@Injectable()
export class TypeOrmStockItemRepository extends StockItemRepository {
  constructor(
    @InjectRepository(StockItemEntity)
    private readonly stockRepo: Repository<StockItemEntity>,
  ) {
    super();
  }

  async findById(id: StockItemId): Promise<StockItem | null> {
    const entity = await this.stockRepo.findOne({ where: { id: id.value } });
    return entity ? this.toDomain(entity) : null;
  }

  async findByVariantId(variantId: string): Promise<StockItem | null> {
    const entity = await this.stockRepo.findOne({ where: { variantId } });
    return entity ? this.toDomain(entity) : null;
  }

  async findBySku(sku: string): Promise<StockItem | null> {
    const entity = await this.stockRepo.findOne({ where: { sku } });
    return entity ? this.toDomain(entity) : null;
  }

  async save(stockItem: StockItem): Promise<void> {
    const entity = this.toEntity(stockItem);
    await this.stockRepo.save(entity);
  }

  async delete(id: StockItemId): Promise<void> {
    await this.stockRepo.delete({ id: id.value });
  }

  async findLowStock(threshold?: number): Promise<StockItem[]> {
    const entities = await this.stockRepo
      .createQueryBuilder('s')
      .where(
        's.available_quantity <= COALESCE(:threshold, s.low_stock_threshold)',
        { threshold },
      )
      .getMany();
    return entities.map((e) => this.toDomain(e));
  }

  async findOutOfStock(): Promise<StockItem[]> {
    const entities = await this.stockRepo.find({
      where: { availableQuantity: 0 },
    });
    return entities.map((e) => this.toDomain(e));
  }

  async findWithExpiredReservations(): Promise<StockItem[]> {
    const entities = await this.stockRepo
      .createQueryBuilder('s')
      .innerJoin('s.reservations', 'r')
      .where('r.status = :status', { status: ReservationStatus.ACTIVE })
      .andWhere('r.expires_at < NOW()')
      .getMany();
    return entities.map((e) => this.toDomain(e));
  }

  private toDomain(entity: StockItemEntity): StockItem {
    const reservations = new Map<string, Reservation>();

    for (const re of entity.reservations || []) {
      const reservation = Reservation.reconstitute(
        ReservationId.create(re.id),
        {
          quantity: Quantity.create(re.quantity),
          orderId: re.orderId,
          cartId: re.cartId,
          status: re.status,
          expiresAt: re.expiresAt,
          createdAt: re.createdAt,
          confirmedAt: re.confirmedAt,
          releasedAt: re.releasedAt,
        },
      );
      reservations.set(re.id, reservation);
    }

    return StockItem.reconstitute(StockItemId.create(entity.id), {
      variantId: entity.variantId,
      sku: entity.sku,
      availableQuantity: Quantity.create(entity.availableQuantity),
      reservedQuantity: Quantity.create(entity.reservedQuantity),
      lowStockThreshold: entity.lowStockThreshold,
      reservations,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    });
  }

  private toEntity(stockItem: StockItem): StockItemEntity {
    const entity = new StockItemEntity();
    entity.id = stockItem.id.value;
    entity.variantId = stockItem.variantId;
    entity.sku = stockItem.sku;
    entity.availableQuantity = stockItem.availableQuantity.value;
    entity.reservedQuantity = stockItem.reservedQuantity.value;
    entity.lowStockThreshold = stockItem.lowStockThreshold;
    entity.createdAt = stockItem.createdAt;
    entity.updatedAt = stockItem.updatedAt;

    entity.reservations = stockItem.reservations.map((r) => {
      const re = new ReservationEntity();
      re.id = r.id.value;
      re.stockItemId = stockItem.id.value;
      re.quantity = r.quantity.value;
      re.orderId = r.orderId;
      re.cartId = r.cartId;
      re.status = r.status;
      re.expiresAt = r.expiresAt;
      re.createdAt = r.createdAt;
      re.confirmedAt = r.confirmedAt;
      re.releasedAt = r.releasedAt;
      return re;
    });

    return entity;
  }
}
