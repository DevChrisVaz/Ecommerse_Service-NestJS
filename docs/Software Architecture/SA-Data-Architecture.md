# SA-Data-Architecture: Data Layer Architecture

## Document Information

| Field | Value |
|-------|-------|
| **Version** | 1.0 |
| **Date** | November 26, 2025 |
| **Classification** | TECHNICAL - CONFIDENTIAL |
| **Status** | Final |
| **Related Documents** | [SA-System-Overview.md](./SA-System-Overview.md), [Database Architecture](../Database%20Architecture.md) |

---

## 1. Overview

This document defines the data layer architecture for the Ecommerce Microservice, including data flow patterns, CQRS implementation, event sourcing, caching strategy, and data consistency patterns. This document complements the detailed Database Architecture document.

### 1.1 Data Architecture Principles

1. **Data Ownership**: Each bounded context owns its data
2. **Polyglot Persistence**: Right database for the right job
3. **Event-Driven Sync**: Use events for cross-service data synchronization
4. **Cache-Aside**: Explicit caching for hot data
5. **Eventual Consistency**: Accept eventual consistency where appropriate
6. **Data Protection**: Encryption and access controls by default

---

## 2. Data Store Overview

### 2.1 Data Store Topology

```mermaid
graph TB
    subgraph "Primary Storage"
        PG_PRIMARY[(PostgreSQL Primary)]
        PG_REPLICA1[(PostgreSQL Replica 1)]
        PG_REPLICA2[(PostgreSQL Replica 2)]
    end

    subgraph "Cache Layer"
        REDIS[(Redis Cluster)]
    end

    subgraph "Event Store"
        KAFKA[Apache Kafka]
    end

    subgraph "Search"
        ES[Elasticsearch]
    end

    subgraph "Application"
        API[API Server]
        EP[Event Processor]
    end

    API -->|Write| PG_PRIMARY
    API -->|Read| PG_REPLICA1
    API -->|Read| PG_REPLICA2
    API -->|Cache| REDIS
    API -->|Publish| KAFKA

    PG_PRIMARY -.->|Replicate| PG_REPLICA1
    PG_PRIMARY -.->|Replicate| PG_REPLICA2

    EP -->|Consume| KAFKA
    EP -->|Index| ES
    EP -->|Update| PG_PRIMARY
```

### 2.2 Data Store Responsibilities

| Store | Purpose | Data Type | Latency |
|-------|---------|-----------|---------|
| **PostgreSQL Primary** | Transactional writes | Structured | < 10ms |
| **PostgreSQL Replicas** | Read queries, Reports | Structured | < 20ms |
| **Redis Cluster** | Caching, Sessions, Locks | Key-Value | < 1ms |
| **Apache Kafka** | Event streaming | Events | < 100ms |
| **Elasticsearch** | Product search | Documents | < 50ms |

---

## 3. CQRS Implementation

### 3.1 CQRS Architecture

```mermaid
graph TB
    subgraph "Command Side"
        CMD_API[Command API]
        CMD_HANDLER[Command Handlers]
        DOMAIN[Domain Model]
        WRITE_REPO[Write Repository]
        WRITE_DB[(Write DB)]
        EVENT_STORE[(Event Store)]
    end

    subgraph "Event Processing"
        EVENT_BUS[Event Bus]
        PROJECTOR[Projectors]
    end

    subgraph "Query Side"
        QUERY_API[Query API]
        QUERY_HANDLER[Query Handlers]
        READ_REPO[Read Repository]
        READ_DB[(Read DB)]
        CACHE[(Cache)]
    end

    CMD_API --> CMD_HANDLER
    CMD_HANDLER --> DOMAIN
    DOMAIN --> WRITE_REPO
    WRITE_REPO --> WRITE_DB
    DOMAIN --> EVENT_STORE

    EVENT_STORE --> EVENT_BUS
    EVENT_BUS --> PROJECTOR
    PROJECTOR --> READ_DB

    QUERY_API --> QUERY_HANDLER
    QUERY_HANDLER --> CACHE
    QUERY_HANDLER --> READ_REPO
    READ_REPO --> READ_DB
```

### 3.2 Command and Query Separation

| Aspect | Command Side | Query Side |
|--------|-------------|------------|
| **Operations** | Create, Update, Delete | Read |
| **Database** | PostgreSQL Primary | PostgreSQL Replicas |
| **Model** | Domain Aggregates | Denormalized Views |
| **Consistency** | Strong (ACID) | Eventual |
| **Optimization** | Write performance | Read performance |
| **Cache** | Write-through | Cache-aside |

### 3.3 Query Models (Materialized Views)

#### Product Catalog View
```sql
CREATE MATERIALIZED VIEW query.product_catalog AS
SELECT
    p.product_id,
    p.sku,
    p.name,
    p.slug,
    p.description,
    p.status,
    p.visibility,
    p.brand,
    pv.variant_id,
    pv.variant_sku,
    pv.variant_name,
    pv.attributes,
    pp.currency_code,
    pp.amount as price,
    pp.compare_at_amount,
    i.quantity_available,
    array_agg(DISTINCT c.name) as categories,
    p.search_vector
FROM ecommerce.products p
JOIN ecommerce.product_variants pv ON p.product_id = pv.product_id
LEFT JOIN ecommerce.product_prices pp ON pv.variant_id = pp.variant_id
    AND pp.price_type = 'REGULAR'
    AND pp.valid_from <= NOW()
    AND (pp.valid_to IS NULL OR pp.valid_to > NOW())
LEFT JOIN ecommerce.inventory i ON pv.variant_id = i.variant_id
LEFT JOIN ecommerce.product_categories pc ON p.product_id = pc.product_id
LEFT JOIN ecommerce.categories c ON pc.category_id = c.category_id
WHERE p.status = 'ACTIVE'
GROUP BY p.product_id, pv.variant_id, pp.price_id, i.inventory_id;
```

#### Order Summary View
```sql
CREATE MATERIALIZED VIEW query.order_summary AS
SELECT
    o.order_id,
    o.order_number,
    o.customer_id,
    o.status,
    o.financial_status,
    o.fulfillment_status,
    o.currency_code,
    o.subtotal,
    o.tax_amount,
    o.shipping_amount,
    o.discount_amount,
    o.total,
    o.placed_at,
    o.created_at,
    json_agg(json_build_object(
        'product_name', oi.product_name,
        'variant_name', oi.variant_name,
        'quantity', oi.quantity,
        'price', oi.price_amount,
        'total', oi.total_amount
    )) as items,
    COUNT(oi.order_item_id) as item_count
FROM ecommerce.orders o
LEFT JOIN ecommerce.order_items oi ON o.order_id = oi.order_id
GROUP BY o.order_id;
```

### 3.4 Projector Implementation

```mermaid
sequenceDiagram
    participant Domain
    participant EventStore
    participant EventBus
    participant Projector
    participant ReadDB
    participant Cache

    Domain->>EventStore: Store Event
    EventStore->>EventBus: Publish Event
    EventBus->>Projector: Deliver Event

    Projector->>ReadDB: Update Read Model
    Projector->>Cache: Invalidate Cache

    Note over Projector: Idempotent processing
    Note over Projector: Handle out-of-order
```

---

## 4. Event Sourcing

### 4.1 Event Store Design

```mermaid
erDiagram
    DOMAIN_EVENTS {
        uuid event_id PK
        uuid aggregate_id
        string aggregate_type
        string event_type
        int event_version
        jsonb event_data
        jsonb metadata
        timestamp created_at
        string created_by
    }

    EVENT_SNAPSHOTS {
        uuid snapshot_id PK
        uuid aggregate_id
        string aggregate_type
        int version
        jsonb state
        timestamp created_at
    }

    DOMAIN_EVENTS ||--o{ EVENT_SNAPSHOTS : "aggregates to"
```

### 4.2 Event Types

| Aggregate | Event | Description |
|-----------|-------|-------------|
| **Order** | OrderCreated | New order placed |
| | OrderConfirmed | Payment successful |
| | OrderCancelled | Order cancelled |
| | OrderShipped | Shipment created |
| | OrderDelivered | Delivery confirmed |
| **Cart** | CartCreated | New cart |
| | ItemAdded | Item added to cart |
| | ItemRemoved | Item removed |
| | CartAbandoned | Cart abandoned |
| **Inventory** | StockReserved | Stock reserved |
| | StockReleased | Reservation released |
| | StockDecremented | Stock reduced |
| **Payment** | PaymentAuthorized | Payment authorized |
| | PaymentCaptured | Payment captured |
| | PaymentRefunded | Refund processed |

### 4.3 Event Schema

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "event_id": {
      "type": "string",
      "format": "uuid"
    },
    "aggregate_id": {
      "type": "string",
      "format": "uuid"
    },
    "aggregate_type": {
      "type": "string",
      "enum": ["Order", "Cart", "Inventory", "Payment", "Subscription"]
    },
    "event_type": {
      "type": "string"
    },
    "event_version": {
      "type": "integer",
      "minimum": 1
    },
    "event_data": {
      "type": "object"
    },
    "metadata": {
      "type": "object",
      "properties": {
        "correlation_id": { "type": "string" },
        "causation_id": { "type": "string" },
        "user_id": { "type": "string" },
        "timestamp": { "type": "string", "format": "date-time" }
      }
    }
  },
  "required": ["event_id", "aggregate_id", "aggregate_type", "event_type", "event_version", "event_data"]
}
```

### 4.4 Aggregate Reconstruction

```mermaid
sequenceDiagram
    participant Service
    participant EventStore
    participant Snapshot

    Service->>Snapshot: Get Latest Snapshot
    alt Snapshot Exists
        Snapshot-->>Service: Snapshot (version N)
        Service->>EventStore: Get Events After Version N
    else No Snapshot
        Service->>EventStore: Get All Events
    end

    EventStore-->>Service: Events

    Service->>Service: Apply Events to State

    Note over Service: State rebuilt
```

### 4.5 Snapshotting Strategy

| Aggregate | Snapshot Frequency | Retention |
|-----------|-------------------|-----------|
| Order | Every 10 events | 90 days |
| Cart | Every 20 events | 30 days |
| Subscription | Every 5 events | 365 days |

---

## 5. Caching Strategy

### 5.1 Cache Architecture

```mermaid
graph TB
    subgraph "Application"
        API[API Server]
        CACHE_CLIENT[Cache Client]
    end

    subgraph "Redis Cluster"
        MASTER1[Master 1]
        MASTER2[Master 2]
        MASTER3[Master 3]
        REPLICA1[Replica 1]
        REPLICA2[Replica 2]
        REPLICA3[Replica 3]
    end

    API --> CACHE_CLIENT
    CACHE_CLIENT --> MASTER1
    CACHE_CLIENT --> MASTER2
    CACHE_CLIENT --> MASTER3

    MASTER1 -.-> REPLICA1
    MASTER2 -.-> REPLICA2
    MASTER3 -.-> REPLICA3
```

### 5.2 Cache Patterns

#### Cache-Aside (Read-Through)
```mermaid
sequenceDiagram
    participant Client
    participant API
    participant Cache
    participant Database

    Client->>API: GET /products/123
    API->>Cache: Get product:123
    alt Cache Hit
        Cache-->>API: Product data
    else Cache Miss
        API->>Database: SELECT * FROM products
        Database-->>API: Product data
        API->>Cache: SET product:123 (TTL: 1h)
    end
    API-->>Client: Product data
```

#### Write-Through
```mermaid
sequenceDiagram
    participant Client
    participant API
    participant Cache
    participant Database

    Client->>API: PUT /carts/123
    API->>Database: UPDATE carts
    Database-->>API: Success
    API->>Cache: SET cart:123
    Cache-->>API: Success
    API-->>Client: 200 OK
```

#### Cache Invalidation
```mermaid
sequenceDiagram
    participant EventProcessor
    participant Kafka
    participant Cache
    participant Database

    Kafka->>EventProcessor: ProductUpdated event
    EventProcessor->>Cache: DELETE product:*
    EventProcessor->>Database: Refresh materialized view
```

### 5.3 Cache Key Patterns

| Domain | Key Pattern | TTL | Notes |
|--------|-------------|-----|-------|
| **Product** | `product:{id}` | 1 hour | Invalidate on update |
| **Catalog** | `catalog:{category}:{page}` | 5 min | Invalidate on product change |
| **Price** | `price:{variant}:{segment}` | 5 min | Invalidate on price change |
| **Inventory** | `inventory:{variant}` | 1 min | Short TTL for accuracy |
| **Cart** | `cart:{token}` | 24 hours | Invalidate on change |
| **Session** | `session:{id}` | 30 min | Sliding expiration |
| **Token** | `token:{hash}` | 5 min | Auth token validation |
| **Rate Limit** | `rate:{customer}:{endpoint}` | 1 min | Counter |

### 5.4 Cache Configuration

```yaml
redis:
  cluster:
    nodes:
      - redis-1.internal:6379
      - redis-2.internal:6379
      - redis-3.internal:6379
    max_redirects: 3
    read_from_replicas: true

  connection:
    pool_size: 50
    min_idle: 10
    max_wait: 5s
    idle_timeout: 300s

  defaults:
    ttl: 3600s
    serialization: json
    compression: true
    compression_threshold: 1024

  keys:
    product:
      ttl: 3600s
      prefix: prod
    cart:
      ttl: 86400s
      prefix: cart
    session:
      ttl: 1800s
      prefix: sess
    inventory:
      ttl: 60s
      prefix: inv
```

### 5.5 Distributed Locking

```mermaid
sequenceDiagram
    participant Service1
    participant Service2
    participant Redis

    Service1->>Redis: SET lock:inventory:123 NX EX 30
    Redis-->>Service1: OK

    Service2->>Redis: SET lock:inventory:123 NX EX 30
    Redis-->>Service2: nil (lock exists)

    Service1->>Service1: Process inventory
    Service1->>Redis: DEL lock:inventory:123

    Service2->>Redis: SET lock:inventory:123 NX EX 30
    Redis-->>Service2: OK
```

---

## 6. Data Flow Patterns

### 6.1 Order Creation Flow

```mermaid
sequenceDiagram
    participant Client
    participant API
    participant Cart
    participant Inventory
    participant Order
    participant Payment
    participant EventBus
    participant Notification

    Client->>API: POST /checkout/complete
    API->>Cart: Get cart
    API->>Inventory: Reserve items

    alt Reservation Success
        API->>Order: Create order (PENDING)
        API->>Payment: Create payment intent
        API-->>Client: Return client_secret

        Client->>Payment: Confirm payment
        Payment->>API: Webhook: payment.succeeded

        API->>Order: Confirm order
        API->>Inventory: Convert to order reservation
        API->>Cart: Mark converted
        API->>EventBus: Publish OrderConfirmed

        EventBus->>Notification: OrderConfirmed
        Notification->>Notification: Send confirmation email

    else Reservation Failed
        API-->>Client: 422 Insufficient Inventory
    end
```

### 6.2 Product Update Flow

```mermaid
sequenceDiagram
    participant Admin
    participant API
    participant Product
    participant EventBus
    participant Projector
    participant Cache
    participant Search

    Admin->>API: PUT /products/123
    API->>Product: Update product
    Product->>Product: Validate
    Product->>Product: Save to DB
    Product->>EventBus: Publish ProductUpdated

    par Cache Invalidation
        EventBus->>Cache: Invalidate product:123
        Cache->>Cache: DEL product:123
    and Search Index
        EventBus->>Search: Update index
        Search->>Search: Reindex document
    and Read Model
        EventBus->>Projector: Update view
        Projector->>Projector: Refresh materialized view
    end

    API-->>Admin: 200 OK
```

### 6.3 Inventory Reservation Flow

```mermaid
sequenceDiagram
    participant Cart
    participant Inventory
    participant Redis
    participant PostgreSQL

    Cart->>Inventory: Reserve(variant, quantity)
    Inventory->>Redis: SETNX lock:inv:{variant}

    alt Lock Acquired
        Inventory->>PostgreSQL: SELECT ... FOR UPDATE
        PostgreSQL-->>Inventory: Current stock

        alt Stock Available
            Inventory->>PostgreSQL: UPDATE reserved
            Inventory->>PostgreSQL: INSERT reservation
            Inventory->>Redis: DEL lock:inv:{variant}
            Inventory->>Redis: SET inv:{variant} (new value)
            Inventory-->>Cart: ReservationId
        else Stock Insufficient
            Inventory->>Redis: DEL lock:inv:{variant}
            Inventory-->>Cart: InsufficientStockError
        end
    else Lock Failed
        Inventory-->>Cart: ConcurrencyError (retry)
    end
```

---

## 7. Data Consistency

### 7.1 Consistency Levels

| Operation | Consistency | Pattern |
|-----------|-------------|---------|
| Order creation | Strong | ACID transaction |
| Inventory update | Strong | Pessimistic locking |
| Cart update | Strong | Optimistic locking |
| Product read | Eventual | Cache + periodic refresh |
| Search results | Eventual | Event-driven indexing |
| Analytics | Eventual | Async event processing |

### 7.2 Saga Pattern for Distributed Transactions

```mermaid
graph TB
    subgraph "Order Saga"
        START[Start Checkout] --> RESERVE[Reserve Inventory]
        RESERVE -->|Success| PAYMENT[Process Payment]
        RESERVE -->|Failure| FAIL1[Saga Failed]

        PAYMENT -->|Success| CREATE_ORDER[Create Order]
        PAYMENT -->|Failure| COMP1[Compensate: Release Inventory]
        COMP1 --> FAIL2[Saga Failed]

        CREATE_ORDER -->|Success| NOTIFY[Send Notification]
        CREATE_ORDER -->|Failure| COMP2[Compensate: Refund Payment]
        COMP2 --> COMP3[Compensate: Release Inventory]
        COMP3 --> FAIL3[Saga Failed]

        NOTIFY --> COMPLETE[Saga Complete]
    end
```

### 7.3 Saga Implementation

```yaml
sagas:
  checkout:
    steps:
      - name: reserve_inventory
        action: inventory.reserve
        compensate: inventory.release

      - name: process_payment
        action: payment.authorize
        compensate: payment.cancel

      - name: create_order
        action: order.create
        compensate: order.cancel

      - name: confirm_inventory
        action: inventory.confirm
        compensate: null  # No compensation needed

      - name: send_notification
        action: notification.send
        compensate: null  # No compensation needed

    timeout: 30s
    retry:
      max_attempts: 3
      backoff: exponential
```

### 7.4 Outbox Pattern

```mermaid
graph TB
    subgraph "Transaction"
        WRITE[Write to DB]
        OUTBOX[Write to Outbox]
    end

    subgraph "Event Publishing"
        RELAY[Outbox Relay]
        KAFKA[Kafka]
    end

    WRITE --> OUTBOX
    OUTBOX -.->|Poll| RELAY
    RELAY --> KAFKA

    Note[Single Transaction Boundary]
```

```sql
CREATE TABLE ecommerce.outbox (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    aggregate_type VARCHAR(100) NOT NULL,
    aggregate_id UUID NOT NULL,
    event_type VARCHAR(100) NOT NULL,
    payload JSONB NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    published_at TIMESTAMPTZ,
    retry_count INT DEFAULT 0
);

CREATE INDEX idx_outbox_unpublished ON ecommerce.outbox(created_at)
    WHERE published_at IS NULL;
```

---

## 8. Data Partitioning

### 8.1 Table Partitioning Strategy

| Table | Partition By | Strategy | Retention |
|-------|-------------|----------|-----------|
| orders | created_at | Monthly | 7 years |
| order_items | (order created_at) | Monthly | 7 years |
| audit_log | created_at | Weekly | 90 days |
| security_events | created_at | Weekly | 365 days |
| carts | created_at | Weekly | 30 days |

### 8.2 Partition Configuration

```sql
-- Orders partitioned by month
CREATE TABLE ecommerce.orders (
    order_id UUID NOT NULL,
    order_number VARCHAR(50) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL,
    -- other columns
) PARTITION BY RANGE (created_at);

-- Create partitions
CREATE TABLE ecommerce.orders_2025_01 PARTITION OF ecommerce.orders
    FOR VALUES FROM ('2025-01-01') TO ('2025-02-01');

CREATE TABLE ecommerce.orders_2025_02 PARTITION OF ecommerce.orders
    FOR VALUES FROM ('2025-02-01') TO ('2025-03-01');

-- Automated partition creation (pg_partman)
SELECT partman.create_parent(
    'ecommerce.orders',
    'created_at',
    'native',
    'monthly'
);
```

---

## 9. Data Replication

### 9.1 Replication Topology

```mermaid
graph TB
    subgraph "Primary Region (us-east-1)"
        PRIMARY[(PostgreSQL Primary)]
        REPLICA1[(Sync Replica)]
    end

    subgraph "Read Replicas"
        REPLICA2[(Async Replica 1)]
        REPLICA3[(Async Replica 2)]
    end

    subgraph "DR Region (us-west-2)"
        DR_REPLICA[(DR Replica)]
    end

    PRIMARY -->|Sync| REPLICA1
    PRIMARY -->|Async| REPLICA2
    PRIMARY -->|Async| REPLICA3
    PRIMARY -->|Async| DR_REPLICA
```

### 9.2 Replication Configuration

```yaml
replication:
  primary:
    host: pg-primary.internal
    port: 5432
    wal_level: logical
    max_wal_senders: 10
    synchronous_commit: remote_write

  sync_replica:
    host: pg-sync.internal
    synchronous_standby_names: 'sync_replica'
    max_standby_streaming_delay: 30s

  async_replicas:
    - host: pg-async-1.internal
      max_lag_bytes: 16MB
    - host: pg-async-2.internal
      max_lag_bytes: 16MB

  dr_replica:
    host: pg-dr.us-west-2.internal
    max_lag_bytes: 64MB
    archive_mode: on
```

---

## 10. Data Migration

### 10.1 Migration Strategy

```mermaid
graph TB
    subgraph "Migration Pipeline"
        DEV[Development] --> TEST[Testing]
        TEST --> STAGING[Staging]
        STAGING --> PROD[Production]
    end

    subgraph "Migration Steps"
        EXPAND[1. Expand: Add new schema]
        MIGRATE[2. Migrate: Copy data]
        CONTRACT[3. Contract: Remove old schema]
    end

    DEV --> EXPAND
    TEST --> MIGRATE
    STAGING --> CONTRACT
```

### 10.2 Zero-Downtime Migration

| Phase | Action | Rollback |
|-------|--------|----------|
| **Expand** | Add new columns/tables | Drop new objects |
| **Dual-Write** | Write to both schemas | Disable new writes |
| **Backfill** | Copy historical data | N/A (data preserved) |
| **Cutover** | Switch reads to new | Revert read path |
| **Contract** | Remove old schema | Restore from backup |

### 10.3 Migration Tracking

```sql
CREATE TABLE ecommerce.schema_migrations (
    version VARCHAR(20) PRIMARY KEY,
    description TEXT NOT NULL,
    script_name VARCHAR(255) NOT NULL,
    checksum VARCHAR(64) NOT NULL,
    applied_at TIMESTAMPTZ DEFAULT NOW(),
    applied_by VARCHAR(255) DEFAULT CURRENT_USER,
    execution_time_ms INT
);
```

---

## 11. Data Backup and Recovery

### 11.1 Backup Strategy

```mermaid
graph TB
    subgraph "Backup Types"
        FULL[Full Backup - Weekly]
        DIFF[Differential - Daily]
        WAL[WAL Archive - Continuous]
    end

    subgraph "Storage"
        S3[(S3 - Primary)]
        GLACIER[(Glacier - Archive)]
    end

    FULL --> S3
    DIFF --> S3
    WAL --> S3

    S3 -->|30 days| GLACIER
```

### 11.2 Backup Configuration

```yaml
backup:
  full:
    schedule: "0 2 * * 0"  # Sunday 2 AM
    retention: 5  # Keep 5 full backups
    storage: s3://backups/ecommerce/full/

  differential:
    schedule: "0 2 * * 1-6"  # Mon-Sat 2 AM
    retention: 7  # Keep 7 differentials
    storage: s3://backups/ecommerce/diff/

  wal:
    archive_command: 'aws s3 cp %p s3://backups/ecommerce/wal/%f'
    archive_timeout: 300s

  encryption:
    enabled: true
    algorithm: AES-256-GCM
    key_id: alias/backup-key

  verification:
    schedule: "0 6 * * 0"  # Sunday 6 AM
    test_restore: true
```

### 11.3 Recovery Objectives

| Metric | Target | Measurement |
|--------|--------|-------------|
| **RPO** | 1 hour | WAL archive interval |
| **RTO** | 4 hours | Full restore + replay |
| **MTTR** | 2 hours | Automated failover |

---

## 12. Data Governance

### 12.1 Data Classification

| Classification | Description | Examples | Controls |
|----------------|-------------|----------|----------|
| **Critical** | Highest sensitivity | Payment tokens, Auth secrets | Encryption, HSM, MFA access |
| **Confidential** | PII, Business sensitive | Customer email, Contract prices | Encryption, RBAC, Audit |
| **Internal** | Internal use only | Product catalog, Inventory | Access control |
| **Public** | Public information | Published prices, Categories | Minimal controls |

### 12.2 Data Retention

| Data Type | Retention | Archive | Deletion |
|-----------|-----------|---------|----------|
| Orders | 7 years | After 2 years | Anonymize |
| Payments | 7 years | After 2 years | Purge |
| Customers | 3 years inactive | N/A | Anonymize |
| Carts | 30 days | N/A | Delete |
| Audit Logs | 90 days | After 90 days | Archive |
| Security Events | 1 year | After 1 year | Archive |

### 12.3 GDPR Compliance

```sql
-- Right to erasure
CREATE OR REPLACE FUNCTION gdpr_erase_customer(p_customer_id UUID)
RETURNS void AS $$
BEGIN
    -- Anonymize customer record
    UPDATE ecommerce.customers
    SET email = 'deleted@anonymized.com',
        email_hash = hash_pii('deleted@anonymized.com'),
        phone_encrypted = NULL,
        first_name_encrypted = encrypt_pii('Deleted'),
        last_name_encrypted = encrypt_pii('User'),
        customer_status = 'DELETED',
        updated_at = NOW()
    WHERE customer_id = p_customer_id;

    -- Delete addresses
    DELETE FROM ecommerce.addresses
    WHERE customer_id = p_customer_id;

    -- Delete payment methods
    DELETE FROM ecommerce.payment_methods
    WHERE customer_id = p_customer_id;

    -- Log erasure
    INSERT INTO audit.gdpr_requests (customer_id, request_type, completed_at)
    VALUES (p_customer_id, 'ERASURE', NOW());
END;
$$ LANGUAGE plpgsql;
```

---

## 13. Monitoring and Observability

### 13.1 Data Layer Metrics

| Metric | Description | Alert Threshold |
|--------|-------------|-----------------|
| `db.connection.active` | Active connections | > 80% pool |
| `db.query.duration_ms` | Query latency | P99 > 100ms |
| `db.replication.lag_bytes` | Replication lag | > 16MB |
| `cache.hit_ratio` | Cache hit rate | < 90% |
| `cache.memory_usage` | Memory usage | > 80% |
| `kafka.consumer.lag` | Event processing lag | > 1000 |

### 13.2 Query Performance Monitoring

```sql
-- Slow query detection
CREATE EXTENSION IF NOT EXISTS pg_stat_statements;

SELECT
    calls,
    mean_exec_time,
    total_exec_time,
    rows,
    query
FROM pg_stat_statements
WHERE mean_exec_time > 100  -- > 100ms
ORDER BY mean_exec_time DESC
LIMIT 20;
```

---

## Related Documents

- [SA-System-Overview.md](./SA-System-Overview.md) - System context
- [SA-Domain-Architecture.md](./SA-Domain-Architecture.md) - Domain model
- [Database Architecture](../Database%20Architecture.md) - Detailed schema
- [Security Requirements](../Security%20Requirements.md) - Data security

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-26 | Architecture Team | Initial data architecture documentation |
