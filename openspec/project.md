# Project Context

## Purpose

The Ecommerce Microservice is a **domain-driven, event-sourced commerce platform** that operates as a bounded context within a distributed microservices architecture. It handles:

- **Product catalog management** with variants, categories, and pricing tiers
- **Shopping cart** functionality with promotions and inventory reservations
- **Order lifecycle** including checkout, fulfillment, and returns
- **Payment processing** via external payment gateways
- **Subscription management** for recurring billing
- **B2B and B2C** customer support with role-based access

The service delegates authentication to a specialized Auth Service and uses event-driven patterns for cross-service communication.

## Tech Stack

### Core
- **Runtime**: Node.js 20 LTS
- **Package Manager**: pnpm
- **Framework**: NestJS (TypeScript)
- **Language**: TypeScript 5.x (strict mode)

### Data Layer
- **Primary Database**: PostgreSQL 15+ (ACID transactions, JSONB, RLS)
- **Cache**: Redis 7+ Cluster (caching, sessions, distributed locks)
- **Message Broker**: Apache Kafka (event streaming, exactly-once semantics)
- **Search**: Elasticsearch (product search via Search Service)

### Infrastructure
- **Containerization**: Docker
- **Orchestration**: Kubernetes
- **Service Mesh**: Istio (mTLS, traffic management)
- **API Gateway**: Kong
- **Secrets Management**: HashiCorp Vault

### Observability
- **Metrics**: Prometheus + Grafana
- **Logging**: ELK Stack (Elasticsearch, Logstash/Fluentd, Kibana)
- **Tracing**: Jaeger / OpenTelemetry
- **Alerting**: AlertManager

## Project Conventions

### Code Style

- **Naming**: Use `camelCase` for variables/functions, `PascalCase` for classes/interfaces/types
- **Files**: Use `kebab-case` for file names (e.g., `order.service.ts`, `create-order.dto.ts`)
- **API Fields**: Use `snake_case` for JSON request/response fields (API contract)
- **Database**: Use `snake_case` for table and column names
- **Formatting**: Prettier with default config, ESLint with NestJS recommended rules
- **Dates**: ISO 8601 format (`2025-11-26T10:30:00Z`)
- **Currency**: ISO 4217 codes (`USD`, `EUR`)
- **Countries**: ISO 3166-1 alpha-2 codes (`US`, `GB`)

### Architecture Patterns

#### Module Structure (per domain)
```
src/
├── modules/
│   └── {domain}/
│       ├── domain/
│       │   ├── entities/       # Aggregate roots and entities
│       │   ├── value-objects/  # Immutable value objects
│       │   ├── events/         # Domain events
│       │   └── services/       # Domain services
│       ├── application/
│       │   ├── commands/       # Command objects (CQRS)
│       │   ├── queries/        # Query objects (CQRS)
│       │   ├── handlers/       # Command/Query handlers
│       │   └── ports/          # Abstract classes (repositories, external services, etc.)
│       │       ├── repositories/   # e.g., OrderRepository
│       │       ├── services/       # e.g., EncryptionService, CacheService
│       │       └── gateways/       # e.g., NotificationGateway, TaxGateway, PaymentService
│       └── infrastructure/
│           ├── api/
│           │   ├── controllers/    # REST controllers
│           │   ├── dto/            # Data transfer objects (request/response)
│           │   └── guards/         # Auth guards
│           ├── persistence/    # Repository implementations (adapters)
│           ├── services/       # Service implementations (adapters)
│           ├── gateways/       # Gateway implementations (adapters)
│           ├── messaging/      # Event publishers
│           └── cache/          # Caching implementations
├── shared/
│   ├── domain/                 # Base classes (Entity, AggregateRoot, ValueObject)
│   ├── infrastructure/         # Shared infra (EventBus, UnitOfWork)
│   └── application/            # Base Command, Query, Handler, Port
└── infrastructure/
    ├── database/               # Database connections
    ├── messaging/              # Kafka client
    ├── cache/                  # Redis client
    └── http/                   # HTTP server config
```

#### Ports and Adapters (Hexagonal Architecture)
- **Ports**: Abstract classes in `application/ports/` defining what the application needs
- **Adapters**: Concrete implementations in `infrastructure/` that fulfill the port contracts
- Ports are injected into handlers via NestJS dependency injection

#### Key Patterns
- **Domain-Driven Design (DDD)**: Bounded contexts, aggregates, entities, value objects
- **CQRS**: Separate command and query models
- **Event Sourcing**: Store domain events, rebuild state from events
- **Saga Pattern**: Distributed transactions with compensating actions
- **Outbox Pattern**: Reliable event publishing within transactions
- **Repository Pattern**: Abstract data access behind interfaces
- **Anti-Corruption Layer**: Adapters for external service integration

### Testing Strategy

- **Unit Tests**: Domain logic, value objects, entities (Jest)
- **Integration Tests**: Repository implementations, external service adapters
- **E2E Tests**: API endpoints with test database
- **Contract Tests**: API contract verification
- **Coverage Target**: Minimum 80% code coverage
- **Naming**: `{feature}.spec.ts` for unit, `{feature}.e2e-spec.ts` for E2E

### Git Workflow

- **Branching**: GitFlow (`main`, `develop`, `feature/*`, `hotfix/*`, `release/*`)
- **Commits**: Conventional Commits format
  - `feat:` new feature
  - `fix:` bug fix
  - `refactor:` code refactoring
  - `test:` adding tests
  - `docs:` documentation
  - `chore:` maintenance
- **PRs**: Require review, passing CI, and linked issue
- **Releases**: Semantic versioning (MAJOR.MINOR.PATCH)

## Domain Context

### Bounded Contexts

| Context | Type | Description |
|---------|------|-------------|
| **Product** | Core | Catalog, variants, categories |
| **Cart** | Core | Shopping cart, checkout flow |
| **Order** | Core | Order lifecycle, fulfillment, returns |
| **Inventory** | Supporting | Stock tracking, reservations |
| **Pricing** | Supporting | Price calculation, tiers, segments |
| **Promotion** | Supporting | Discounts, coupons, campaigns |
| **Payment** | Supporting | Payment processing, refunds |
| **Subscription** | Generic | Recurring orders, billing cycles |

### Key Business Rules

- Cart expires after 30 days (registered) or 2 hours (guest)
- Inventory reserved for 15 minutes during cart operations
- Maximum 100 unique items per cart, 9999 quantity per item
- Prices recalculated on every cart access
- Orders transition through defined state machine (DRAFT → PENDING → CONFIRMED → PROCESSING → SHIPPED → DELIVERED)
- B2B orders may require approval workflow

### Customer Types

- **B2C (Business-to-Consumer)**: Individual consumers
- **B2B (Business-to-Business)**: Business buyers with contract pricing, NET terms, approval workflows

## Important Constraints

### Regulatory Compliance
- **PCI DSS**: Never store raw card data; use tokenization
- **GDPR**: Support data access, rectification, erasure, portability
- **CCPA**: California privacy compliance

### Performance Requirements
- API response P50 < 100ms, P99 < 500ms
- Throughput: 10,000 RPS
- Database query P99 < 50ms
- Cache hit ratio > 90%
- Event processing latency < 1s

### Availability
- API Server: 99.95% SLA
- Database: 99.99% SLA
- Recovery Time: < 30 seconds (API), < 60 seconds (DB)

### Security
- Zero-trust architecture
- TLS 1.3 for all external communication
- mTLS for internal service-to-service
- JWT validation with token caching
- Field-level encryption for PII
- Comprehensive audit logging

## External Dependencies

### Internal Services (Synchronous)
| Service | Protocol | Purpose |
|---------|----------|---------|
| Auth Service | gRPC/mTLS | JWT validation, permissions |
| Users Service | REST/mTLS | Customer profiles, addresses |
| File Storage | REST/mTLS | Product images, digital downloads |

### External Services (Synchronous)
| Service | Protocol | Purpose |
|---------|----------|---------|
| Payment Gateway | HTTPS + Webhooks | Stripe/Adyen - payment processing |
| Tax Service | HTTPS | Avalara/TaxJar - tax calculation |
| Shipping Service | HTTPS | Carrier integrations (FedEx, UPS, USPS) |
| Fraud Detection | HTTPS | Sift/Signifyd - risk scoring |

### Internal Services (Asynchronous via Kafka)
| Service | Topic | Purpose |
|---------|-------|---------|
| Notification Service | ecommerce.*.events | Email, SMS, push notifications |
| Search Service | ecommerce.products.events | Elasticsearch indexing |
| Analytics Service | ecommerce.analytics.events | Business intelligence |

### Resilience Patterns
- **Circuit Breakers**: Prevent cascade failures (50% failure threshold)
- **Retries**: Exponential backoff (3 attempts, 100ms-1s)
- **Timeouts**: Service-specific (Auth: 100ms, Payment: 30s)
- **Fallbacks**: Cached data, estimated rates, graceful degradation
