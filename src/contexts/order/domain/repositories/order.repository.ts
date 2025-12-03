import { DomainEvent } from '../../../../shared/domain/domain-event';
import { Order } from '../entities/order';
import { OrderId, OrderStatus } from '../value-objects';

export abstract class OrderRepository {
  abstract findById(id: OrderId): Promise<Order | null>;
  abstract save(order: Order): Promise<void>;
  abstract findByCustomerId(customerId: string): Promise<Order[]>;
  abstract findByStatus(status: OrderStatus): Promise<Order[]>;
  abstract findByCustomerIdAndStatus(
    customerId: string,
    status: OrderStatus,
  ): Promise<Order[]>;
}

// Event store interface for event sourcing
export abstract class OrderEventStore {
  abstract getEvents(orderId: OrderId): Promise<DomainEvent[]>;
  abstract appendEvents(
    orderId: OrderId,
    events: DomainEvent[],
    expectedVersion: number,
  ): Promise<void>;
  abstract getEventsSince(
    orderId: OrderId,
    version: number,
  ): Promise<DomainEvent[]>;
}
