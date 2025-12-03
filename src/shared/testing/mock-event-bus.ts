/* eslint-disable @typescript-eslint/no-unsafe-call */
import { DomainEvent } from '../domain/domain-event';
import { EventBus, EventHandler } from '../application/event-bus';

/**
 * Mock event bus for testing that captures all published events.
 */
export class MockEventBus extends EventBus {
  private publishedEvents: DomainEvent[] = [];
  private handlers: Map<string, EventHandler<DomainEvent>[]> = new Map();

  async publish<T extends DomainEvent>(event: T): Promise<void> {
    this.publishedEvents.push(event);

    const eventHandlers = this.handlers.get(event.eventType) || [];
    for (const handler of eventHandlers) {
      await handler(event);
    }
  }

  async publishAll(events: DomainEvent[]): Promise<void> {
    for (const event of events) {
      await this.publish(event);
    }
  }

  subscribe<T extends DomainEvent>(
    eventType: string,
    handler: EventHandler<T>,
  ): () => void {
    const existing = this.handlers.get(eventType) || [];
    existing.push(handler as EventHandler<DomainEvent>);
    this.handlers.set(eventType, existing);

    return () => {
      const handlers = this.handlers.get(eventType) || [];
      const filtered = handlers.filter((h) => h !== handler);
      this.handlers.set(eventType, filtered);
    };
  }

  subscribeAll(handler: EventHandler): () => void {
    // Not implemented for mock - just return a no-op unsubscribe
    return () => {};
  }

  // Test helpers
  getPublishedEvents(): DomainEvent[] {
    return [...this.publishedEvents];
  }

  getEventsByType<T extends DomainEvent>(eventType: string): T[] {
    return this.publishedEvents.filter((e) => e.eventType === eventType) as T[];
  }

  getLastEvent(): DomainEvent | undefined {
    return this.publishedEvents[this.publishedEvents.length - 1];
  }

  hasEvent(eventType: string): boolean {
    return this.publishedEvents.some((e) => e.eventType === eventType);
  }

  countEvents(eventType?: string): number {
    if (eventType) {
      return this.publishedEvents.filter((e) => e.eventType === eventType)
        .length;
    }
    return this.publishedEvents.length;
  }

  clear(): void {
    this.publishedEvents = [];
  }

  clearHandlers(): void {
    this.handlers.clear();
  }

  reset(): void {
    this.clear();
    this.clearHandlers();
  }
}

export function createMockEventBus(): MockEventBus {
  return new MockEventBus();
}
