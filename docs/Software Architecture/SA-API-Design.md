# SA-API-Design: API Architecture

## Document Information

| Field | Value |
|-------|-------|
| **Version** | 1.0 |
| **Date** | November 26, 2025 |
| **Classification** | TECHNICAL - CONFIDENTIAL |
| **Status** | Final |
| **Related Documents** | [SA-System-Overview.md](./SA-System-Overview.md), [SA-Service-Integration.md](./SA-Service-Integration.md) |

---

## 1. Overview

This document defines the API architecture for the Ecommerce Microservice, including REST API design patterns, versioning strategy, request/response formats, error handling standards, and rate limiting approach.

### 1.1 API Design Principles

1. **RESTful**: Follow REST architectural constraints
2. **Resource-Oriented**: Model APIs around resources, not actions
3. **Consistent**: Uniform patterns across all endpoints
4. **Self-Documenting**: Clear naming and structure
5. **Backward Compatible**: Changes don't break existing clients
6. **Secure by Default**: Authentication required unless explicitly public

---

## 2. API Overview

### 2.1 API Gateway Architecture

```mermaid
graph TB
    subgraph "Clients"
        WEB[Web App]
        MOBILE[Mobile App]
        B2B[B2B Integration]
    end

    subgraph "Edge Layer"
        CDN[CDN]
        WAF[WAF]
        GATEWAY[API Gateway]
    end

    subgraph "Ecommerce Service"
        API[API Server]
        subgraph "Endpoints"
            PRODUCTS[/products]
            CARTS[/carts]
            ORDERS[/orders]
            CHECKOUT[/checkout]
        end
    end

    WEB --> CDN
    MOBILE --> CDN
    B2B --> GATEWAY
    CDN --> WAF
    WAF --> GATEWAY
    GATEWAY --> API
    API --> PRODUCTS
    API --> CARTS
    API --> ORDERS
    API --> CHECKOUT
```

### 2.2 Base URL Structure

```
Production:  https://api.ecommerce.example.com/v1
Staging:     https://api.staging.ecommerce.example.com/v1
Development: https://api.dev.ecommerce.example.com/v1
```

---

## 3. Versioning Strategy

### 3.1 URL Path Versioning

All API versions are included in the URL path:

```
/v1/products
/v1/carts
/v1/orders
```

### 3.2 Version Lifecycle

| Version | Status | Sunset Date | Notes |
|---------|--------|-------------|-------|
| v1 | Current | N/A | Active development |
| v2 | Planned | N/A | Future major changes |

### 3.3 Breaking vs Non-Breaking Changes

**Non-Breaking (allowed without version bump)**:
- Adding new optional fields to responses
- Adding new optional query parameters
- Adding new endpoints
- Adding new optional request fields

**Breaking (requires new version)**:
- Removing or renaming fields
- Changing field types
- Changing required/optional status
- Changing endpoint paths
- Changing authentication requirements

### 3.4 Deprecation Policy

```http
HTTP/1.1 200 OK
Deprecation: true
Sunset: Sat, 01 Mar 2026 00:00:00 GMT
Link: </v2/products>; rel="successor-version"
```

---

## 4. Request Format

### 4.1 HTTP Methods

| Method | Usage | Idempotent | Safe |
|--------|-------|------------|------|
| GET | Retrieve resources | Yes | Yes |
| POST | Create resources | No | No |
| PUT | Full update | Yes | No |
| PATCH | Partial update | No | No |
| DELETE | Remove resources | Yes | No |

### 4.2 Request Headers

**Required Headers**:
```http
Content-Type: application/json
Accept: application/json
Authorization: Bearer {jwt_token}
X-Request-ID: {uuid}
```

**Optional Headers**:
```http
X-Idempotency-Key: {unique_key}     # For POST/PATCH
X-Customer-Context: {customer_id}    # B2B sub-account
Accept-Language: en-US               # Localization
X-Currency: USD                       # Currency preference
```

### 4.3 Request Body Format

```json
{
  "field_name": "value",
  "nested_object": {
    "nested_field": "value"
  },
  "array_field": [
    "item1",
    "item2"
  ]
}
```

**Naming Conventions**:
- Use `snake_case` for field names
- Use ISO 8601 for dates: `2025-11-26T10:30:00Z`
- Use ISO 4217 for currencies: `USD`, `EUR`
- Use ISO 3166-1 alpha-2 for countries: `US`, `GB`

---

## 5. Response Format

### 5.1 Success Response Structure

**Single Resource**:
```json
{
  "data": {
    "id": "uuid",
    "type": "product",
    "attributes": {
      "name": "Widget",
      "sku": "SKU-123",
      "status": "active"
    },
    "relationships": {
      "variants": {
        "data": [
          { "id": "var-1", "type": "variant" }
        ]
      }
    },
    "links": {
      "self": "/v1/products/uuid"
    }
  },
  "meta": {
    "request_id": "req-uuid"
  }
}
```

**Collection**:
```json
{
  "data": [
    { "id": "uuid-1", "type": "product", "attributes": { } },
    { "id": "uuid-2", "type": "product", "attributes": { } }
  ],
  "meta": {
    "request_id": "req-uuid",
    "pagination": {
      "page": 1,
      "per_page": 20,
      "total_pages": 5,
      "total_count": 100
    }
  },
  "links": {
    "self": "/v1/products?page=1",
    "first": "/v1/products?page=1",
    "prev": null,
    "next": "/v1/products?page=2",
    "last": "/v1/products?page=5"
  }
}
```

### 5.2 HTTP Status Codes

| Code | Meaning | Usage |
|------|---------|-------|
| 200 | OK | Successful GET, PUT, PATCH |
| 201 | Created | Successful POST |
| 204 | No Content | Successful DELETE |
| 400 | Bad Request | Validation error |
| 401 | Unauthorized | Missing/invalid authentication |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | State conflict (e.g., duplicate) |
| 422 | Unprocessable Entity | Business rule violation |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Unexpected error |
| 503 | Service Unavailable | Temporary unavailability |

---

## 6. Error Handling

### 6.1 Error Response Structure

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed",
    "details": [
      {
        "field": "quantity",
        "code": "INVALID_VALUE",
        "message": "Quantity must be between 1 and 9999"
      },
      {
        "field": "email",
        "code": "INVALID_FORMAT",
        "message": "Email format is invalid"
      }
    ],
    "request_id": "req-uuid",
    "documentation_url": "https://docs.example.com/errors/VALIDATION_ERROR"
  }
}
```

### 6.2 Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| VALIDATION_ERROR | 400 | Request validation failed |
| INVALID_JSON | 400 | Malformed JSON body |
| AUTHENTICATION_REQUIRED | 401 | No authentication provided |
| INVALID_TOKEN | 401 | Token is invalid or expired |
| INSUFFICIENT_PERMISSIONS | 403 | User lacks required permissions |
| RESOURCE_NOT_FOUND | 404 | Requested resource not found |
| RESOURCE_CONFLICT | 409 | Resource state conflict |
| CART_EMPTY | 422 | Cart has no items |
| INSUFFICIENT_INVENTORY | 422 | Not enough stock |
| PROMOTION_INVALID | 422 | Promotion code invalid |
| PAYMENT_FAILED | 422 | Payment processing failed |
| RATE_LIMIT_EXCEEDED | 429 | Too many requests |
| INTERNAL_ERROR | 500 | Unexpected server error |
| SERVICE_UNAVAILABLE | 503 | Temporary service issue |

### 6.3 Error Response Examples

**Validation Error (400)**:
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed",
    "details": [
      {
        "field": "items[0].quantity",
        "code": "MIN_VALUE",
        "message": "Quantity must be at least 1",
        "constraint": { "min": 1 }
      }
    ],
    "request_id": "req-abc123"
  }
}
```

**Business Rule Violation (422)**:
```json
{
  "error": {
    "code": "INSUFFICIENT_INVENTORY",
    "message": "Requested quantity exceeds available stock",
    "details": [
      {
        "variant_id": "var-123",
        "requested": 10,
        "available": 3
      }
    ],
    "request_id": "req-abc123"
  }
}
```

---

## 7. Pagination

### 7.1 Offset-Based Pagination

**Request**:
```http
GET /v1/products?page=2&per_page=20
```

**Response**:
```json
{
  "data": [...],
  "meta": {
    "pagination": {
      "page": 2,
      "per_page": 20,
      "total_pages": 10,
      "total_count": 195
    }
  },
  "links": {
    "self": "/v1/products?page=2&per_page=20",
    "first": "/v1/products?page=1&per_page=20",
    "prev": "/v1/products?page=1&per_page=20",
    "next": "/v1/products?page=3&per_page=20",
    "last": "/v1/products?page=10&per_page=20"
  }
}
```

### 7.2 Cursor-Based Pagination

**Request**:
```http
GET /v1/orders?cursor=eyJpZCI6MTIzfQ&limit=20
```

**Response**:
```json
{
  "data": [...],
  "meta": {
    "pagination": {
      "limit": 20,
      "has_more": true
    }
  },
  "links": {
    "self": "/v1/orders?cursor=eyJpZCI6MTIzfQ&limit=20",
    "next": "/v1/orders?cursor=eyJpZCI6MTQzfQ&limit=20"
  }
}
```

### 7.3 Pagination Limits

| Resource | Default | Maximum |
|----------|---------|---------|
| Products | 20 | 100 |
| Orders | 20 | 50 |
| Cart Items | 100 | 100 |
| Categories | 50 | 200 |

---

## 8. Filtering and Sorting

### 8.1 Filtering Syntax

**Simple Filters**:
```http
GET /v1/products?status=active
GET /v1/products?category_id=cat-123
GET /v1/products?brand=acme
```

**Multiple Values**:
```http
GET /v1/products?status=active,inactive
GET /v1/products?category_id=cat-1,cat-2,cat-3
```

**Range Filters**:
```http
GET /v1/products?price_min=10&price_max=100
GET /v1/orders?created_after=2025-01-01&created_before=2025-12-31
```

**Search**:
```http
GET /v1/products?search=widget
GET /v1/products?q=blue+widget
```

### 8.2 Sorting Syntax

**Single Field**:
```http
GET /v1/products?sort=name
GET /v1/products?sort=-created_at  # Descending
```

**Multiple Fields**:
```http
GET /v1/products?sort=-created_at,name
```

### 8.3 Field Selection

```http
GET /v1/products?fields=id,name,price,status
GET /v1/products?fields[product]=id,name&fields[variant]=id,sku,price
```

---

## 9. API Endpoints Specification

### 9.1 Product Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | /v1/products | List products | Optional |
| GET | /v1/products/{id} | Get product | Optional |
| POST | /v1/products | Create product | Admin |
| PUT | /v1/products/{id} | Update product | Admin |
| DELETE | /v1/products/{id} | Delete product | Admin |
| GET | /v1/products/{id}/variants | List variants | Optional |
| POST | /v1/products/{id}/variants | Create variant | Admin |

#### GET /v1/products

**Query Parameters**:
| Parameter | Type | Description |
|-----------|------|-------------|
| page | integer | Page number (default: 1) |
| per_page | integer | Items per page (default: 20, max: 100) |
| status | string | Filter by status: active, inactive |
| category_id | uuid | Filter by category |
| brand | string | Filter by brand |
| price_min | decimal | Minimum price |
| price_max | decimal | Maximum price |
| search | string | Full-text search |
| sort | string | Sort field (name, price, -created_at) |

**Response**:
```json
{
  "data": [
    {
      "id": "prod-uuid",
      "type": "product",
      "attributes": {
        "sku": "SKU-12345",
        "name": "Premium Widget",
        "slug": "premium-widget",
        "description": "High-quality widget",
        "product_type": "PHYSICAL",
        "status": "ACTIVE",
        "brand": "WidgetCo",
        "created_at": "2025-01-15T10:00:00Z"
      },
      "relationships": {
        "variants": {
          "data": [
            { "id": "var-uuid", "type": "variant" }
          ]
        },
        "categories": {
          "data": [
            { "id": "cat-uuid", "type": "category" }
          ]
        }
      }
    }
  ],
  "meta": {
    "pagination": {
      "page": 1,
      "per_page": 20,
      "total_count": 150
    }
  }
}
```

### 9.2 Cart Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /v1/carts | Create cart | Optional |
| GET | /v1/carts/{id} | Get cart | Required |
| POST | /v1/carts/{id}/items | Add item | Required |
| PUT | /v1/carts/{id}/items/{item_id} | Update item | Required |
| DELETE | /v1/carts/{id}/items/{item_id} | Remove item | Required |
| POST | /v1/carts/{id}/promotions | Apply promotion | Required |
| DELETE | /v1/carts/{id}/promotions/{promo_id} | Remove promotion | Required |

#### POST /v1/carts/{id}/items

**Request**:
```json
{
  "variant_id": "var-uuid",
  "quantity": 2,
  "metadata": {
    "gift_wrap": true,
    "gift_message": "Happy Birthday!"
  }
}
```

**Response** (201 Created):
```json
{
  "data": {
    "id": "cart-uuid",
    "type": "cart",
    "attributes": {
      "status": "ACTIVE",
      "currency": "USD",
      "item_count": 3,
      "subtotal": "149.97",
      "tax_amount": "12.00",
      "shipping_amount": "0.00",
      "discount_amount": "15.00",
      "total": "146.97",
      "items": [
        {
          "id": "item-uuid",
          "variant_id": "var-uuid",
          "product_name": "Premium Widget",
          "variant_name": "Blue / Large",
          "quantity": 2,
          "unit_price": "49.99",
          "total_amount": "99.98"
        }
      ],
      "promotions": [
        {
          "id": "promo-uuid",
          "code": "SAVE10",
          "discount_amount": "15.00"
        }
      ]
    }
  }
}
```

### 9.3 Checkout Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /v1/checkout/start | Initialize checkout | Required |
| PUT | /v1/checkout/{id}/shipping | Set shipping address | Required |
| PUT | /v1/checkout/{id}/billing | Set billing address | Required |
| PUT | /v1/checkout/{id}/shipping-method | Select shipping | Required |
| PUT | /v1/checkout/{id}/payment-method | Set payment method | Required |
| POST | /v1/checkout/{id}/complete | Complete checkout | Required |
| GET | /v1/checkout/{id}/summary | Get checkout summary | Required |

#### POST /v1/checkout/start

**Request**:
```json
{
  "cart_id": "cart-uuid"
}
```

**Response** (201 Created):
```json
{
  "data": {
    "id": "checkout-uuid",
    "type": "checkout",
    "attributes": {
      "status": "IN_PROGRESS",
      "cart_id": "cart-uuid",
      "steps": {
        "shipping_address": "PENDING",
        "billing_address": "PENDING",
        "shipping_method": "PENDING",
        "payment_method": "PENDING"
      },
      "expires_at": "2025-11-26T11:00:00Z"
    }
  }
}
```

#### POST /v1/checkout/{id}/complete

**Request**:
```json
{
  "payment_intent_id": "pi_123456",
  "accept_terms": true,
  "notes": "Leave at door"
}
```

**Response** (201 Created):
```json
{
  "data": {
    "id": "order-uuid",
    "type": "order",
    "attributes": {
      "order_number": "ORD-2025-123456",
      "status": "PENDING",
      "total": "146.97",
      "confirmation_email_sent": true
    },
    "links": {
      "self": "/v1/orders/order-uuid"
    }
  }
}
```

### 9.4 Order Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | /v1/orders | List orders | Required |
| GET | /v1/orders/{id} | Get order | Required |
| POST | /v1/orders/{id}/cancel | Cancel order | Required |
| POST | /v1/orders/{id}/returns | Request return | Required |
| GET | /v1/orders/{id}/shipments | Get shipments | Required |
| GET | /v1/orders/{id}/payments | Get payments | Required |

#### GET /v1/orders

**Query Parameters**:
| Parameter | Type | Description |
|-----------|------|-------------|
| status | string | Filter by status |
| created_after | datetime | Orders after date |
| created_before | datetime | Orders before date |
| sort | string | Sort field (-created_at) |

**Response**:
```json
{
  "data": [
    {
      "id": "order-uuid",
      "type": "order",
      "attributes": {
        "order_number": "ORD-2025-123456",
        "status": "CONFIRMED",
        "financial_status": "PAID",
        "fulfillment_status": "UNFULFILLED",
        "currency": "USD",
        "subtotal": "99.98",
        "tax_amount": "8.00",
        "shipping_amount": "5.99",
        "discount_amount": "10.00",
        "total": "103.97",
        "item_count": 2,
        "placed_at": "2025-11-25T14:30:00Z"
      },
      "relationships": {
        "items": {
          "data": [
            { "id": "item-uuid", "type": "order_item" }
          ]
        },
        "shipments": {
          "data": []
        }
      }
    }
  ]
}
```

### 9.5 Subscription Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | /v1/subscriptions | List subscriptions | Required |
| GET | /v1/subscriptions/{id} | Get subscription | Required |
| POST | /v1/subscriptions | Create subscription | Required |
| PUT | /v1/subscriptions/{id} | Update subscription | Required |
| POST | /v1/subscriptions/{id}/pause | Pause subscription | Required |
| POST | /v1/subscriptions/{id}/resume | Resume subscription | Required |
| POST | /v1/subscriptions/{id}/cancel | Cancel subscription | Required |

---

## 10. Rate Limiting

### 10.1 Rate Limit Tiers

| Tier | Limit | Window | Description |
|------|-------|--------|-------------|
| Unauthenticated | 10 | 1 minute | Public endpoints |
| B2C Customer | 100 | 1 minute | Authenticated consumer |
| B2B Customer | 500 | 1 minute | Business customer |
| Service Account | 1000 | 1 minute | Internal services |
| Admin | 200 | 1 minute | Admin operations |

### 10.2 Rate Limit Headers

```http
HTTP/1.1 200 OK
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1700900000
X-RateLimit-Window: 60
```

### 10.3 Rate Limit Exceeded Response

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 30

{
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "You have exceeded your rate limit",
    "details": {
      "limit": 100,
      "window": 60,
      "retry_after": 30
    },
    "request_id": "req-uuid"
  }
}
```

### 10.4 Endpoint-Specific Limits

| Endpoint | Additional Limit | Rationale |
|----------|-----------------|-----------|
| POST /v1/checkout/complete | 5/min | Prevent abuse |
| POST /v1/carts/{id}/promotions | 10/min | Prevent brute force |
| POST /v1/orders | 20/min | Order rate control |

---

## 11. Idempotency

### 11.1 Idempotency Keys

For non-idempotent operations (POST, PATCH), clients should include:

```http
POST /v1/orders
X-Idempotency-Key: unique-client-generated-key

{
  "cart_id": "cart-uuid"
}
```

### 11.2 Idempotency Behavior

| Scenario | Response |
|----------|----------|
| First request | Process normally, store key |
| Duplicate key (within 24h) | Return cached response |
| Duplicate key (after 24h) | Process as new request |

### 11.3 Idempotency Response Headers

```http
HTTP/1.1 201 Created
X-Idempotent-Replay: false

# Or for replayed request:
HTTP/1.1 201 Created
X-Idempotent-Replay: true
```

---

## 12. Webhooks

### 12.1 Webhook Configuration

Clients can register webhooks for real-time notifications:

```http
POST /v1/webhooks
{
  "url": "https://client.example.com/webhooks",
  "events": [
    "order.created",
    "order.shipped",
    "payment.completed"
  ],
  "secret": "whsec_..."
}
```

### 12.2 Webhook Payload

```json
{
  "id": "evt-uuid",
  "type": "order.created",
  "created_at": "2025-11-26T10:30:00Z",
  "data": {
    "id": "order-uuid",
    "order_number": "ORD-2025-123456",
    "status": "PENDING",
    "total": "146.97"
  }
}
```

### 12.3 Webhook Signature

```http
POST /webhooks HTTP/1.1
X-Webhook-Signature: sha256=abc123...
X-Webhook-Timestamp: 1700900000
```

Signature verification:
```
signature = HMAC-SHA256(webhook_secret, timestamp + "." + payload)
```

---

## 13. API Security

### 13.1 Authentication Flow

```mermaid
sequenceDiagram
    participant Client
    participant Gateway
    participant Ecommerce
    participant Auth

    Client->>Gateway: Request + JWT
    Gateway->>Gateway: Validate JWT format
    Gateway->>Ecommerce: Forward request
    Ecommerce->>Auth: Validate token (cached)
    Auth-->>Ecommerce: Token valid + claims
    Ecommerce->>Ecommerce: Check permissions
    Ecommerce-->>Client: Response
```

### 13.2 Required Scopes

| Endpoint | Required Scope |
|----------|---------------|
| GET /v1/products | public or read:products |
| POST /v1/carts | write:cart |
| GET /v1/orders | read:orders |
| POST /v1/orders/{id}/cancel | write:orders |
| POST /v1/products | admin:products |

### 13.3 Security Headers

**Response Headers**:
```http
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Content-Security-Policy: default-src 'none'
Cache-Control: no-store
```

---

## 14. API Documentation

### 14.1 OpenAPI Specification

All endpoints are documented using OpenAPI 3.0:

```yaml
openapi: 3.0.3
info:
  title: Ecommerce API
  version: 1.0.0
  description: Ecommerce Microservice API
servers:
  - url: https://api.ecommerce.example.com/v1
    description: Production
  - url: https://api.staging.ecommerce.example.com/v1
    description: Staging
paths:
  /products:
    get:
      summary: List products
      operationId: listProducts
      tags: [Products]
      parameters:
        - name: page
          in: query
          schema:
            type: integer
            default: 1
      responses:
        '200':
          description: Products list
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ProductsResponse'
```

### 14.2 API Changelog

**Version 1.0.0** (2025-11-26):
- Initial release
- Product catalog endpoints
- Cart and checkout endpoints
- Order management endpoints
- Subscription endpoints

---

## 15. HATEOAS Implementation

### 15.1 Link Relations

```json
{
  "data": {
    "id": "order-uuid",
    "type": "order",
    "attributes": { },
    "links": {
      "self": "/v1/orders/order-uuid",
      "cancel": "/v1/orders/order-uuid/cancel",
      "items": "/v1/orders/order-uuid/items",
      "shipments": "/v1/orders/order-uuid/shipments",
      "payments": "/v1/orders/order-uuid/payments",
      "return": "/v1/orders/order-uuid/returns"
    }
  }
}
```

### 15.2 Action Links

```json
{
  "data": {
    "id": "cart-uuid",
    "type": "cart",
    "attributes": { },
    "actions": {
      "add_item": {
        "href": "/v1/carts/cart-uuid/items",
        "method": "POST",
        "fields": [
          { "name": "variant_id", "type": "string", "required": true },
          { "name": "quantity", "type": "integer", "required": true }
        ]
      },
      "checkout": {
        "href": "/v1/checkout/start",
        "method": "POST",
        "fields": [
          { "name": "cart_id", "type": "string", "required": true }
        ]
      }
    }
  }
}
```

---

## Related Documents

- [SA-System-Overview.md](./SA-System-Overview.md) - System context
- [SA-Service-Integration.md](./SA-Service-Integration.md) - External integrations
- [SA-Security-Architecture.md](./SA-Security-Architecture.md) - Security details
- [Security Requirements](../Security%20Requirements.md) - Security specifications

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-26 | Architecture Team | Initial API design documentation |
