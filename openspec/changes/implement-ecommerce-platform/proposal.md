# Change: Implement Ecommerce Microservice Platform

## Why

The project requires a full implementation of a domain-driven, event-sourced ecommerce platform based on the comprehensive Software Architecture documentation in `docs/Software Architecture/`. The current codebase is a bare NestJS scaffold with no domain logic. This proposal transforms the documented architecture into working specifications that can be implemented incrementally.

## What Changes

### Phase 1: Foundation (Shared Infrastructure)
- **Shared domain building blocks**: Entity, AggregateRoot, ValueObject, DomainEvent base classes
- **CQRS infrastructure**: Command, Query, Handler base patterns
- **Event sourcing foundation**: Event store, snapshots, projectors
- **Ports and adapters**: Base port definitions for repositories, services, gateways
- **Infrastructure layer**: Database connections, Redis cache, Kafka messaging

### Phase 2: Core Domain Contexts
- **Product Context**: Product aggregate, variants, categories, SKU management
- **Cart Context**: Cart aggregate, cart items, promotions, checkout initiation
- **Order Context**: Order aggregate with state machine, fulfillment, returns

### Phase 3: Supporting Domain Contexts
- **Inventory Context**: Stock tracking, reservations, reorder alerts
- **Pricing Context**: Price lists, tiers, segments, dynamic pricing
- **Promotion Context**: Discount campaigns, coupon codes, rules engine
- **Payment Context**: Payment intents, captures, refunds (gateway integration)

### Phase 4: Generic Contexts & Integration
- **Subscription Context**: Recurring orders, billing cycles, renewal processing
- **Service Integration**: Auth, Users, Notification, Search, Analytics adapters
- **API Layer**: REST controllers, DTOs, validation, rate limiting

## Impact

- **Affected specs**: Creates 9 new capability specs (1 shared + 8 domain contexts)
- **Affected code**: Entire `src/` directory will be restructured per documented module pattern
- **Dependencies**: PostgreSQL, Redis, Kafka infrastructure required
- **Testing**: Unit, integration, and E2E test suites for each context
- **Documentation**: OpenAPI specs generated from implementation

## Scope Decisions

1. **B2C First**: Initial implementation focuses on B2C flows; B2B extensions follow
2. **Single-tenant**: No multi-tenancy in v1; isolation via customer_id
3. **Event Sourcing**: Orders and Subscriptions are event-sourced; Products/Inventory use CRUD with domain events
4. **External Services**: Mocked adapters initially; real integrations configurable
