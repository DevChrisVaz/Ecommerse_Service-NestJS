/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable, Logger } from '@nestjs/common';
import {
  CircuitBreaker,
  CircuitBreakerFactory,
} from '../resilience/circuit-breaker';
import { DomainEvent } from '../../domain/domain-event';

export interface NotificationEvent {
  type: string;
  aggregateId: string;
  aggregateType: string;
  payload: Record<string, unknown>;
  metadata: {
    correlationId?: string;
    causationId?: string;
    timestamp: Date;
    version: number;
  };
}

export interface NotificationEventPublisherPort {
  publish(event: NotificationEvent): Promise<void>;
  publishBatch(events: NotificationEvent[]): Promise<void>;
  publishDomainEvent(event: DomainEvent): Promise<void>;
}

@Injectable()
export class NotificationEventPublisher implements NotificationEventPublisherPort {
  private readonly logger = new Logger(NotificationEventPublisher.name);
  private readonly circuitBreaker: CircuitBreaker;

  constructor(circuitBreakerFactory: CircuitBreakerFactory) {
    this.circuitBreaker = circuitBreakerFactory.create(
      'notification-publisher',
      {
        failureThreshold: 5,
        successThreshold: 2,
        timeout: 30000,
      },
    );
  }

  async publish(event: NotificationEvent): Promise<void> {
    await this.circuitBreaker.execute(async () => {
      // In production, publish to Kafka
      // await this.kafkaProducer.send({
      //   topic: `ecommerce.${event.aggregateType.toLowerCase()}.events`,
      //   messages: [{
      //     key: event.aggregateId,
      //     value: JSON.stringify(event),
      //     headers: {
      //       'event-type': event.type,
      //       'correlation-id': event.metadata.correlationId || '',
      //     },
      //   }],
      // });

      this.logger.debug(
        `Published event: ${event.type} for ${event.aggregateType}:${event.aggregateId}`,
      );
    });
  }

  async publishBatch(events: NotificationEvent[]): Promise<void> {
    if (events.length === 0) return;

    await this.circuitBreaker.execute(async () => {
      // In production, batch publish to Kafka
      // await this.kafkaProducer.sendBatch({
      //   topicMessages: events.map(event => ({
      //     topic: `ecommerce.${event.aggregateType.toLowerCase()}.events`,
      //     messages: [{
      //       key: event.aggregateId,
      //       value: JSON.stringify(event),
      //     }],
      //   })),
      // });

      this.logger.debug(`Published ${events.length} events in batch`);
    });
  }

  async publishDomainEvent(event: DomainEvent): Promise<void> {
    const notificationEvent: NotificationEvent = {
      type: event.eventType,
      aggregateId: event.aggregateId,
      aggregateType: event.aggregateType,
      payload: event.payload,
      metadata: {
        correlationId: event.metadata?.correlationId,
        causationId: event.metadata?.causationId,
        timestamp: event.occurredOn,
        version: event.eventVersion,
      },
    };

    await this.publish(notificationEvent);
  }
}

/**
 * Mock publisher for testing
 */
export class MockNotificationEventPublisher implements NotificationEventPublisherPort {
  private publishedEvents: NotificationEvent[] = [];
  private shouldFail = false;

  setShouldFail(fail: boolean): void {
    this.shouldFail = fail;
  }

  async publish(event: NotificationEvent): Promise<void> {
    if (this.shouldFail) {
      throw new Error('Notification publisher unavailable');
    }
    this.publishedEvents.push(event);
  }

  async publishBatch(events: NotificationEvent[]): Promise<void> {
    if (this.shouldFail) {
      throw new Error('Notification publisher unavailable');
    }
    this.publishedEvents.push(...events);
  }

  async publishDomainEvent(event: DomainEvent): Promise<void> {
    const notificationEvent: NotificationEvent = {
      type: event.eventType,
      aggregateId: event.aggregateId,
      aggregateType: event.aggregateType,
      payload: event.payload,
      metadata: {
        correlationId: event.metadata?.correlationId,
        causationId: event.metadata?.causationId,
        timestamp: event.occurredOn,
        version: event.eventVersion,
      },
    };

    await this.publish(notificationEvent);
  }

  getPublishedEvents(): NotificationEvent[] {
    return [...this.publishedEvents];
  }

  getEventsByType(type: string): NotificationEvent[] {
    return this.publishedEvents.filter((e) => e.type === type);
  }

  getEventsByAggregateId(aggregateId: string): NotificationEvent[] {
    return this.publishedEvents.filter((e) => e.aggregateId === aggregateId);
  }

  hasEvent(type: string): boolean {
    return this.publishedEvents.some((e) => e.type === type);
  }

  clear(): void {
    this.publishedEvents = [];
  }

  reset(): void {
    this.clear();
    this.shouldFail = false;
  }
}
