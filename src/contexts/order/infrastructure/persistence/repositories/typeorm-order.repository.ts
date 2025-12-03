import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from '../../../domain/entities/order';
import {
  OrderRepository,
  OrderEventStore,
} from '../../../domain/repositories/order.repository';
import {
  OrderId,
  OrderItemId,
  OrderStatus,
  ShippingAddress,
  OrderLine,
  OrderTotals,
} from '../../../domain/value-objects';
import { OrderEntity } from '../entities/order.entity';
import { OrderItemEntity } from '../entities/order-item.entity';
import { OrderEventEntity } from '../entities/order-event.entity';
import { OrderNoteEntity } from '../entities/order-note.entity';
import { Money } from '../../../../../shared/domain/money';
import { DomainEvent } from '../../../../../shared/domain/domain-event';
import { ConcurrencyError } from '../../../../../shared/domain/errors';

@Injectable()
export class TypeOrmOrderRepository extends OrderRepository {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly orderRepo: Repository<OrderEntity>,
    @InjectRepository(OrderItemEntity)
    private readonly orderItemRepo: Repository<OrderItemEntity>,
    @InjectRepository(OrderNoteEntity)
    private readonly orderNoteRepo: Repository<OrderNoteEntity>,
  ) {
    super();
  }

  async findById(id: OrderId): Promise<Order | null> {
    const entity = await this.orderRepo.findOne({
      where: { id: id.value },
      relations: ['items'],
    });

    if (!entity) return null;

    const notes = await this.orderNoteRepo.find({
      where: { orderId: id.value },
      order: { addedAt: 'ASC' },
    });

    return this.toDomain(entity, notes);
  }

  async save(order: Order): Promise<void> {
    const entity = this.toEntity(order);

    // Delete existing items and notes, then save new ones
    await this.orderItemRepo.delete({ orderId: entity.id });
    await this.orderNoteRepo.delete({ orderId: entity.id });

    await this.orderRepo.save(entity);

    // Save notes separately
    const noteEntities = order.notes.map((note) => {
      const noteEntity = new OrderNoteEntity();
      noteEntity.id = note.id;
      noteEntity.orderId = order.id.value;
      noteEntity.content = note.content;
      noteEntity.isInternal = note.isInternal;
      noteEntity.addedBy = note.addedBy;
      noteEntity.addedAt = note.addedAt;
      return noteEntity;
    });

    if (noteEntities.length > 0) {
      await this.orderNoteRepo.save(noteEntities);
    }
  }

  async findByCustomerId(customerId: string): Promise<Order[]> {
    const entities = await this.orderRepo.find({
      where: { customerId },
      relations: ['items'],
      order: { createdAt: 'DESC' },
    });

    return Promise.all(
      entities.map(async (e) => {
        const notes = await this.orderNoteRepo.find({
          where: { orderId: e.id },
          order: { addedAt: 'ASC' },
        });
        return this.toDomain(e, notes);
      }),
    );
  }

  async findByStatus(status: OrderStatus): Promise<Order[]> {
    const entities = await this.orderRepo.find({
      where: { status: status.toString() },
      relations: ['items'],
      order: { createdAt: 'DESC' },
    });

    return Promise.all(
      entities.map(async (e) => {
        const notes = await this.orderNoteRepo.find({
          where: { orderId: e.id },
          order: { addedAt: 'ASC' },
        });
        return this.toDomain(e, notes);
      }),
    );
  }

  async findByCustomerIdAndStatus(
    customerId: string,
    status: OrderStatus,
  ): Promise<Order[]> {
    const entities = await this.orderRepo.find({
      where: { customerId, status: status.toString() },
      relations: ['items'],
      order: { createdAt: 'DESC' },
    });

    return Promise.all(
      entities.map(async (e) => {
        const notes = await this.orderNoteRepo.find({
          where: { orderId: e.id },
          order: { addedAt: 'ASC' },
        });
        return this.toDomain(e, notes);
      }),
    );
  }

  private toDomain(entity: OrderEntity, notes: OrderNoteEntity[]): Order {
    const items = (entity.items ?? []).map((item) => ({
      id: OrderItemId.create(item.id),
      line: OrderLine.create({
        variantId: item.variantId,
        productId: item.productId,
        productName: item.productName,
        variantName: item.variantName,
        sku: item.sku,
        quantity: item.quantity,
        unitPrice: Money.create(Number(item.unitPrice), item.currency),
      }),
    }));

    const shippingAddress = ShippingAddress.create({
      recipientName: entity.recipientName,
      street: entity.street,
      city: entity.city,
      state: entity.state,
      postalCode: entity.postalCode,
      country: entity.country,
      phone: entity.phone,
    });

    const totals = OrderTotals.create({
      subtotal: Number(entity.subtotal),
      discount: Number(entity.discount),
      shipping: Number(entity.shipping),
      tax: Number(entity.tax),
      currency: entity.currency,
    });

    // Use private constructor via casting
    const order = Object.create(Order.prototype) as Order;
    Object.assign(order, {
      _id: OrderId.create(entity.id),
      _customerId: entity.customerId,
      _cartId: entity.cartId,
      _status: entity.status as OrderStatus,
      _items: items,
      _shippingAddress: shippingAddress,
      _totals: totals,
      _promotionIds: entity.promotionIds ?? [],
      _payment: entity.paymentId
        ? {
            paymentId: entity.paymentId,
            amount: Number(entity.paymentAmount),
            currency: entity.paymentCurrency!,
            paymentMethod: entity.paymentMethod!,
            paidAt: entity.paidAt!,
          }
        : undefined,
      _shipping: entity.trackingNumber
        ? {
            trackingNumber: entity.trackingNumber,
            carrier: entity.carrier!,
            shippedAt: entity.shippedAt!,
            estimatedDeliveryDate: entity.estimatedDeliveryDate,
          }
        : undefined,
      _deliveredAt: entity.deliveredAt,
      _signedBy: entity.signedBy,
      _cancelReason: entity.cancelReason,
      _cancelledBy: entity.cancelledBy,
      _cancelledAt: entity.cancelledAt,
      _refundId: entity.refundId,
      _refundAmount: entity.refundAmount
        ? Number(entity.refundAmount)
        : undefined,
      _refundReason: entity.refundReason,
      _refundedAt: entity.refundedAt,
      _notes: notes.map((n) => ({
        id: n.id,
        content: n.content,
        isInternal: n.isInternal,
        addedBy: n.addedBy,
        addedAt: n.addedAt,
      })),
      _version: entity.version,
      _createdAt: entity.createdAt,
      _updatedAt: entity.updatedAt,
      _domainEvents: [],
    });

    return order;
  }

  private toEntity(order: Order): OrderEntity {
    const entity = new OrderEntity();
    entity.id = order.id.value;
    entity.customerId = order.customerId;
    entity.cartId = order.cartId;
    entity.status = order.status.toString();
    entity.recipientName = order.shippingAddress.recipientName;
    entity.street = order.shippingAddress.street;
    entity.city = order.shippingAddress.city;
    entity.state = order.shippingAddress.state;
    entity.postalCode = order.shippingAddress.postalCode;
    entity.country = order.shippingAddress.country;
    entity.phone = order.shippingAddress.phone;
    entity.subtotal = order.totals.subtotal;
    entity.discount = order.totals.discount;
    entity.shipping = order.totals.shipping;
    entity.tax = order.totals.tax;
    entity.total = order.totals.total;
    entity.currency = order.totals.currency;
    entity.promotionIds = order.promotionIds;
    entity.version = order.version;
    entity.createdAt = order.createdAt;
    entity.updatedAt = order.updatedAt;

    if (order.payment) {
      entity.paymentId = order.payment.paymentId;
      entity.paymentAmount = order.payment.amount;
      entity.paymentCurrency = order.payment.currency;
      entity.paymentMethod = order.payment.paymentMethod;
      entity.paidAt = order.payment.paidAt;
    }

    if (order.shipping) {
      entity.trackingNumber = order.shipping.trackingNumber;
      entity.carrier = order.shipping.carrier;
      entity.shippedAt = order.shipping.shippedAt;
      entity.estimatedDeliveryDate = order.shipping.estimatedDeliveryDate;
    }

    entity.deliveredAt = order.deliveredAt;

    entity.items = order.items.map((item) => {
      const itemEntity = new OrderItemEntity();
      itemEntity.id = item.id.value;
      itemEntity.orderId = order.id.value;
      itemEntity.variantId = item.line.variantId;
      itemEntity.productId = item.line.productId;
      itemEntity.productName = item.line.productName;
      itemEntity.variantName = item.line.variantName;
      itemEntity.sku = item.line.sku;
      itemEntity.quantity = item.line.quantity;
      itemEntity.unitPrice = item.line.unitPrice.amount;
      itemEntity.currency = item.line.unitPrice.currency;
      return itemEntity;
    });

    return entity;
  }
}

// Event Store implementation for event sourcing
@Injectable()
export class TypeOrmOrderEventStore extends OrderEventStore {
  constructor(
    @InjectRepository(OrderEventEntity)
    private readonly eventRepo: Repository<OrderEventEntity>,
  ) {
    super();
  }

  async getEvents(orderId: OrderId): Promise<DomainEvent[]> {
    const events = await this.eventRepo.find({
      where: { orderId: orderId.value },
      order: { version: 'ASC' },
    });

    return events.map((e) => this.deserializeEvent(e));
  }

  async appendEvents(
    orderId: OrderId,
    events: DomainEvent[],
    expectedVersion: number,
  ): Promise<void> {
    const lastEvent = await this.eventRepo.findOne({
      where: { orderId: orderId.value },
      order: { version: 'DESC' },
    });

    const currentVersion = lastEvent?.version ?? 0;
    if (currentVersion !== expectedVersion) {
      throw new ConcurrencyError(
        'Order',
        orderId.value,
        expectedVersion,
        currentVersion,
      );
    }

    let version = expectedVersion;
    for (const event of events) {
      version++;
      const entity = new OrderEventEntity();
      entity.orderId = orderId.value;
      entity.eventType = event.constructor.name;
      entity.payload = this.serializeEvent(event);
      entity.version = version;
      entity.occurredOn = event.occurredOn;

      await this.eventRepo.save(entity);
    }
  }

  async getEventsSince(
    orderId: OrderId,
    version: number,
  ): Promise<DomainEvent[]> {
    const events = await this.eventRepo.find({
      where: { orderId: orderId.value },
      order: { version: 'ASC' },
    });

    return events
      .filter((e) => e.version > version)
      .map((e) => this.deserializeEvent(e));
  }

  private serializeEvent(event: DomainEvent): Record<string, unknown> {
    return JSON.parse(JSON.stringify(event)) as Record<string, unknown>;
  }

  private deserializeEvent(entity: OrderEventEntity): DomainEvent {
    // Simple deserialization - in production, use a proper event registry
    return entity.payload as unknown as DomainEvent;
  }
}
