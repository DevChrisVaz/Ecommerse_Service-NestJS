# Design: Ecommerce Platform Architecture

## Context

This design document captures the key architectural decisions for implementing the Ecommerce Microservice based on the Software Architecture documentation. It addresses cross-cutting concerns and patterns that span multiple bounded contexts.

## Goals / Non-Goals

### Goals
- Implement DDD/CQRS/Event Sourcing patterns as documented
- Establish consistent module structure across all contexts
- Enable incremental implementation with working software at each phase
- Support both B2C and B2B customer types
- Meet performance targets: P50 < 100ms, P99 < 500ms API response
- Achieve 80%+ test coverage

### Non-Goals
- Multi-region deployment (infrastructure concern, not application)
- GraphQL API (REST only in v1)
- Real-time WebSocket features (polling/SSE for notifications)
- Full PCI compliance (tokenization via payment gateway)

## Key Decisions

### Decision 1: Module Structure

Each bounded context follows this structure per `SA-Domain-Architecture.md`:

```
src/modules/{context}/
├── domain/
│   ├── entities/           # Aggregate roots and entities
│   ├── value-objects/      # Immutable value objects
│   ├── events/             # Domain events
│   └── services/           # Domain services
├── application/
│   ├── commands/           # Command objects (CQRS)
│   ├── queries/            # Query objects (CQRS)
│   ├── handlers/           # Command/Query handlers
│   └── ports/              # Abstract classes (repositories, services, gateways)
└── infrastructure/
    ├── api/
    │   ├── controllers/    # REST controllers
    │   ├── dto/            # Request/Response DTOs
    │   └── guards/         # Auth guards
    ├── persistence/        # Repository implementations
    ├── services/           # Service implementations
    ├── gateways/           # Gateway implementations
    ├── messaging/          # Event publishers
    └── cache/              # Caching implementations
```

**Rationale**: Aligns with hexagonal architecture, keeps domain isolated from infrastructure, enables easy testing via port substitution.

**Alternatives considered**:
- Feature-based folders: Rejected due to cross-feature domain complexity
- Flat structure: Rejected as unmaintainable at scale

### Decision 2: Event Sourcing Strategy

**Hybrid approach**:
- **Event-sourced**: Order, Subscription (complex state machines, audit requirements)
- **CRUD with domain events**: Product, Cart, Inventory, Pricing, Promotion, Payment

**Rationale**: Full event sourcing everywhere adds complexity without proportional benefit. Orders and Subscriptions need full audit trails and state reconstruction; other contexts benefit from simpler persistence.

**Event Store Schema** (from `SA-Data-Architecture.md`):
```sql
CREATE TABLE ecommerce.domain_events (
    event_id UUID PRIMARY KEY,
    aggregate_id UUID NOT NULL,
    aggregate_type VARCHAR(100) NOT NULL,
    event_type VARCHAR(100) NOT NULL,
    event_version INT NOT NULL,
    event_data JSONB NOT NULL,
    metadata JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### Decision 3: CQRS Implementation

- **Commands**: Modify state, return void or ID, processed by single handler
- **Queries**: Read-only, return DTOs, can use denormalized views
- **Separation**: Same database, different models (materialized views for reads)

```typescript
// Command example
class CreateOrderCommand {
  constructor(
    public readonly cartId: string,
    public readonly customerId: string,
    public readonly shippingAddress: AddressDto,
  ) {}
}

// Query example
class GetOrderQuery {
  constructor(public readonly orderId: string) {}
}
```

### Decision 4: Dependency Injection & Ports

NestJS DI with abstract class ports:

```typescript
// Port definition (application layer)
abstract class OrderRepository {
  abstract save(order: Order): Promise<void>;
  abstract findById(id: OrderId): Promise<Order | null>;
}

// Adapter (infrastructure layer)
@Injectable()
class PostgresOrderRepository extends OrderRepository {
  // Implementation
}

// Registration (module)
@Module({
  providers: [
    { provide: OrderRepository, useClass: PostgresOrderRepository },
  ],
})
```

### Decision 5: Value Object Implementation

Immutable, self-validating, comparable by value:

```typescript
abstract class ValueObject<T> {
  protected abstract get value(): T;

  equals(other: ValueObject<T>): boolean {
    return JSON.stringify(this.value) === JSON.stringify(other.value);
  }
}

class Money extends ValueObject<{ amount: number; currency: string }> {
  private constructor(
    private readonly amount: number,
    private readonly currency: string,
  ) {
    super();
    if (amount < 0) throw new Error('Amount cannot be negative');
  }

  static create(amount: number, currency: string): Money {
    return new Money(amount, currency);
  }

  protected get value() {
    return { amount: this.amount, currency: this.currency };
  }

  add(other: Money): Money {
    if (this.currency !== other.currency) {
      throw new Error('Currency mismatch');
    }
    return Money.create(this.amount + other.amount, this.currency);
  }
}
```

### Decision 6: Domain Event Publishing

Outbox pattern for reliable event publishing:

```typescript
// Within transaction
async execute(command: CreateOrderCommand): Promise<string> {
  const order = Order.create(...);

  await this.unitOfWork.transaction(async (tx) => {
    await this.orderRepository.save(order, tx);
    await this.outbox.addEvents(order.domainEvents, tx);
  });

  return order.id.value;
}

// Separate process polls outbox, publishes to Kafka
```

### Decision 7: API Response Format

JSON:API-inspired format per `SA-API-Design.md`:

```typescript
interface ApiResponse<T> {
  data: T;
  meta?: {
    request_id: string;
    pagination?: PaginationMeta;
  };
  links?: Record<string, string>;
}

interface ApiError {
  error: {
    code: string;
    message: string;
    details?: Array<{ field: string; code: string; message: string }>;
    request_id: string;
  };
}
```

### Decision 8: Testing Strategy

Per `openspec/project.md` conventions:
- **Unit tests**: Domain logic, value objects, entities (`*.spec.ts`)
- **Integration tests**: Repositories, external adapters (`*.integration-spec.ts`)
- **E2E tests**: Full API flows (`*.e2e-spec.ts`)
- **Coverage target**: 80% minimum

## Risks / Trade-offs

### Risk: Event Sourcing Complexity
- **Mitigation**: Limit to Order/Subscription contexts; provide comprehensive examples and base classes

### Risk: Performance at Scale
- **Mitigation**: Implement caching strategy early; use read replicas for queries; design materialized views

### Risk: External Service Failures
- **Mitigation**: Circuit breakers, fallback strategies defined per service in `SA-Service-Integration.md`

### Trade-off: Simplicity vs. Extensibility
- Chose extensible architecture (ports/adapters) knowing it adds initial boilerplate
- Benefits: Easy to swap implementations, testable, aligns with enterprise patterns

## Implementation Order

```
Phase 1: Foundation
├── 1.1 Shared domain (Entity, AggregateRoot, ValueObject, DomainEvent)
├── 1.2 Shared application (Command, Query, Handler, Port)
├── 1.3 Shared infrastructure (Database, Redis, Kafka clients)
└── 1.4 Health checks, metrics, logging setup

Phase 2: Core Domains
├── 2.1 Product Context (catalog foundation)
├── 2.2 Inventory Context (stock management)
├── 2.3 Pricing Context (price resolution)
├── 2.4 Cart Context (shopping experience)
└── 2.5 Order Context (checkout, fulfillment)

Phase 3: Supporting Domains
├── 3.1 Promotion Context (discounts)
├── 3.2 Payment Context (gateway integration)
└── 3.3 Subscription Context (recurring billing)

Phase 4: Integration & Polish
├── 4.1 External service adapters
├── 4.2 E2E test suite
├── 4.3 API documentation (OpenAPI)
└── 4.4 Performance optimization
```

## Open Questions

1. **Kafka vs. In-process events for v1?**
   - Recommendation: Start with in-process event bus, add Kafka adapter when needed

2. **Which payment gateway to integrate first?**
   - Recommendation: Stripe (best documented, common choice)

3. **Database migrations tooling?**
   - Recommendation: TypeORM migrations or Prisma migrate
