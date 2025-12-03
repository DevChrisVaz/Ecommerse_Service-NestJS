import { DomainEvent } from '../domain/domain-event';

/**
 * Event handler function type.
 */
export type EventHandler<T extends DomainEvent = DomainEvent> = (
  event: T,
) => Promise<void>;

/**
 * Abstract event bus for publishing and subscribing to domain events.
 * This is a port that can be implemented by different messaging adapters.
 */
export abstract class EventBus {
  /**
   * Publish a domain event to all registered handlers.
   * @param event The event to publish
   */
  abstract publish(event: DomainEvent): Promise<void>;

  /**
   * Publish multiple events.
   * @param events The events to publish
   */
  abstract publishAll(events: DomainEvent[]): Promise<void>;

  /**
   * Subscribe to events of a specific type.
   * @param eventType The event type to subscribe to
   * @param handler The handler function
   * @returns Unsubscribe function
   */
  abstract subscribe<T extends DomainEvent>(
    eventType: string,
    handler: EventHandler<T>,
  ): () => void;

  /**
   * Subscribe to all events.
   * @param handler The handler function
   * @returns Unsubscribe function
   */
  abstract subscribeAll(handler: EventHandler): () => void;
}

/**
 * In-memory implementation of EventBus.
 * Suitable for single-process applications and testing.
 */
export class InMemoryEventBus extends EventBus {
  private handlers: Map<string, Set<EventHandler>> = new Map();
  private globalHandlers: Set<EventHandler> = new Set();

  async publish(event: DomainEvent): Promise<void> {
    const typeHandlers = this.handlers.get(event.eventType) ?? new Set();

    const allHandlers = [...typeHandlers, ...this.globalHandlers];

    await Promise.all(allHandlers.map((handler) => handler(event)));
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
    if (!this.handlers.has(eventType)) {
      this.handlers.set(eventType, new Set());
    }

    const handlers = this.handlers.get(eventType)!;
    handlers.add(handler as EventHandler);

    return () => {
      handlers.delete(handler as EventHandler);
      if (handlers.size === 0) {
        this.handlers.delete(eventType);
      }
    };
  }

  subscribeAll(handler: EventHandler): () => void {
    this.globalHandlers.add(handler);

    return () => {
      this.globalHandlers.delete(handler);
    };
  }

  /**
   * Clear all handlers (useful for testing).
   */
  clear(): void {
    this.handlers.clear();
    this.globalHandlers.clear();
  }

  /**
   * Get count of handlers for a specific event type.
   */
  getHandlerCount(eventType: string): number {
    return this.handlers.get(eventType)?.size ?? 0;
  }
}

interface EventHandlerMetadata {
  eventType: string;
  methodName: string | symbol;
}

/**
 * Decorator to mark a method as an event handler.
 */
export function EventHandlerFor(eventType: string): MethodDecorator {
  return (
    target: object,
    propertyKey: string | symbol,
    descriptor: PropertyDescriptor,
  ) => {
    const existingHandlers: EventHandlerMetadata[] =
      (Reflect.getMetadata('eventHandlers', target.constructor) as
        | EventHandlerMetadata[]
        | undefined) ?? [];
    existingHandlers.push({ eventType, methodName: propertyKey });
    Reflect.defineMetadata(
      'eventHandlers',
      existingHandlers,
      target.constructor,
    );
    return descriptor;
  };
}

/**
 * Get all event handlers defined on a class.
 */
export function getEventHandlers(target: object): EventHandlerMetadata[] {
  return (
    (Reflect.getMetadata('eventHandlers', target.constructor) as
      | EventHandlerMetadata[]
      | undefined) ?? []
  );
}
