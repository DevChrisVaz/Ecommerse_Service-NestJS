import { randomUUID } from 'crypto';

/**
 * Interface for all domain events.
 */
export interface DomainEvent {
  readonly eventId: string;
  readonly eventType: string;
  readonly aggregateId: string;
  readonly aggregateType: string;
  readonly occurredOn: Date;
  readonly eventVersion: number;
  readonly payload: Record<string, unknown>;
  readonly metadata?: EventMetadata;
}

export interface EventMetadata {
  correlationId?: string;
  causationId?: string;
  userId?: string;
  timestamp?: string;
}

/**
 * Base class for domain events with common functionality.
 */
export abstract class BaseDomainEvent implements DomainEvent {
  readonly eventId: string;
  readonly occurredOn: Date;
  readonly eventVersion: number = 1;
  readonly metadata?: EventMetadata;

  abstract readonly eventType: string;
  abstract readonly aggregateId: string;
  abstract readonly aggregateType: string;
  abstract readonly payload: Record<string, unknown>;

  constructor(metadata?: EventMetadata) {
    this.eventId = randomUUID();
    this.occurredOn = new Date();
    this.metadata = metadata;
  }

  toJSON(): Record<string, unknown> {
    return {
      eventId: this.eventId,
      eventType: this.eventType,
      aggregateId: this.aggregateId,
      aggregateType: this.aggregateType,
      occurredOn: this.occurredOn.toISOString(),
      eventVersion: this.eventVersion,
      payload: this.payload,
      metadata: this.metadata,
    };
  }
}

/**
 * Factory for creating domain events with consistent structure.
 */
export function createDomainEvent<T extends Record<string, unknown>>(params: {
  eventType: string;
  aggregateId: string;
  aggregateType: string;
  payload: T;
  metadata?: EventMetadata;
}): DomainEvent {
  return {
    eventId: randomUUID(),
    eventType: params.eventType,
    aggregateId: params.aggregateId,
    aggregateType: params.aggregateType,
    occurredOn: new Date(),
    eventVersion: 1,
    payload: params.payload,
    metadata: params.metadata,
  };
}
