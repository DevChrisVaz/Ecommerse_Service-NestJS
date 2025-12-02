# SA-System-Overview: High-Level System Architecture

## Document Information

| Field | Value |
|-------|-------|
| **Version** | 1.0 |
| **Date** | November 26, 2025 |
| **Classification** | TECHNICAL - CONFIDENTIAL |
| **Status** | Final |
| **Related Documents** | [README.md](./README.md), [Security Requirements](../Security%20Requirements.md), [Database Architecture](../Database%20Architecture.md) |

---

## 1. Executive Summary

This document defines the high-level system architecture for the Ecommerce Microservice, including the system context within the broader microservices ecosystem, technology stack decisions, and key architectural patterns.

### 1.1 Architecture Vision

The Ecommerce Microservice is designed as a **domain-driven, event-sourced commerce platform** that:

- Operates as a bounded context within a distributed microservices architecture
- Delegates authentication and identity management to specialized services
- Uses event-driven patterns for cross-service communication
- Implements CQRS for optimal read/write performance
- Maintains compliance with PCI DSS, GDPR, and CCPA requirements

### 1.2 Key Architectural Drivers

| Driver | Priority | Impact |
|--------|----------|--------|
| Security & Compliance | Critical | Zero-trust, encryption, audit logging |
| Scalability | High | Horizontal scaling, event-driven design |
| Reliability | High | Circuit breakers, graceful degradation |
| Performance | High | Caching, read replicas, optimized queries |
| Maintainability | Medium | Domain-driven design, clean architecture |
| Flexibility | Medium | API versioning, extensible events |

---

## 2. System Context Diagram (C4 Level 1)

### 2.1 Complete System Context

```mermaid
C4Context
    title System Context - Ecommerce Microservice Ecosystem

    Enterprise_Boundary(eb, "Enterprise Boundary") {
        Person(b2c_customer, "B2C Customer", "Individual consumer purchasing products online")
        Person(b2b_customer, "B2B Customer", "Business buyer with contract pricing and NET terms")
        Person(admin, "Platform Admin", "Manages products, orders, and platform configuration")
        Person(support, "Support Agent", "Handles customer inquiries and order issues")

        System(ecommerce, "Ecommerce Microservice", "Core commerce platform handling products, carts, orders, and payments")

        System_Boundary(internal, "Internal Services") {
            System(auth_service, "Auth Service", "OAuth2/OIDC authentication, JWT tokens, session management")
            System(users_service, "Users/Identity Service", "Customer profiles, PII management, preferences")
            System(notification_service, "Notification Service", "Email, SMS, push notifications")
            System(search_service, "Search Service", "Elasticsearch-based product search")
            System(analytics_service, "Analytics Service", "Business intelligence and reporting")
            System(file_storage, "File Storage Service", "Product images, digital downloads")
        }

        System_Boundary(external, "External Services") {
            System_Ext(payment_gateway, "Payment Gateway", "Stripe/Adyen/Braintree - payment processing")
            System_Ext(tax_service, "Tax Service", "Avalara/TaxJar - tax calculation")
            System_Ext(shipping_service, "Shipping Service", "Carrier integrations - FedEx, UPS, USPS")
            System_Ext(fraud_service, "Fraud Detection", "Sift/Signifyd - risk scoring")
        }
    }

    Rel(b2c_customer, ecommerce, "Browse, Cart, Checkout", "HTTPS/REST + WebSocket")
    Rel(b2b_customer, ecommerce, "PO Orders, Contract Pricing", "HTTPS/REST")
    Rel(admin, ecommerce, "Product/Order Management", "HTTPS/REST")
    Rel(support, ecommerce, "Order Lookup/Modification", "HTTPS/REST")

    BiRel(ecommerce, auth_service, "Validate JWT, Get Permissions", "mTLS/gRPC")
    BiRel(ecommerce, users_service, "Customer Data", "mTLS/REST")
    Rel(ecommerce, notification_service, "Trigger Notifications", "Kafka Events")
    Rel(ecommerce, search_service, "Sync Product Data", "Kafka Events")
    Rel(ecommerce, analytics_service, "Publish Business Events", "Kafka Events")
    BiRel(ecommerce, file_storage, "Store/Retrieve Files", "mTLS/REST")

    BiRel(ecommerce, payment_gateway, "Process Payments", "HTTPS/REST + Webhooks")
    BiRel(ecommerce, tax_service, "Calculate Tax", "HTTPS/REST")
    BiRel(ecommerce, shipping_service, "Get Rates, Create Labels", "HTTPS/REST")
    BiRel(ecommerce, fraud_service, "Risk Assessment", "HTTPS/REST")
```

### 2.2 Service Responsibility Matrix

| Service | Owns | Consumes From Ecommerce | Provides To Ecommerce |
|---------|------|------------------------|----------------------|
| **Auth Service** | Identity, Sessions, Tokens | - | JWT validation, User roles |
| **Users Service** | Customer PII, Preferences | Customer updates | Customer profiles |
| **Notification Service** | Templates, Delivery | Order events, Cart events | Delivery status |
| **Search Service** | Search indexes | Product events | - |
| **Analytics Service** | BI Data warehouse | All domain events | - |
| **File Storage** | Binary files | Image uploads | Signed URLs |
| **Payment Gateway** | Payment processing | Payment requests | Transaction status |
| **Tax Service** | Tax rates, Rules | Cart/Order data | Tax calculations |
| **Shipping Service** | Carrier integrations | Shipment requests | Rates, Labels |
| **Fraud Service** | Risk models | Order data | Risk scores |

---

## 3. Container Diagram (C4 Level 2)

### 3.1 Ecommerce Service Containers

```mermaid
C4Container
    title Container Diagram - Ecommerce Microservice

    Person(customer, "Customer", "B2C/B2B user")
    System_Ext(api_gateway, "API Gateway", "Kong/AWS API Gateway")

    Container_Boundary(ecommerce_boundary, "Ecommerce Microservice") {
        Container(api_server, "API Server", "Node.js/Java", "REST API handling all commerce operations")
        Container(event_processor, "Event Processor", "Node.js/Java", "Processes incoming Kafka events")
        Container(event_publisher, "Event Publisher", "Node.js/Java", "Publishes domain events to Kafka")
        Container(scheduler, "Job Scheduler", "Node.js/Java", "Handles scheduled tasks: cart cleanup, subscription billing")

        ContainerDb(postgres, "PostgreSQL", "PostgreSQL 15+", "Primary data store for all commerce data")
        ContainerDb(redis, "Redis", "Redis 7+", "Session cache, rate limiting, distributed locks")
    }

    Container_Ext(kafka, "Apache Kafka", "Event streaming platform")
    System_Ext(external_services, "External Services", "Payment, Tax, Shipping, Fraud")

    Rel(customer, api_gateway, "HTTPS", "REST API calls")
    Rel(api_gateway, api_server, "mTLS", "Authenticated requests")

    Rel(api_server, postgres, "TCP", "Read/Write data")
    Rel(api_server, redis, "TCP", "Cache, Locks")
    Rel(api_server, event_publisher, "In-process", "Publish events")
    Rel(api_server, external_services, "mTLS/HTTPS", "External API calls")

    Rel(event_processor, kafka, "TCP", "Consume events")
    Rel(event_processor, postgres, "TCP", "Update state")
    Rel(event_publisher, kafka, "TCP", "Publish events")

    Rel(scheduler, postgres, "TCP", "Execute scheduled jobs")
    Rel(scheduler, event_publisher, "In-process", "Trigger events")
```

### 3.2 Container Specifications

| Container | Technology | Scaling | Resources |
|-----------|------------|---------|-----------|
| **API Server** | Node.js 20 / Java 21 | Horizontal (2-10 replicas) | 2 CPU, 4GB RAM per instance |
| **Event Processor** | Node.js 20 / Java 21 | Horizontal (based on partition count) | 1 CPU, 2GB RAM per instance |
| **Event Publisher** | Embedded in API Server | N/A | Shared with API Server |
| **Job Scheduler** | Node.js 20 / Java 21 | Single leader | 1 CPU, 1GB RAM |
| **PostgreSQL** | PostgreSQL 15+ | Primary + 2 Read Replicas | 8 CPU, 32GB RAM, 500GB SSD |
| **Redis** | Redis 7+ Cluster | 3 Masters, 3 Replicas | 2 CPU, 8GB RAM per node |

---

## 4. Technology Stack

### 4.1 Complete Technology Stack

```mermaid
graph TB
    subgraph "Client Layer"
        WEB[Web Application]
        MOBILE[Mobile Apps]
        THIRDPARTY[Third-Party Integrations]
    end

    subgraph "Edge Layer"
        CDN[CDN - CloudFront/Fastly]
        WAF[WAF - Web Application Firewall]
        GATEWAY[API Gateway - Kong]
    end

    subgraph "Application Layer"
        API[API Server - Node.js/Java]
        EVENTS[Event Processors]
        JOBS[Scheduled Jobs]
    end

    subgraph "Service Mesh"
        ISTIO[Istio Service Mesh]
        MTLS[mTLS Encryption]
        TRACE[Distributed Tracing]
    end

    subgraph "Data Layer"
        POSTGRES[(PostgreSQL 15+)]
        REDIS[(Redis 7+ Cluster)]
        KAFKA[Apache Kafka]
    end

    subgraph "Infrastructure Layer"
        K8S[Kubernetes]
        DOCKER[Docker Containers]
        VAULT[HashiCorp Vault]
    end

    subgraph "Observability"
        PROMETHEUS[Prometheus]
        GRAFANA[Grafana]
        ELK[ELK Stack]
        JAEGER[Jaeger Tracing]
    end

    WEB --> CDN
    MOBILE --> CDN
    THIRDPARTY --> GATEWAY
    CDN --> WAF
    WAF --> GATEWAY
    GATEWAY --> API
    API --> ISTIO
    ISTIO --> EVENTS
    ISTIO --> JOBS
    API --> POSTGRES
    API --> REDIS
    EVENTS --> KAFKA
    K8S --> DOCKER
    DOCKER --> VAULT
    API --> PROMETHEUS
    PROMETHEUS --> GRAFANA
    API --> ELK
    ISTIO --> JAEGER
```

### 4.2 Technology Justification

| Technology | Selection | Justification | Alternatives Considered |
|------------|-----------|---------------|------------------------|
| **Language/Runtime** | Node.js 20 or Java 21 | High performance, mature ecosystem, team expertise | Go, Python, .NET |
| **API Framework** | Express/Fastify or Spring Boot | Production-proven, extensive middleware | NestJS, Micronaut |
| **Database** | PostgreSQL 15+ | ACID compliance, JSON support, RLS, partitioning | MySQL, MongoDB |
| **Cache** | Redis 7+ Cluster | Performance, data structures, pub/sub | Memcached, Hazelcast |
| **Message Broker** | Apache Kafka | Durability, ordering, exactly-once semantics | RabbitMQ, AWS SQS |
| **Container Runtime** | Docker | Industry standard, extensive tooling | Podman, containerd |
| **Orchestration** | Kubernetes | Scalability, self-healing, declarative | Docker Swarm, Nomad |
| **Service Mesh** | Istio | mTLS, traffic management, observability | Linkerd, Consul Connect |
| **API Gateway** | Kong | Plugin ecosystem, performance | AWS API Gateway, Traefik |
| **Secrets** | HashiCorp Vault | Dynamic secrets, encryption as service | AWS Secrets Manager |
| **Observability** | Prometheus + Grafana | Standard for Kubernetes, flexibility | Datadog, New Relic |
| **Logging** | ELK Stack | Full-text search, visualization | Splunk, Loki |
| **Tracing** | Jaeger/OpenTelemetry | Open standard, Kubernetes native | Zipkin, X-Ray |

---

## 5. Key Architectural Patterns

### 5.1 Domain-Driven Design

The service is organized into distinct bounded contexts:

```mermaid
graph TB
    subgraph "Ecommerce Bounded Context"
        subgraph "Product Subdomain"
            CATALOG[Catalog Module]
            PRICING[Pricing Module]
            INVENTORY[Inventory Module]
        end

        subgraph "Commerce Subdomain"
            CART[Cart Module]
            CHECKOUT[Checkout Module]
            PROMOTIONS[Promotions Module]
        end

        subgraph "Order Subdomain"
            ORDERS[Order Module]
            FULFILLMENT[Fulfillment Module]
            RETURNS[Returns Module]
        end

        subgraph "Payment Subdomain"
            PAYMENTS[Payment Module]
            REFUNDS[Refund Module]
        end

        subgraph "Subscription Subdomain"
            SUBSCRIPTIONS[Subscription Module]
            BILLING[Billing Module]
        end
    end

    CATALOG --> PRICING
    CART --> PRICING
    CART --> INVENTORY
    CHECKOUT --> CART
    CHECKOUT --> PROMOTIONS
    CHECKOUT --> PAYMENTS
    ORDERS --> FULFILLMENT
    ORDERS --> RETURNS
    RETURNS --> REFUNDS
    SUBSCRIPTIONS --> BILLING
    BILLING --> PAYMENTS
```

### 5.2 Event-Driven Architecture

```mermaid
sequenceDiagram
    participant Client
    participant API as API Server
    participant DB as PostgreSQL
    participant Kafka
    participant Notification as Notification Service
    participant Analytics as Analytics Service

    Client->>API: POST /orders
    API->>DB: Begin Transaction
    API->>DB: Create Order
    API->>DB: Reserve Inventory
    API->>DB: Commit Transaction
    API->>Kafka: Publish OrderCreated Event
    API-->>Client: 201 Created

    Kafka->>Notification: OrderCreated Event
    Notification->>Notification: Send Confirmation Email

    Kafka->>Analytics: OrderCreated Event
    Analytics->>Analytics: Update Dashboards
```

### 5.3 CQRS Pattern

```mermaid
graph TB
    subgraph "Command Side"
        CMD_API[Command API]
        CMD_HANDLER[Command Handlers]
        CMD_DB[(Write Database)]
        EVENT_STORE[(Event Store)]
    end

    subgraph "Query Side"
        QUERY_API[Query API]
        QUERY_HANDLER[Query Handlers]
        READ_DB[(Read Database)]
        CACHE[(Redis Cache)]
    end

    subgraph "Event Processing"
        PROJECTOR[Event Projector]
    end

    CMD_API --> CMD_HANDLER
    CMD_HANDLER --> CMD_DB
    CMD_HANDLER --> EVENT_STORE
    EVENT_STORE --> PROJECTOR
    PROJECTOR --> READ_DB

    QUERY_API --> QUERY_HANDLER
    QUERY_HANDLER --> CACHE
    QUERY_HANDLER --> READ_DB
```

---

## 6. Architecture Decision Records (ADRs)

### ADR-001: Microservice as Single Deployment Unit

**Status**: Accepted

**Context**:
The ecommerce domain has multiple subdomains (products, carts, orders, payments). We need to decide whether to deploy as separate microservices or as a single service with internal modules.

**Decision**:
Deploy as a single microservice with internal domain modules, following a modular monolith approach within the bounded context.

**Rationale**:
- Reduced operational complexity (single deployment, single database)
- Strong consistency between related domains (cart -> order -> payment)
- Easier refactoring and development
- Can be split later if scaling requires it

**Consequences**:
- (+) Simpler deployment and operations
- (+) ACID transactions across domains
- (+) Easier debugging and tracing
- (-) Single scaling unit
- (-) Larger codebase

### ADR-002: Event-Driven Cross-Service Communication

**Status**: Accepted

**Context**:
The ecommerce service needs to communicate with multiple external services (notifications, analytics, search). We need to decide between synchronous (REST/gRPC) and asynchronous (events) communication.

**Decision**:
Use Apache Kafka for cross-service communication where eventual consistency is acceptable. Use synchronous calls only for critical path operations.

**Rationale**:
- Loose coupling between services
- Better failure isolation
- Natural audit log through event history
- Supports event sourcing patterns

**Consequences**:
- (+) Services can evolve independently
- (+) Better scalability and resilience
- (+) Built-in event history
- (-) Eventual consistency complexity
- (-) Event schema management overhead

### ADR-003: Delegated Authentication

**Status**: Accepted

**Context**:
The ecommerce service needs to authenticate users. We can either implement authentication within the service or delegate to a specialized Auth Service.

**Decision**:
Delegate all authentication to the Auth Service. The Ecommerce service validates JWT tokens but does not manage authentication flows.

**Rationale**:
- Single source of truth for identity
- Separation of concerns
- Auth Service can implement SSO, MFA, social login independently
- Reduces security attack surface in ecommerce service

**Consequences**:
- (+) Centralized identity management
- (+) Consistent authentication across services
- (+) Easier to add new auth methods
- (-) Dependency on Auth Service availability
- (-) Token validation latency

### ADR-004: PostgreSQL as Primary Database

**Status**: Accepted

**Context**:
The service needs a primary data store. Options include PostgreSQL, MySQL, MongoDB, and CockroachDB.

**Decision**:
Use PostgreSQL 15+ as the primary database.

**Rationale**:
- ACID compliance for financial transactions
- Native JSON support for flexible schemas
- Row-Level Security for multi-tenant isolation
- Advanced indexing (B-tree, GIN, GIST)
- Mature replication and HA options
- Strong community and tooling

**Consequences**:
- (+) Strong consistency guarantees
- (+) Flexible data modeling
- (+) Well-understood by team
- (-) Vertical scaling limitations
- (-) Sharding complexity if needed

### ADR-005: Redis for Caching and Session Storage

**Status**: Accepted

**Context**:
The service needs caching for performance and temporary storage for sessions and distributed locks.

**Decision**:
Use Redis 7+ Cluster for caching, session storage, rate limiting, and distributed locks.

**Rationale**:
- Sub-millisecond latency
- Rich data structures (sorted sets for leaderboards, hashes for sessions)
- Built-in TTL for cache expiration
- Pub/sub for cache invalidation
- Cluster mode for HA and scaling

**Consequences**:
- (+) Significant performance improvement
- (+) Reduced database load
- (+) Distributed locking capability
- (-) Additional infrastructure component
- (-) Cache invalidation complexity

### ADR-006: API Gateway Pattern

**Status**: Accepted

**Context**:
The service needs to handle cross-cutting concerns like authentication, rate limiting, and request routing.

**Decision**:
Use Kong as the API Gateway in front of all services.

**Rationale**:
- Centralized authentication and authorization
- Rate limiting and throttling
- Request/response transformation
- API versioning support
- Rich plugin ecosystem

**Consequences**:
- (+) Consistent security enforcement
- (+) Simplified service implementation
- (+) Better visibility and monitoring
- (-) Single point of failure (mitigated by HA)
- (-) Additional latency

---

## 7. Quality Attributes

### 7.1 Performance Requirements

| Metric | Target | Measurement |
|--------|--------|-------------|
| API Response Time (P50) | < 100ms | Application metrics |
| API Response Time (P99) | < 500ms | Application metrics |
| Throughput | 10,000 RPS | Load testing |
| Database Query Time (P99) | < 50ms | Database metrics |
| Cache Hit Ratio | > 90% | Redis metrics |
| Event Processing Latency | < 1s | Kafka consumer lag |

### 7.2 Availability Requirements

| Component | Target SLA | Recovery Time |
|-----------|------------|---------------|
| API Server | 99.95% | < 30 seconds |
| Database | 99.99% | < 60 seconds |
| Cache | 99.9% | < 30 seconds |
| Event Processing | 99.9% | < 5 minutes |

### 7.3 Scalability Requirements

| Dimension | Current | Target (1 Year) | Target (3 Years) |
|-----------|---------|-----------------|------------------|
| Daily Orders | 10,000 | 100,000 | 1,000,000 |
| Concurrent Users | 1,000 | 10,000 | 100,000 |
| Product Catalog | 50,000 | 500,000 | 5,000,000 |
| Data Volume | 100 GB | 1 TB | 10 TB |

---

## 8. Deployment Architecture

### 8.1 Kubernetes Deployment

```mermaid
graph TB
    subgraph "Kubernetes Cluster"
        subgraph "Ingress Namespace"
            INGRESS[Ingress Controller]
        end

        subgraph "Ecommerce Namespace"
            subgraph "API Deployment"
                API1[API Pod 1]
                API2[API Pod 2]
                API3[API Pod 3]
            end

            subgraph "Event Processor Deployment"
                EP1[Event Processor 1]
                EP2[Event Processor 2]
            end

            subgraph "Scheduler Deployment"
                SCHED[Scheduler Pod]
            end

            SVC[Service]
            HPA[Horizontal Pod Autoscaler]
        end

        subgraph "Data Namespace"
            POSTGRES[(PostgreSQL StatefulSet)]
            REDIS[(Redis Cluster)]
        end

        subgraph "Kafka Namespace"
            KAFKA[Kafka Cluster]
        end
    end

    INGRESS --> SVC
    SVC --> API1
    SVC --> API2
    SVC --> API3
    HPA --> API1
    HPA --> API2
    HPA --> API3
    API1 --> POSTGRES
    API1 --> REDIS
    EP1 --> KAFKA
    EP2 --> KAFKA
```

### 8.2 Multi-Region Architecture

```mermaid
graph TB
    subgraph "Primary Region (us-east-1)"
        LB1[Load Balancer]
        K8S1[Kubernetes Cluster]
        PG_PRIMARY[(PostgreSQL Primary)]
        REDIS1[Redis Cluster]
        KAFKA1[Kafka Cluster]
    end

    subgraph "DR Region (us-west-2)"
        LB2[Load Balancer]
        K8S2[Kubernetes Cluster]
        PG_REPLICA[(PostgreSQL Replica)]
        REDIS2[Redis Cluster]
        KAFKA2[Kafka Cluster]
    end

    subgraph "Global"
        DNS[Route 53 / Global Load Balancer]
        CDN[CloudFront CDN]
    end

    DNS --> LB1
    DNS --> LB2
    CDN --> LB1
    CDN --> LB2
    LB1 --> K8S1
    LB2 --> K8S2
    PG_PRIMARY -.-> PG_REPLICA
    KAFKA1 -.-> KAFKA2
```

---

## 9. Risk Assessment

### 9.1 Technical Risks

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Database failure | Low | Critical | Multi-AZ deployment, automated failover, regular backups |
| Kafka unavailability | Low | High | Cluster replication, fallback to sync processing |
| Auth Service dependency | Medium | High | Token caching, graceful degradation |
| External service failure | Medium | Medium | Circuit breakers, fallback responses |
| Data breach | Low | Critical | Encryption, access controls, monitoring |

### 9.2 Operational Risks

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Scaling bottlenecks | Medium | High | Performance testing, capacity planning |
| Configuration drift | Medium | Medium | Infrastructure as code, GitOps |
| Knowledge silos | Medium | Medium | Documentation, cross-training |
| Deployment failures | Low | High | Blue-green deployments, rollback procedures |

---

## 10. Next Steps

1. **Review and Approve**: Architecture review board approval
2. **Detailed Design**: Component-level design for each module
3. **Proof of Concept**: Validate key architectural decisions
4. **Infrastructure Setup**: Provision Kubernetes, databases, Kafka
5. **Development**: Phased implementation per roadmap

---

## Related Documents

- [SA-Service-Integration.md](./SA-Service-Integration.md) - External service integration details
- [SA-Domain-Architecture.md](./SA-Domain-Architecture.md) - Internal domain structure
- [SA-API-Design.md](./SA-API-Design.md) - API design patterns
- [SA-Data-Architecture.md](./SA-Data-Architecture.md) - Data layer details
- [SA-Security-Architecture.md](./SA-Security-Architecture.md) - Security implementation
- [SA-Infrastructure.md](./SA-Infrastructure.md) - Infrastructure and deployment

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-26 | Architecture Team | Initial system overview |
