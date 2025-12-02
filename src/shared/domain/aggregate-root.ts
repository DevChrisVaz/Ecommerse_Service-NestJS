import { Entity } from './entity';
import { Identifier } from './identifier';
import { DomainEvent } from './domain-event';

/**
 * Base class for aggregate roots.
 * Aggregate roots are entities that serve as the entry point for a cluster of domain objects.
 * They maintain consistency boundaries and collect domain events.
 */
export abstract class AggregateRoot<TId extends Identifier> extends Entity<TId> {
  private _domainEvents: DomainEvent[] = [];
  private _version: number = 0;

  protected constructor(id: TId) {
    super(id);
  }

  get domainEvents(): ReadonlyArray<DomainEvent> {
    return [...this._domainEvents];
  }

  get version(): number {
    return this._version;
  }

  protected setVersion(version: number): void {
    this._version = version;
  }

  protected incrementVersion(): void {
    this._version++;
  }

  /**
   * Add a domain event to be published after the aggregate is persisted.
   */
  protected addDomainEvent(event: DomainEvent): void {
    this._domainEvents.push(event);
    this.markUpdated();
  }

  /**
   * Clear all domain events. Called after events have been published.
   */
  clearDomainEvents(): void {
    this._domainEvents = [];
  }

  /**
   * Check if there are pending domain events.
   */
  hasDomainEvents(): boolean {
    return this._domainEvents.length > 0;
  }
}

/**
 * Base class for event-sourced aggregate roots.
 * These aggregates derive their state entirely from domain events.
 */
export abstract class EventSourcedAggregateRoot<
  TId extends Identifier,
> extends AggregateRoot<TId> {
  protected constructor(id: TId) {
    super(id);
  }

  /**
   * Apply an event to update the aggregate state and record it.
   */
  protected apply(event: DomainEvent): void {
    this.when(event);
    this.addDomainEvent(event);
    this.incrementVersion();
  }

  /**
   * Replay events to reconstruct aggregate state.
   */
  loadFromHistory(events: DomainEvent[]): void {
    for (const event of events) {
      this.when(event);
      this.incrementVersion();
    }
  }

  /**
   * Handle event and update state accordingly.
   * Subclasses must implement this to handle their specific events.
   */
  protected abstract when(event: DomainEvent): void;
}
