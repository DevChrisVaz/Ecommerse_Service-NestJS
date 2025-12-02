# SA-Service-Integration: External Service Integration Architecture

## Document Information

| Field | Value |
|-------|-------|
| **Version** | 1.0 |
| **Date** | November 26, 2025 |
| **Classification** | TECHNICAL - CONFIDENTIAL |
| **Status** | Final |
| **Related Documents** | [SA-System-Overview.md](./SA-System-Overview.md), [Security Requirements](../Security%20Requirements.md) |

---

## 1. Overview

This document defines how the Ecommerce Microservice integrates with external services within the microservices ecosystem. It specifies communication patterns, API contracts, event schemas, and resilience strategies for each integration.

### 1.1 Integration Principles

1. **Loose Coupling**: Services should be independently deployable
2. **Contract-First**: Define interfaces before implementation
3. **Eventual Consistency**: Accept eventual consistency where appropriate
4. **Resilience**: Handle failures gracefully with circuit breakers
5. **Observability**: All integrations must be traceable

### 1.2 Communication Patterns Overview

| Pattern | Use Case | Services |
|---------|----------|----------|
| **Synchronous REST** | Real-time queries, critical path | Auth, Users, Payment, Tax, Shipping, Fraud |
| **Synchronous gRPC** | High-performance internal calls | Auth (token validation) |
| **Async Events (Kafka)** | Cross-service notifications | Notifications, Search, Analytics |
| **Webhooks** | External service callbacks | Payment Gateway |

---

## 2. Service Dependencies Map

### 2.1 Complete Integration Diagram

```mermaid
graph TB
    subgraph "Ecommerce Microservice"
        API[API Server]
        EP[Event Processor]
        PUB[Event Publisher]
    end

    subgraph "Internal Services - Synchronous"
        AUTH[Auth Service]
        USERS[Users/Identity Service]
        FILES[File Storage Service]
    end

    subgraph "External Services - Synchronous"
        PAYMENT[Payment Gateway]
        TAX[Tax Service]
        SHIPPING[Shipping Service]
        FRAUD[Fraud Detection]
    end

    subgraph "Internal Services - Async"
        NOTIFY[Notification Service]
        SEARCH[Search Service]
        ANALYTICS[Analytics Service]
    end

    subgraph "Message Broker"
        KAFKA[Apache Kafka]
    end

    API -->|mTLS/gRPC| AUTH
    API -->|mTLS/REST| USERS
    API -->|mTLS/REST| FILES
    API -->|HTTPS/REST| PAYMENT
    API -->|HTTPS/REST| TAX
    API -->|HTTPS/REST| SHIPPING
    API -->|HTTPS/REST| FRAUD

    PUB --> KAFKA
    KAFKA --> NOTIFY
    KAFKA --> SEARCH
    KAFKA --> ANALYTICS
    KAFKA --> EP

    PAYMENT -->|Webhook| API
```

### 2.2 Dependency Matrix

| Service | Criticality | Sync/Async | Fallback Strategy | Circuit Breaker |
|---------|-------------|------------|-------------------|-----------------|
| Auth Service | Critical | Sync (gRPC) | Deny access | Yes |
| Users Service | High | Sync (REST) | Use cached data | Yes |
| Payment Gateway | Critical | Sync (REST) | Queue for retry | Yes |
| Tax Service | High | Sync (REST) | Use fallback rates | Yes |
| Shipping Service | High | Sync (REST) | Use estimated rates | Yes |
| Fraud Detection | Medium | Sync (REST) | Allow with flag | Yes |
| Notification Service | Low | Async (Kafka) | Queue indefinitely | N/A |
| Search Service | Low | Async (Kafka) | Queue indefinitely | N/A |
| Analytics Service | Low | Async (Kafka) | Queue indefinitely | N/A |
| File Storage | Medium | Sync (REST) | Return placeholder | Yes |

---

## 3. Auth Service Integration

### 3.1 Integration Overview

The Auth Service is the sole authority for authentication. Ecommerce validates JWT tokens but never handles login flows.

```mermaid
sequenceDiagram
    participant Client
    participant Gateway as API Gateway
    participant Ecommerce
    participant Auth as Auth Service
    participant Redis

    Client->>Gateway: Request with JWT
    Gateway->>Ecommerce: Forward with JWT

    alt Token in Cache
        Ecommerce->>Redis: Check token cache
        Redis-->>Ecommerce: Cached validation result
    else Token not Cached
        Ecommerce->>Auth: ValidateToken(JWT)
        Auth-->>Ecommerce: TokenValidation Response
        Ecommerce->>Redis: Cache result (5 min TTL)
    end

    alt Valid Token
        Ecommerce->>Ecommerce: Extract claims, proceed
        Ecommerce-->>Client: 200 OK
    else Invalid Token
        Ecommerce-->>Client: 401 Unauthorized
    end
```

### 3.2 API Contract

**Service**: Auth Service
**Protocol**: gRPC over mTLS
**Base URL**: `grpc://auth-service.internal:50051`

#### Token Validation

```protobuf
service AuthService {
  rpc ValidateToken(ValidateTokenRequest) returns (ValidateTokenResponse);
  rpc GetUserPermissions(GetPermissionsRequest) returns (GetPermissionsResponse);
  rpc RefreshToken(RefreshTokenRequest) returns (RefreshTokenResponse);
}

message ValidateTokenRequest {
  string token = 1;
  string audience = 2; // "ecommerce-service"
}

message ValidateTokenResponse {
  bool valid = 1;
  string user_id = 2;
  string customer_id = 3;
  string customer_type = 4; // "B2C", "B2B", "GUEST"
  repeated string roles = 5;
  int64 expires_at = 6;
  string error_code = 7;
}
```

### 3.3 Token Claims Expected

```json
{
  "sub": "user-uuid",
  "customer_id": "customer-uuid",
  "customer_type": "B2C",
  "roles": ["customer", "premium"],
  "permissions": ["read:orders", "write:cart"],
  "iss": "auth-service",
  "aud": "ecommerce-service",
  "iat": 1700000000,
  "exp": 1700003600,
  "jti": "unique-token-id"
}
```

### 3.4 Resilience Configuration

```yaml
auth-service:
  circuit_breaker:
    failure_threshold: 5
    success_threshold: 3
    timeout: 30s
    half_open_requests: 3
  retry:
    max_attempts: 3
    initial_delay: 100ms
    max_delay: 1s
    multiplier: 2
  timeout: 50ms
  cache:
    enabled: true
    ttl: 300s # 5 minutes
    key_pattern: "auth:token:{token_hash}"
  fallback:
    strategy: "deny"
    log_level: "error"
```

---

## 4. Users/Identity Service Integration

### 4.1 Integration Overview

The Users Service owns all customer PII. Ecommerce stores only `customer_id` references.

```mermaid
sequenceDiagram
    participant Ecommerce
    participant Users as Users Service
    participant Cache as Redis Cache

    Note over Ecommerce: Need customer details for order

    Ecommerce->>Cache: Get customer:{customer_id}
    alt Cache Hit
        Cache-->>Ecommerce: Customer data
    else Cache Miss
        Ecommerce->>Users: GET /customers/{id}
        Users-->>Ecommerce: Customer profile
        Ecommerce->>Cache: Set customer:{id} (TTL: 1h)
    end
```

### 4.2 API Contract

**Service**: Users/Identity Service
**Protocol**: REST over mTLS
**Base URL**: `https://users-service.internal:8443`

#### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/customers/{id}` | Get customer profile |
| GET | `/api/v1/customers/{id}/addresses` | Get customer addresses |
| POST | `/api/v1/customers/{id}/addresses` | Create address |
| PUT | `/api/v1/customers/{id}/addresses/{aid}` | Update address |
| GET | `/api/v1/customers/{id}/preferences` | Get preferences |

#### Get Customer Profile

**Request**:
```http
GET /api/v1/customers/{customer_id}
X-Request-ID: {correlation-id}
X-Service-Name: ecommerce-service
Authorization: Bearer {service-token}
```

**Response**:
```json
{
  "customer_id": "uuid",
  "customer_number": "CUST-123456",
  "customer_type": "B2C",
  "email": "customer@example.com",
  "phone": "+1-555-0100",
  "first_name": "John",
  "last_name": "Doe",
  "company_name": null,
  "segment": "premium",
  "loyalty_tier": "gold",
  "preferences": {
    "currency": "USD",
    "language": "en-US",
    "marketing_consent": true
  },
  "created_at": "2025-01-15T10:00:00Z"
}
```

### 4.3 Data Mapping

| Ecommerce Field | Users Service Field | Notes |
|-----------------|---------------------|-------|
| customer_id | customer_id | Primary reference |
| - | email | Never stored in Ecommerce |
| - | phone | Never stored in Ecommerce |
| - | first_name, last_name | Never stored in Ecommerce |
| segment_id | segment | Synced via events |

### 4.4 Event Subscription

Ecommerce subscribes to customer events:

```json
{
  "topic": "users.customer.events",
  "events": [
    "CustomerCreated",
    "CustomerUpdated",
    "CustomerDeleted",
    "CustomerSegmentChanged"
  ]
}
```

---

## 5. Payment Gateway Integration

### 5.1 Integration Overview

The Payment Gateway handles all payment processing. Ecommerce never stores raw card data.

```mermaid
sequenceDiagram
    participant Client
    participant Ecommerce
    participant Payment as Payment Gateway
    participant Redis

    Client->>Ecommerce: Submit Order
    Ecommerce->>Payment: Create PaymentIntent
    Payment-->>Ecommerce: PaymentIntent (client_secret)
    Ecommerce-->>Client: Return client_secret

    Client->>Payment: Confirm Payment (card details)
    Payment-->>Client: Payment result

    Payment->>Ecommerce: Webhook: payment.succeeded
    Ecommerce->>Ecommerce: Update order status
```

### 5.2 API Contract

**Service**: Payment Gateway (Stripe-like interface)
**Protocol**: HTTPS with API Key + Signature
**Base URL**: `https://api.paymentgateway.com/v1`

#### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/payment_intents` | Create payment intent |
| GET | `/payment_intents/{id}` | Get payment intent |
| POST | `/payment_intents/{id}/capture` | Capture authorized payment |
| POST | `/payment_intents/{id}/cancel` | Cancel payment intent |
| POST | `/refunds` | Create refund |

#### Create Payment Intent

**Request**:
```http
POST /v1/payment_intents
Content-Type: application/json
Authorization: Bearer {api_key}
Idempotency-Key: {unique-key}

{
  "amount": 9999,
  "currency": "usd",
  "payment_method_types": ["card"],
  "metadata": {
    "order_id": "order-uuid",
    "customer_id": "customer-uuid"
  },
  "capture_method": "automatic"
}
```

**Response**:
```json
{
  "id": "pi_1234567890",
  "object": "payment_intent",
  "amount": 9999,
  "currency": "usd",
  "status": "requires_payment_method",
  "client_secret": "pi_1234567890_secret_abcdef",
  "created": 1700000000
}
```

### 5.3 Webhook Events

**Webhook URL**: `https://ecommerce.example.com/webhooks/payments`
**Signature Header**: `X-Payment-Signature`

| Event | Description | Action |
|-------|-------------|--------|
| `payment_intent.succeeded` | Payment successful | Confirm order |
| `payment_intent.payment_failed` | Payment failed | Mark order failed |
| `charge.refunded` | Refund processed | Update refund status |
| `payment_method.attached` | Card saved | Update customer |

**Webhook Payload**:
```json
{
  "id": "evt_1234567890",
  "type": "payment_intent.succeeded",
  "created": 1700000000,
  "data": {
    "object": {
      "id": "pi_1234567890",
      "amount": 9999,
      "status": "succeeded",
      "metadata": {
        "order_id": "order-uuid"
      }
    }
  }
}
```

### 5.4 Security Requirements

- **PCI DSS Compliance**: Never transmit or store raw card data
- **Tokenization**: Use payment tokens exclusively
- **Idempotency**: All mutation requests must include idempotency key
- **Webhook Verification**: Validate signature on all webhooks
- **TLS 1.3**: Minimum TLS version for all communications

---

## 6. Tax Service Integration

### 6.1 Integration Overview

The Tax Service (e.g., Avalara, TaxJar) calculates taxes for orders.

```mermaid
sequenceDiagram
    participant Ecommerce
    participant Tax as Tax Service
    participant Cache as Redis

    Note over Ecommerce: Calculate tax for cart

    Ecommerce->>Cache: Check tax cache
    alt Cache Hit (same items/address)
        Cache-->>Ecommerce: Cached tax calculation
    else Cache Miss
        Ecommerce->>Tax: POST /tax/calculate
        Tax-->>Ecommerce: Tax breakdown
        Ecommerce->>Cache: Cache result (15 min TTL)
    end
```

### 6.2 API Contract

**Service**: Tax Calculation Service
**Protocol**: HTTPS with API Key
**Base URL**: `https://api.taxservice.com/v2`

#### Calculate Tax

**Request**:
```http
POST /v2/transactions/calculate
Content-Type: application/json
Authorization: Bearer {api_key}

{
  "transaction_type": "sale",
  "transaction_date": "2025-11-26",
  "currency": "USD",
  "customer": {
    "customer_id": "customer-uuid",
    "exemption_number": null,
    "is_tax_exempt": false
  },
  "addresses": {
    "ship_from": {
      "line1": "123 Warehouse St",
      "city": "Chicago",
      "region": "IL",
      "postal_code": "60601",
      "country": "US"
    },
    "ship_to": {
      "line1": "456 Customer Ave",
      "city": "New York",
      "region": "NY",
      "postal_code": "10001",
      "country": "US"
    }
  },
  "lines": [
    {
      "line_number": "1",
      "item_code": "SKU-12345",
      "description": "Widget",
      "quantity": 2,
      "amount": 99.98,
      "tax_code": "P0000000"
    }
  ]
}
```

**Response**:
```json
{
  "transaction_id": "txn-uuid",
  "total_amount": 99.98,
  "total_tax": 8.87,
  "total_taxable": 99.98,
  "lines": [
    {
      "line_number": "1",
      "tax_amount": 8.87,
      "tax_details": [
        {
          "jurisdiction": "NEW YORK",
          "jurisdiction_type": "State",
          "rate": 0.04,
          "tax": 4.00
        },
        {
          "jurisdiction": "NEW YORK CITY",
          "jurisdiction_type": "City",
          "rate": 0.04875,
          "tax": 4.87
        }
      ]
    }
  ]
}
```

### 6.3 Fallback Strategy

```yaml
tax-service:
  circuit_breaker:
    failure_threshold: 3
    timeout: 60s
  fallback:
    strategy: "use_fallback_rates"
    rates:
      default: 0.08
      by_state:
        CA: 0.0725
        NY: 0.08
        TX: 0.0625
    flag_orders: true
    log_level: "warn"
```

---

## 7. Shipping Service Integration

### 7.1 Integration Overview

The Shipping Service integrates with carriers to provide rates and create labels.

```mermaid
sequenceDiagram
    participant Ecommerce
    participant Shipping as Shipping Service
    participant Carrier as Carrier API

    Ecommerce->>Shipping: Get Rates
    Shipping->>Carrier: Rate Request
    Carrier-->>Shipping: Carrier Rates
    Shipping-->>Ecommerce: Aggregated Rates

    Note over Ecommerce: Customer selects rate

    Ecommerce->>Shipping: Create Shipment
    Shipping->>Carrier: Create Label
    Carrier-->>Shipping: Tracking #, Label
    Shipping-->>Ecommerce: Shipment Created
```

### 7.2 API Contract

**Service**: Shipping Service
**Protocol**: HTTPS with mTLS
**Base URL**: `https://shipping-service.internal:8443`

#### Get Shipping Rates

**Request**:
```http
POST /api/v1/rates
Content-Type: application/json

{
  "ship_from": {
    "address_line1": "123 Warehouse St",
    "city": "Chicago",
    "state": "IL",
    "postal_code": "60601",
    "country": "US"
  },
  "ship_to": {
    "address_line1": "456 Customer Ave",
    "city": "New York",
    "state": "NY",
    "postal_code": "10001",
    "country": "US",
    "residential": true
  },
  "packages": [
    {
      "weight": {
        "value": 2.5,
        "unit": "lb"
      },
      "dimensions": {
        "length": 10,
        "width": 8,
        "height": 4,
        "unit": "in"
      }
    }
  ],
  "ship_date": "2025-11-27",
  "carriers": ["fedex", "ups", "usps"]
}
```

**Response**:
```json
{
  "rates": [
    {
      "rate_id": "rate-uuid-1",
      "carrier": "FEDEX",
      "service": "FEDEX_GROUND",
      "service_name": "FedEx Ground",
      "amount": 12.99,
      "currency": "USD",
      "estimated_delivery": "2025-12-02",
      "transit_days": 5,
      "guaranteed": false
    },
    {
      "rate_id": "rate-uuid-2",
      "carrier": "UPS",
      "service": "UPS_GROUND",
      "service_name": "UPS Ground",
      "amount": 14.50,
      "currency": "USD",
      "estimated_delivery": "2025-12-02",
      "transit_days": 5,
      "guaranteed": true
    }
  ],
  "expires_at": "2025-11-26T12:00:00Z"
}
```

#### Create Shipment

**Request**:
```http
POST /api/v1/shipments
Content-Type: application/json

{
  "rate_id": "rate-uuid-1",
  "order_id": "order-uuid",
  "label_format": "PDF",
  "label_size": "4x6"
}
```

**Response**:
```json
{
  "shipment_id": "ship-uuid",
  "tracking_number": "1234567890",
  "carrier": "FEDEX",
  "label_url": "https://storage.example.com/labels/ship-uuid.pdf",
  "tracking_url": "https://fedex.com/track/1234567890",
  "status": "CREATED"
}
```

---

## 8. Fraud Detection Service Integration

### 8.1 Integration Overview

The Fraud Detection Service assesses risk for orders before payment processing.

```mermaid
sequenceDiagram
    participant Ecommerce
    participant Fraud as Fraud Service
    participant ML as ML Models

    Ecommerce->>Fraud: Assess Order Risk
    Fraud->>ML: Score Transaction
    ML-->>Fraud: Risk Score + Signals
    Fraud-->>Ecommerce: Risk Assessment

    alt Low Risk (score < 30)
        Ecommerce->>Ecommerce: Proceed with order
    else Medium Risk (30-70)
        Ecommerce->>Ecommerce: Request additional verification
    else High Risk (score > 70)
        Ecommerce->>Ecommerce: Flag for manual review
    end
```

### 8.2 API Contract

**Service**: Fraud Detection Service
**Protocol**: HTTPS with mTLS
**Base URL**: `https://fraud-service.internal:8443`

#### Assess Order Risk

**Request**:
```http
POST /api/v1/assessments
Content-Type: application/json

{
  "order_id": "order-uuid",
  "customer": {
    "customer_id": "customer-uuid",
    "account_age_days": 365,
    "previous_orders": 12,
    "previous_chargebacks": 0
  },
  "transaction": {
    "amount": 299.99,
    "currency": "USD",
    "payment_method": "credit_card",
    "card_last_four": "4242",
    "card_bin": "424242"
  },
  "device": {
    "ip_address": "203.0.113.50",
    "user_agent": "Mozilla/5.0...",
    "fingerprint": "device-hash"
  },
  "shipping": {
    "address_line1": "456 Customer Ave",
    "city": "New York",
    "state": "NY",
    "postal_code": "10001",
    "country": "US"
  },
  "billing": {
    "address_line1": "456 Customer Ave",
    "city": "New York",
    "state": "NY",
    "postal_code": "10001",
    "country": "US"
  }
}
```

**Response**:
```json
{
  "assessment_id": "assess-uuid",
  "risk_score": 25,
  "risk_level": "LOW",
  "decision": "ACCEPT",
  "signals": [
    {
      "signal": "KNOWN_CUSTOMER",
      "weight": -20,
      "description": "Customer has order history"
    },
    {
      "signal": "ADDRESS_MATCH",
      "weight": -10,
      "description": "Billing and shipping addresses match"
    }
  ],
  "recommendations": [],
  "assessed_at": "2025-11-26T10:30:00Z"
}
```

### 8.3 Risk Thresholds

| Score Range | Level | Action |
|-------------|-------|--------|
| 0-29 | LOW | Auto-approve |
| 30-49 | MEDIUM | Request verification |
| 50-69 | HIGH | Manual review queue |
| 70-100 | CRITICAL | Auto-reject |

---

## 9. Notification Service Integration (Async)

### 9.1 Integration Overview

The Notification Service handles all outbound communications via Kafka events.

```mermaid
sequenceDiagram
    participant Ecommerce
    participant Kafka
    participant Notification as Notification Service
    participant Email as Email Provider
    participant SMS as SMS Provider

    Ecommerce->>Kafka: OrderConfirmed Event
    Kafka->>Notification: Consume Event
    Notification->>Notification: Load Template
    Notification->>Email: Send Email
    Email-->>Notification: Delivery Status
    Notification->>Kafka: NotificationSent Event
```

### 9.2 Event Schemas

#### OrderConfirmed Event

**Topic**: `ecommerce.orders.events`

```json
{
  "event_id": "evt-uuid",
  "event_type": "OrderConfirmed",
  "event_version": "1.0",
  "timestamp": "2025-11-26T10:30:00Z",
  "correlation_id": "corr-uuid",
  "source": "ecommerce-service",
  "data": {
    "order_id": "order-uuid",
    "order_number": "ORD-2025-123456",
    "customer_id": "customer-uuid",
    "items": [
      {
        "product_name": "Widget",
        "quantity": 2,
        "price": 49.99
      }
    ],
    "subtotal": 99.98,
    "tax": 8.00,
    "shipping": 5.99,
    "total": 113.97,
    "shipping_address": {
      "city": "New York",
      "state": "NY",
      "country": "US"
    },
    "estimated_delivery": "2025-12-02"
  }
}
```

### 9.3 Notification Events Published

| Event | Topic | Triggers |
|-------|-------|----------|
| OrderConfirmed | ecommerce.orders.events | Order confirmation email |
| OrderShipped | ecommerce.orders.events | Shipment notification |
| OrderDelivered | ecommerce.orders.events | Delivery confirmation |
| OrderCancelled | ecommerce.orders.events | Cancellation notification |
| CartAbandoned | ecommerce.carts.events | Abandoned cart recovery |
| RefundProcessed | ecommerce.orders.events | Refund notification |
| SubscriptionRenewal | ecommerce.subscriptions.events | Renewal reminder |
| SubscriptionCancelled | ecommerce.subscriptions.events | Cancellation confirmation |

---

## 10. Search Service Integration (Async)

### 10.1 Integration Overview

The Search Service maintains an Elasticsearch index of products, synchronized via Kafka events.

```mermaid
sequenceDiagram
    participant Ecommerce
    participant Kafka
    participant Search as Search Service
    participant ES as Elasticsearch

    Ecommerce->>Kafka: ProductUpdated Event
    Kafka->>Search: Consume Event
    Search->>ES: Index Document
    ES-->>Search: Indexed

    Note over Ecommerce: Search query from client

    Client->>Search: Search Products
    Search->>ES: Query
    ES-->>Search: Results
    Search-->>Client: Formatted Results
```

### 10.2 Event Schemas

#### ProductUpdated Event

**Topic**: `ecommerce.products.events`

```json
{
  "event_id": "evt-uuid",
  "event_type": "ProductUpdated",
  "event_version": "1.0",
  "timestamp": "2025-11-26T10:30:00Z",
  "source": "ecommerce-service",
  "data": {
    "product_id": "prod-uuid",
    "sku": "SKU-12345",
    "name": "Premium Widget",
    "description": "High-quality widget for all your needs",
    "brand": "WidgetCo",
    "categories": ["electronics", "gadgets"],
    "attributes": {
      "color": "blue",
      "size": "medium"
    },
    "variants": [
      {
        "variant_id": "var-uuid",
        "sku": "SKU-12345-BLU-M",
        "price": 49.99,
        "in_stock": true
      }
    ],
    "status": "ACTIVE",
    "visibility": "PUBLIC"
  }
}
```

### 10.3 Product Events Published

| Event | Description |
|-------|-------------|
| ProductCreated | New product added |
| ProductUpdated | Product details changed |
| ProductDeleted | Product removed |
| ProductStatusChanged | Status changed (active/inactive) |
| InventoryUpdated | Stock levels changed |
| PriceUpdated | Price changed |

---

## 11. Analytics Service Integration (Async)

### 11.1 Integration Overview

The Analytics Service consumes all business events for BI and reporting.

### 11.2 Event Schemas

#### OrderPlaced Event

**Topic**: `ecommerce.analytics.events`

```json
{
  "event_id": "evt-uuid",
  "event_type": "OrderPlaced",
  "event_version": "1.0",
  "timestamp": "2025-11-26T10:30:00Z",
  "source": "ecommerce-service",
  "data": {
    "order_id": "order-uuid",
    "customer_id": "customer-uuid",
    "customer_type": "B2C",
    "segment": "premium",
    "channel": "web",
    "device_type": "desktop",
    "items_count": 3,
    "unique_products": 2,
    "subtotal": 149.97,
    "discount": 15.00,
    "tax": 10.80,
    "shipping": 0.00,
    "total": 145.77,
    "payment_method": "credit_card",
    "promotions_applied": ["SAVE10"],
    "is_first_order": false,
    "shipping_country": "US",
    "shipping_state": "NY"
  }
}
```

### 11.3 Analytics Events Published

| Event | Description | Metrics |
|-------|-------------|---------|
| OrderPlaced | New order | GMV, AOV, Units |
| OrderCancelled | Order cancelled | Cancellation rate |
| CartCreated | New cart | Cart creation rate |
| CartAbandoned | Cart abandoned | Abandonment rate |
| ProductViewed | Product page view | Page views |
| SearchPerformed | Search query | Search usage |
| CheckoutStarted | Checkout initiated | Conversion funnel |
| CheckoutCompleted | Checkout finished | Conversion rate |

---

## 12. File Storage Service Integration

### 12.1 Integration Overview

The File Storage Service handles product images and digital downloads.

### 12.2 API Contract

**Service**: File Storage Service
**Protocol**: HTTPS with mTLS
**Base URL**: `https://storage-service.internal:8443`

#### Get Signed URL for Upload

**Request**:
```http
POST /api/v1/uploads/signed-url
Content-Type: application/json

{
  "file_name": "product-image.jpg",
  "content_type": "image/jpeg",
  "folder": "products/images",
  "expires_in": 3600
}
```

**Response**:
```json
{
  "upload_url": "https://storage.example.com/upload?signature=...",
  "file_key": "products/images/uuid-product-image.jpg",
  "expires_at": "2025-11-26T11:30:00Z"
}
```

#### Get Signed URL for Download

**Request**:
```http
POST /api/v1/downloads/signed-url
Content-Type: application/json

{
  "file_key": "products/downloads/ebook.pdf",
  "expires_in": 86400,
  "download_count_limit": 5
}
```

**Response**:
```json
{
  "download_url": "https://cdn.example.com/download?signature=...",
  "expires_at": "2025-11-27T10:30:00Z"
}
```

---

## 13. Resilience Patterns

### 13.1 Circuit Breaker Configuration

```yaml
resilience:
  circuit_breakers:
    auth-service:
      failure_rate_threshold: 50
      slow_call_rate_threshold: 80
      slow_call_duration_threshold: 2s
      minimum_number_of_calls: 10
      wait_duration_in_open_state: 30s
      permitted_number_of_calls_in_half_open_state: 3

    payment-gateway:
      failure_rate_threshold: 30
      slow_call_rate_threshold: 70
      slow_call_duration_threshold: 5s
      minimum_number_of_calls: 5
      wait_duration_in_open_state: 60s
      permitted_number_of_calls_in_half_open_state: 3

    tax-service:
      failure_rate_threshold: 50
      slow_call_rate_threshold: 80
      slow_call_duration_threshold: 3s
      minimum_number_of_calls: 10
      wait_duration_in_open_state: 30s
      permitted_number_of_calls_in_half_open_state: 5
```

### 13.2 Retry Configuration

```yaml
resilience:
  retry:
    default:
      max_attempts: 3
      wait_duration: 500ms
      exponential_backoff_multiplier: 2
      max_wait_duration: 10s
      retry_on_exceptions:
        - ConnectionException
        - TimeoutException
        - RetryableException

    payment-gateway:
      max_attempts: 3
      wait_duration: 1s
      exponential_backoff_multiplier: 2
      retry_on_status_codes:
        - 502
        - 503
        - 504
```

### 13.3 Timeout Configuration

```yaml
resilience:
  timeouts:
    auth-service: 100ms
    users-service: 500ms
    payment-gateway: 30s
    tax-service: 5s
    shipping-service: 10s
    fraud-service: 5s
    storage-service: 10s
```

### 13.4 Bulkhead Configuration

```yaml
resilience:
  bulkheads:
    payment-gateway:
      max_concurrent_calls: 50
      max_wait_duration: 5s

    external-apis:
      max_concurrent_calls: 100
      max_wait_duration: 10s
```

---

## 14. Event Schema Registry

### 14.1 Schema Evolution Rules

1. **Backward Compatible**: New consumers can read old messages
2. **Forward Compatible**: Old consumers can read new messages
3. **Full Compatibility**: Both directions supported

### 14.2 Event Envelope Standard

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "required": ["event_id", "event_type", "event_version", "timestamp", "source", "data"],
  "properties": {
    "event_id": {
      "type": "string",
      "format": "uuid",
      "description": "Unique event identifier"
    },
    "event_type": {
      "type": "string",
      "description": "Event type name"
    },
    "event_version": {
      "type": "string",
      "pattern": "^\\d+\\.\\d+$",
      "description": "Schema version"
    },
    "timestamp": {
      "type": "string",
      "format": "date-time",
      "description": "Event timestamp"
    },
    "correlation_id": {
      "type": "string",
      "description": "Request correlation ID"
    },
    "causation_id": {
      "type": "string",
      "description": "ID of event that caused this event"
    },
    "source": {
      "type": "string",
      "description": "Service that produced the event"
    },
    "data": {
      "type": "object",
      "description": "Event payload"
    }
  }
}
```

---

## 15. Monitoring and Observability

### 15.1 Integration Health Metrics

| Metric | Description | Alert Threshold |
|--------|-------------|-----------------|
| `integration.request.duration` | Request latency | P99 > SLA |
| `integration.request.count` | Request count | N/A |
| `integration.request.error_rate` | Error percentage | > 1% |
| `circuit_breaker.state` | Circuit state | OPEN |
| `retry.count` | Retry attempts | > 2 avg |
| `kafka.consumer.lag` | Consumer lag | > 1000 |

### 15.2 Distributed Tracing

All service calls include tracing headers:

```http
X-Request-ID: {correlation-id}
X-B3-TraceId: {trace-id}
X-B3-SpanId: {span-id}
X-B3-ParentSpanId: {parent-span-id}
X-B3-Sampled: 1
```

---

## Related Documents

- [SA-System-Overview.md](./SA-System-Overview.md) - System context
- [SA-API-Design.md](./SA-API-Design.md) - API design patterns
- [SA-Security-Architecture.md](./SA-Security-Architecture.md) - Security details
- [Security Requirements](../Security%20Requirements.md) - Security specifications

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-26 | Architecture Team | Initial service integration documentation |
