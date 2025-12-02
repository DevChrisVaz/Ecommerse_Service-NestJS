import { AggregateRoot, EventSourcedAggregateRoot } from '../aggregate-root';
import { EntityId } from '../identifier';
import { DomainEvent, createDomainEvent } from '../domain-event';

// Test implementation of AggregateRoot
class TestAggregate extends AggregateRoot<EntityId> {
  private _name: string = '';

  constructor(id: EntityId) {
    super(id);
  }

  static create(name: string): TestAggregate {
    const aggregate = new TestAggregate(EntityId.create());
    aggregate._name = name;
    aggregate.addDomainEvent(
      createDomainEvent({
        eventType: 'TestAggregateCreated',
        aggregateId: aggregate.id.value,
        aggregateType: 'TestAggregate',
        payload: { name },
      }),
    );
    return aggregate;
  }

  get name(): string {
    return this._name;
  }

  rename(newName: string): void {
    this._name = newName;
    this.addDomainEvent(
      createDomainEvent({
        eventType: 'TestAggregateRenamed',
        aggregateId: this.id.value,
        aggregateType: 'TestAggregate',
        payload: { name: newName },
      }),
    );
  }
}

// Test implementation of EventSourcedAggregateRoot
class TestEventSourcedAggregate extends EventSourcedAggregateRoot<EntityId> {
  private _name: string = '';
  private _count: number = 0;

  constructor(id: EntityId) {
    super(id);
  }

  static create(name: string): TestEventSourcedAggregate {
    const aggregate = new TestEventSourcedAggregate(EntityId.create());
    aggregate.apply(
      createDomainEvent({
        eventType: 'Created',
        aggregateId: aggregate.id.value,
        aggregateType: 'TestEventSourcedAggregate',
        payload: { name },
      }),
    );
    return aggregate;
  }

  static reconstitute(id: EntityId, events: DomainEvent[]): TestEventSourcedAggregate {
    const aggregate = new TestEventSourcedAggregate(id);
    aggregate.loadFromHistory(events);
    return aggregate;
  }

  get name(): string {
    return this._name;
  }

  get count(): number {
    return this._count;
  }

  increment(): void {
    this.apply(
      createDomainEvent({
        eventType: 'Incremented',
        aggregateId: this.id.value,
        aggregateType: 'TestEventSourcedAggregate',
        payload: { previousCount: this._count },
      }),
    );
  }

  protected when(event: DomainEvent): void {
    switch (event.eventType) {
      case 'Created':
        this._name = event.payload.name as string;
        break;
      case 'Incremented':
        this._count++;
        break;
    }
  }
}

describe('AggregateRoot', () => {
  describe('domain events', () => {
    it('should collect domain events', () => {
      const aggregate = TestAggregate.create('Test');
      expect(aggregate.domainEvents).toHaveLength(1);
      expect(aggregate.domainEvents[0].eventType).toBe('TestAggregateCreated');
    });

    it('should accumulate multiple domain events', () => {
      const aggregate = TestAggregate.create('Test');
      aggregate.rename('New Name');
      expect(aggregate.domainEvents).toHaveLength(2);
    });

    it('should clear domain events', () => {
      const aggregate = TestAggregate.create('Test');
      aggregate.clearDomainEvents();
      expect(aggregate.domainEvents).toHaveLength(0);
    });

    it('should report if has pending events', () => {
      const aggregate = TestAggregate.create('Test');
      expect(aggregate.hasDomainEvents()).toBe(true);
      aggregate.clearDomainEvents();
      expect(aggregate.hasDomainEvents()).toBe(false);
    });

    it('should return readonly copy of events', () => {
      const aggregate = TestAggregate.create('Test');
      const events = aggregate.domainEvents;
      expect(Object.isFrozen(events)).toBe(false); // Array is copy, not frozen
      expect(events).not.toBe(aggregate.domainEvents); // Different reference
    });
  });

  describe('version', () => {
    it('should start with version 0', () => {
      const aggregate = TestAggregate.create('Test');
      expect(aggregate.version).toBe(0);
    });
  });

  describe('equality', () => {
    it('should be equal when IDs match', () => {
      const uuid = '550e8400-e29b-41d4-a716-446655440000';
      const id = EntityId.fromString(uuid);
      const aggregate1 = new (TestAggregate as any)(id);
      const aggregate2 = new (TestAggregate as any)(id);
      expect(aggregate1.equals(aggregate2)).toBe(true);
    });

    it('should not be equal when IDs differ', () => {
      const aggregate1 = TestAggregate.create('Test1');
      const aggregate2 = TestAggregate.create('Test2');
      expect(aggregate1.equals(aggregate2)).toBe(false);
    });
  });
});

describe('EventSourcedAggregateRoot', () => {
  describe('apply', () => {
    it('should apply events and update state', () => {
      const aggregate = TestEventSourcedAggregate.create('Test');
      expect(aggregate.name).toBe('Test');
      expect(aggregate.version).toBe(1);
    });

    it('should increment version on each applied event', () => {
      const aggregate = TestEventSourcedAggregate.create('Test');
      aggregate.increment();
      aggregate.increment();
      expect(aggregate.version).toBe(3);
      expect(aggregate.count).toBe(2);
    });
  });

  describe('loadFromHistory', () => {
    it('should reconstitute state from events', () => {
      const id = EntityId.create();
      const events: DomainEvent[] = [
        createDomainEvent({
          eventType: 'Created',
          aggregateId: id.value,
          aggregateType: 'TestEventSourcedAggregate',
          payload: { name: 'Reconstituted' },
        }),
        createDomainEvent({
          eventType: 'Incremented',
          aggregateId: id.value,
          aggregateType: 'TestEventSourcedAggregate',
          payload: { previousCount: 0 },
        }),
        createDomainEvent({
          eventType: 'Incremented',
          aggregateId: id.value,
          aggregateType: 'TestEventSourcedAggregate',
          payload: { previousCount: 1 },
        }),
      ];

      const aggregate = TestEventSourcedAggregate.reconstitute(id, events);
      expect(aggregate.name).toBe('Reconstituted');
      expect(aggregate.count).toBe(2);
      expect(aggregate.version).toBe(3);
    });

    it('should not add events to domainEvents during reconstitution', () => {
      const id = EntityId.create();
      const events: DomainEvent[] = [
        createDomainEvent({
          eventType: 'Created',
          aggregateId: id.value,
          aggregateType: 'TestEventSourcedAggregate',
          payload: { name: 'Test' },
        }),
      ];

      const aggregate = TestEventSourcedAggregate.reconstitute(id, events);
      expect(aggregate.domainEvents).toHaveLength(0);
    });
  });
});
