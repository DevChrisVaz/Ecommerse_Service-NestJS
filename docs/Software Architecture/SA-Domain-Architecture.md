# SA-Domain-Architecture: Internal Domain Architecture

## Document Information

| Field | Value |
|-------|-------|
| **Version** | 1.0 |
| **Date** | November 26, 2025 |
| **Classification** | TECHNICAL - CONFIDENTIAL |
| **Status** | Final |
| **Related Documents** | [SA-System-Overview.md](./SA-System-Overview.md), [Business Logic Summary](../Business%20Logic/BUSINESS-LOGIC-SUMMARY.md) |

---

## 1. Overview

This document defines the internal domain architecture of the Ecommerce Microservice using Domain-Driven Design (DDD) principles. It specifies bounded contexts, aggregates, entities, value objects, domain events, and module structure.

### 1.1 Domain-Driven Design Principles Applied

1. **Ubiquitous Language**: Consistent terminology across code, documentation, and communication
2. **Bounded Contexts**: Clear boundaries between domain areas
3. **Aggregates**: Consistency boundaries for transactional integrity
4. **Domain Events**: Communication between aggregates and services
5. **Anti-Corruption Layer**: Protection from external service models

---

## 2. Bounded Contexts

### 2.1 Context Map

```mermaid
graph TB
    subgraph "Ecommerce Bounded Context"
        subgraph "Core Subdomains"
            PRODUCT[Product Context]
            ORDER[Order Context]
            CART[Cart Context]
        end

        subgraph "Supporting Subdomains"
            INVENTORY[Inventory Context]
            PRICING[Pricing Context]
            PROMOTION[Promotion Context]
            PAYMENT[Payment Context]
        end

        subgraph "Generic Subdomains"
            SUBSCRIPTION[Subscription Context]
            CUSTOMER_REF[Customer Reference Context]
        end
    end

    subgraph "External Contexts"
        AUTH[Auth Context]
        USERS[Users Context]
        NOTIFY[Notification Context]
        SEARCH[Search Context]
    end

    CART -->|uses| PRODUCT
    CART -->|uses| PRICING
    CART -->|uses| INVENTORY
    CART -->|uses| PROMOTION

    ORDER -->|transforms from| CART
    ORDER -->|uses| PAYMENT
    ORDER -->|uses| INVENTORY
    ORDER -->|references| CUSTOMER_REF

    SUBSCRIPTION -->|creates| ORDER
    SUBSCRIPTION -->|uses| PAYMENT

    PRODUCT -->|syncs to| SEARCH
    ORDER -->|triggers| NOTIFY
    CUSTOMER_REF -->|reads from| USERS
```

### 2.2 Context Definitions

| Context | Type | Description | Owner |
|---------|------|-------------|-------|
| **Product** | Core | Product catalog, variants, categories | Catalog Team |
| **Order** | Core | Order lifecycle, fulfillment, returns | Orders Team |
| **Cart** | Core | Shopping cart, checkout | Commerce Team |
| **Inventory** | Supporting | Stock tracking, reservations | Operations Team |
| **Pricing** | Supporting | Price calculation, tiers | Pricing Team |
| **Promotion** | Supporting | Discounts, coupons, campaigns | Marketing Team |
| **Payment** | Supporting | Payment processing, refunds | Payments Team |
| **Subscription** | Generic | Recurring orders, billing | Subscriptions Team |
| **Customer Reference** | Generic | Customer ID references | Commerce Team |

---

## 3. Product Context

### 3.1 Aggregate: Product

```mermaid
classDiagram
    class Product {
        <<Aggregate Root>>
        +ProductId id
        +SKU sku
        +ProductType type
        +String name
        +String description
        +ProductStatus status
        +Visibility visibility
        +List~Variant~ variants
        +List~CategoryId~ categories
        +Metadata metadata
        +addVariant(Variant)
        +removeVariant(VariantId)
        +updateStatus(ProductStatus)
        +publish()
        +archive()
    }

    class Variant {
        <<Entity>>
        +VariantId id
        +SKU sku
        +String name
        +Attributes attributes
        +Weight weight
        +Dimensions dimensions
        +List~ImageUrl~ images
        +VariantStatus status
    }

    class SKU {
        <<Value Object>>
        +String value
        +validate()
    }

    class Attributes {
        <<Value Object>>
        +Map~String,String~ values
    }

    class Weight {
        <<Value Object>>
        +Decimal value
        +WeightUnit unit
        +toKilograms()
        +toPounds()
    }

    class Dimensions {
        <<Value Object>>
        +Decimal length
        +Decimal width
        +Decimal height
        +DimensionUnit unit
    }

    Product "1" *-- "1..*" Variant
    Variant --> SKU
    Variant --> Attributes
    Variant --> Weight
    Variant --> Dimensions
```

### 3.2 Aggregate: Category

```mermaid
classDiagram
    class Category {
        <<Aggregate Root>>
        +CategoryId id
        +String name
        +String slug
        +CategoryId parentId
        +CategoryPath path
        +Boolean isActive
        +Int sortOrder
        +rename(String name)
        +moveTo(CategoryId parent)
        +activate()
        +deactivate()
    }

    class CategoryPath {
        <<Value Object>>
        +String value
        +List~CategoryId~ ancestors
    }

    Category --> CategoryPath
```

### 3.3 Domain Events

| Event | Trigger | Data |
|-------|---------|------|
| ProductCreated | New product | ProductId, SKU, Name, Type |
| ProductUpdated | Product modified | ProductId, ChangedFields |
| ProductPublished | Status -> ACTIVE | ProductId |
| ProductArchived | Status -> ARCHIVED | ProductId |
| VariantAdded | New variant | ProductId, VariantId, SKU |
| VariantRemoved | Variant deleted | ProductId, VariantId |
| CategoryCreated | New category | CategoryId, Name, ParentId |
| ProductCategorized | Category assigned | ProductId, CategoryId |

---

## 4. Cart Context

### 4.1 Aggregate: Cart

```mermaid
classDiagram
    class Cart {
        <<Aggregate Root>>
        +CartId id
        +CartToken token
        +CustomerId customerId
        +SessionId sessionId
        +CartStatus status
        +Currency currency
        +List~CartItem~ items
        +List~AppliedPromotion~ promotions
        +Money subtotal
        +Money taxAmount
        +Money shippingAmount
        +Money discountAmount
        +Money total
        +DateTime expiresAt
        +addItem(VariantId, Quantity, Price)
        +updateItemQuantity(CartItemId, Quantity)
        +removeItem(CartItemId)
        +applyPromotion(PromotionCode)
        +removePromotion(PromotionId)
        +setShippingAddress(Address)
        +calculateTotals()
        +checkout()
        +abandon()
    }

    class CartItem {
        <<Entity>>
        +CartItemId id
        +VariantId variantId
        +String productName
        +String variantName
        +Quantity quantity
        +Money unitPrice
        +Money discountAmount
        +Money taxAmount
        +Money totalAmount
        +updateQuantity(Quantity)
    }

    class AppliedPromotion {
        <<Value Object>>
        +PromotionId id
        +PromotionCode code
        +DiscountType type
        +Money discountAmount
    }

    class Quantity {
        <<Value Object>>
        +Int value
        +validate()
    }

    Cart "1" *-- "0..*" CartItem
    Cart "1" *-- "0..*" AppliedPromotion
    CartItem --> Quantity
```

### 4.2 Cart Business Rules

| Rule ID | Rule | Implementation |
|---------|------|----------------|
| CART-001 | Max 100 unique items per cart | Validate on addItem() |
| CART-002 | Max 9999 quantity per item | Quantity value object validation |
| CART-003 | Cart expires after 30 days (registered) | Scheduler + expiresAt |
| CART-004 | Cart expires after 2 hours (guest) | Scheduler + expiresAt |
| CART-005 | Inventory reserved for 15 minutes | Integration with Inventory context |
| CART-006 | Prices recalculated on every access | calculateTotals() before read |

### 4.3 Domain Events

| Event | Trigger | Data |
|-------|---------|------|
| CartCreated | New cart | CartId, CustomerId, SessionId |
| ItemAddedToCart | Item added | CartId, VariantId, Quantity |
| ItemRemovedFromCart | Item removed | CartId, VariantId |
| ItemQuantityChanged | Quantity updated | CartId, VariantId, OldQty, NewQty |
| PromotionApplied | Promo code used | CartId, PromotionId, DiscountAmount |
| PromotionRemoved | Promo removed | CartId, PromotionId |
| CartAbandoned | Cart abandoned | CartId, ItemCount, TotalValue |
| CheckoutStarted | Checkout begun | CartId, CustomerId |

---

## 5. Order Context

### 5.1 Aggregate: Order

```mermaid
classDiagram
    class Order {
        <<Aggregate Root>>
        +OrderId id
        +OrderNumber number
        +CustomerId customerId
        +OrderType type
        +OrderStatus status
        +FinancialStatus financialStatus
        +FulfillmentStatus fulfillmentStatus
        +Currency currency
        +List~OrderItem~ items
        +Address billingAddress
        +Address shippingAddress
        +Money subtotal
        +Money taxAmount
        +Money shippingAmount
        +Money discountAmount
        +Money total
        +List~StatusTransition~ statusHistory
        +confirm()
        +cancel(Reason)
        +beginFulfillment()
        +ship(TrackingInfo)
        +deliver()
        +requestReturn(ReturnRequest)
    }

    class OrderItem {
        <<Entity>>
        +OrderItemId id
        +VariantId variantId
        +String productName
        +String variantName
        +SKU sku
        +Quantity quantity
        +Money unitPrice
        +Money discountAmount
        +Money taxAmount
        +Money totalAmount
        +FulfillmentStatus fulfillmentStatus
        +Int fulfilledQuantity
        +Int returnedQuantity
    }

    class Address {
        <<Value Object>>
        +String line1
        +String line2
        +String city
        +String state
        +String postalCode
        +Country country
        +validate()
    }

    class StatusTransition {
        <<Value Object>>
        +OrderStatus fromStatus
        +OrderStatus toStatus
        +DateTime timestamp
        +String reason
        +UserId changedBy
    }

    Order "1" *-- "1..*" OrderItem
    Order "1" *-- "0..*" StatusTransition
    Order --> Address
```

### 5.2 Order State Machine

```mermaid
stateDiagram-v2
    [*] --> DRAFT: Create from Cart
    DRAFT --> PENDING: Submit
    PENDING --> CONFIRMED: Payment Success
    PENDING --> CANCELLED: Payment Failed / Customer Cancel
    CONFIRMED --> PROCESSING: Begin Fulfillment
    CONFIRMED --> CANCELLED: Admin Cancel
    PROCESSING --> SHIPPED: Ship
    PROCESSING --> PARTIALLY_SHIPPED: Partial Ship
    PARTIALLY_SHIPPED --> SHIPPED: Remaining Shipped
    SHIPPED --> DELIVERED: Delivery Confirmed
    DELIVERED --> [*]
    CANCELLED --> [*]

    DELIVERED --> RETURN_REQUESTED: Return Request
    RETURN_REQUESTED --> RETURNED: Return Received
    RETURNED --> REFUNDED: Refund Processed
    REFUNDED --> [*]
```

### 5.3 Domain Events

| Event | Trigger | Data |
|-------|---------|------|
| OrderCreated | Order submitted | OrderId, CustomerId, Items, Total |
| OrderConfirmed | Payment successful | OrderId, PaymentId |
| OrderCancelled | Order cancelled | OrderId, Reason, RefundAmount |
| OrderProcessing | Fulfillment started | OrderId |
| OrderShipped | Shipment created | OrderId, TrackingNumber, Carrier |
| OrderDelivered | Delivery confirmed | OrderId, DeliveredAt |
| ReturnRequested | Return initiated | OrderId, Items, Reason |
| ReturnReceived | Return processed | OrderId, Items |
| OrderRefunded | Refund completed | OrderId, RefundAmount |

---

## 6. Inventory Context

### 6.1 Aggregate: InventoryItem

```mermaid
classDiagram
    class InventoryItem {
        <<Aggregate Root>>
        +InventoryId id
        +VariantId variantId
        +LocationId locationId
        +Quantity quantityOnHand
        +Quantity quantityReserved
        +Quantity quantityAvailable
        +ReorderPoint reorderPoint
        +Boolean backorderEnabled
        +Boolean preorderEnabled
        +DateTime expectedDelivery
        +reserve(Quantity, ReservationRef)
        +release(ReservationId)
        +decrement(Quantity)
        +increment(Quantity)
        +adjustStock(Quantity, Reason)
    }

    class Reservation {
        <<Entity>>
        +ReservationId id
        +InventoryId inventoryId
        +ReservationType type
        +ReferenceId referenceId
        +Quantity quantity
        +DateTime expiresAt
        +DateTime releasedAt
    }

    class StockMovement {
        <<Value Object>>
        +MovementType type
        +Quantity quantity
        +String reason
        +UserId performedBy
        +DateTime timestamp
    }

    InventoryItem "1" *-- "0..*" Reservation
```

### 6.2 Inventory Business Rules

| Rule ID | Rule | Implementation |
|---------|------|----------------|
| INV-001 | Cannot reserve more than available | Check quantityAvailable >= requested |
| INV-002 | Cart reservations expire in 15 min | Scheduler releases expired |
| INV-003 | Order reservations never expire | reservationType = ORDER |
| INV-004 | Atomic stock operations | Database-level locking |
| INV-005 | Backorder allowed if enabled | Check backorderEnabled flag |

### 6.3 Domain Events

| Event | Trigger | Data |
|-------|---------|------|
| InventoryReserved | Stock reserved | VariantId, Quantity, ReservationId |
| InventoryReleased | Reservation released | VariantId, Quantity, ReservationId |
| StockDecremented | Order fulfilled | VariantId, Quantity, OrderId |
| StockIncremented | Return received | VariantId, Quantity, ReturnId |
| StockAdjusted | Manual adjustment | VariantId, OldQty, NewQty, Reason |
| LowStockAlert | Below reorder point | VariantId, QuantityAvailable |
| OutOfStock | Zero availability | VariantId |

---

## 7. Pricing Context

### 7.1 Aggregate: PriceList

```mermaid
classDiagram
    class PriceList {
        <<Aggregate Root>>
        +PriceListId id
        +String name
        +PriceListType type
        +Currency currency
        +CustomerSegmentId segmentId
        +CustomerId customerId
        +DateRange validity
        +Int priority
        +List~PriceEntry~ entries
        +addPrice(VariantId, Money)
        +updatePrice(VariantId, Money)
        +removePrice(VariantId)
    }

    class PriceEntry {
        <<Entity>>
        +PriceEntryId id
        +VariantId variantId
        +Money amount
        +Money compareAtAmount
        +QuantityRange quantityRange
        +DateRange validity
    }

    class QuantityRange {
        <<Value Object>>
        +Int minQuantity
        +Int maxQuantity
    }

    class DateRange {
        <<Value Object>>
        +DateTime validFrom
        +DateTime validTo
        +isActive()
    }

    PriceList "1" *-- "0..*" PriceEntry
    PriceEntry --> QuantityRange
    PriceEntry --> DateRange
```

### 7.2 Price Resolution Service

```mermaid
flowchart TB
    START[Resolve Price] --> CHECK_CONTRACT{Contract Price?}
    CHECK_CONTRACT -->|Yes| RETURN_CONTRACT[Return Contract Price]
    CHECK_CONTRACT -->|No| CHECK_TIER{Volume Tier?}
    CHECK_TIER -->|Yes| RETURN_TIER[Return Tier Price]
    CHECK_TIER -->|No| CHECK_SEGMENT{Segment Price?}
    CHECK_SEGMENT -->|Yes| RETURN_SEGMENT[Return Segment Price]
    CHECK_SEGMENT -->|No| CHECK_SALE{Sale Price Active?}
    CHECK_SALE -->|Yes| RETURN_SALE[Return Sale Price]
    CHECK_SALE -->|No| RETURN_REGULAR[Return Regular Price]
```

### 7.3 Domain Events

| Event | Trigger | Data |
|-------|---------|------|
| PriceCreated | New price entry | VariantId, Amount, PriceType |
| PriceUpdated | Price changed | VariantId, OldAmount, NewAmount |
| PriceDeleted | Price removed | VariantId, PriceType |
| SaleStarted | Sale price active | VariantId, SaleAmount |
| SaleEnded | Sale period ended | VariantId |

---

## 8. Promotion Context

### 8.1 Aggregate: Promotion

```mermaid
classDiagram
    class Promotion {
        <<Aggregate Root>>
        +PromotionId id
        +PromotionCode code
        +String name
        +PromotionType type
        +DiscountValue discountValue
        +DateRange validity
        +UsageLimit globalLimit
        +UsageLimit perCustomerLimit
        +Int usageCount
        +Boolean stackable
        +Int priority
        +List~PromotionRule~ rules
        +PromotionStatus status
        +isValidFor(Cart)
        +calculateDiscount(Cart)
        +recordUsage(OrderId, CustomerId)
    }

    class PromotionRule {
        <<Value Object>>
        +RuleType type
        +RuleCondition condition
        +RuleValue value
    }

    class DiscountValue {
        <<Value Object>>
        +DiscountType type
        +Decimal value
        +Money maxDiscount
        +apply(Money)
    }

    class UsageLimit {
        <<Value Object>>
        +Int limit
        +Int used
        +hasRemaining()
    }

    Promotion "1" *-- "1..*" PromotionRule
    Promotion --> DiscountValue
    Promotion --> UsageLimit
```

### 8.2 Promotion Types

| Type | Description | Discount Calculation |
|------|-------------|---------------------|
| PERCENTAGE | Percentage off | amount * (percentage / 100) |
| FIXED_AMOUNT | Fixed discount | fixed amount |
| BOGO | Buy X Get Y | free item value |
| FREE_SHIPPING | Free shipping | shipping amount |
| BUNDLE | Bundle discount | bundle price |

### 8.3 Promotion Rules

| Rule Type | Condition | Example |
|-----------|-----------|---------|
| MINIMUM_AMOUNT | Cart subtotal >= X | Min $50 purchase |
| MINIMUM_ITEMS | Cart items >= X | Buy 3+ items |
| SPECIFIC_PRODUCTS | Contains product IDs | Product ABC only |
| SPECIFIC_CATEGORIES | Contains category | Electronics only |
| CUSTOMER_SEGMENT | Customer in segment | VIP customers |
| FIRST_ORDER | Customer's first order | New customer |
| DATE_RANGE | Within date range | Holiday sale |

### 8.4 Domain Events

| Event | Trigger | Data |
|-------|---------|------|
| PromotionCreated | New promotion | PromotionId, Code, Type |
| PromotionActivated | Status -> ACTIVE | PromotionId |
| PromotionDeactivated | Status -> INACTIVE | PromotionId |
| PromotionApplied | Used in order | PromotionId, OrderId, DiscountAmount |
| PromotionLimitReached | Usage limit hit | PromotionId |

---

## 9. Payment Context

### 9.1 Aggregate: Payment

```mermaid
classDiagram
    class Payment {
        <<Aggregate Root>>
        +PaymentId id
        +OrderId orderId
        +PaymentMethodId methodId
        +PaymentType type
        +PaymentStatus status
        +Money amount
        +Currency currency
        +GatewayTransactionId transactionId
        +List~PaymentEvent~ events
        +authorize()
        +capture()
        +cancel()
        +refund(Money)
    }

    class PaymentMethod {
        <<Aggregate Root>>
        +PaymentMethodId id
        +CustomerId customerId
        +PaymentMethodType type
        +Token gatewayToken
        +CardInfo cardInfo
        +Boolean isDefault
    }

    class CardInfo {
        <<Value Object>>
        +String lastFour
        +CardBrand brand
        +Int expiryMonth
        +Int expiryYear
    }

    class PaymentEvent {
        <<Value Object>>
        +EventType type
        +DateTime timestamp
        +Money amount
        +String gatewayResponse
    }

    Payment "1" *-- "0..*" PaymentEvent
    PaymentMethod --> CardInfo
```

### 9.2 Payment State Machine

```mermaid
stateDiagram-v2
    [*] --> PENDING: Create
    PENDING --> AUTHORIZED: Authorize Success
    PENDING --> FAILED: Authorize Failed
    AUTHORIZED --> CAPTURED: Capture
    AUTHORIZED --> CANCELLED: Cancel/Expire
    CAPTURED --> PARTIALLY_REFUNDED: Partial Refund
    CAPTURED --> REFUNDED: Full Refund
    PARTIALLY_REFUNDED --> REFUNDED: Remaining Refund
    FAILED --> [*]
    CANCELLED --> [*]
    REFUNDED --> [*]
```

### 9.3 Domain Events

| Event | Trigger | Data |
|-------|---------|------|
| PaymentAuthorized | Auth success | PaymentId, OrderId, Amount |
| PaymentCaptured | Capture success | PaymentId, Amount |
| PaymentFailed | Processing failed | PaymentId, ErrorCode, ErrorMessage |
| PaymentRefunded | Refund processed | PaymentId, RefundAmount |
| PaymentMethodAdded | New method saved | CustomerId, MethodType, LastFour |

---

## 10. Subscription Context

### 10.1 Aggregate: Subscription

```mermaid
classDiagram
    class Subscription {
        <<Aggregate Root>>
        +SubscriptionId id
        +CustomerId customerId
        +SubscriptionStatus status
        +BillingCycle billingCycle
        +Period currentPeriod
        +DateTime nextBillingDate
        +Period trialPeriod
        +PaymentMethodId paymentMethodId
        +Address shippingAddress
        +List~SubscriptionItem~ items
        +List~BillingAttempt~ billingHistory
        +activate()
        +pause(Duration)
        +resume()
        +cancel(Reason)
        +updateItems(List~SubscriptionItem~)
        +processRenewal()
    }

    class SubscriptionItem {
        <<Entity>>
        +SubscriptionItemId id
        +VariantId variantId
        +Quantity quantity
        +Money price
    }

    class Period {
        <<Value Object>>
        +DateTime start
        +DateTime end
    }

    class BillingAttempt {
        <<Value Object>>
        +DateTime attemptedAt
        +BillingResult result
        +Money amount
        +String failureReason
    }

    Subscription "1" *-- "1..*" SubscriptionItem
    Subscription "1" *-- "0..*" BillingAttempt
    Subscription --> Period
```

### 10.2 Subscription State Machine

```mermaid
stateDiagram-v2
    [*] --> TRIALING: Create with Trial
    [*] --> ACTIVE: Create without Trial
    TRIALING --> ACTIVE: Trial Ends
    TRIALING --> CANCELLED: Cancel during Trial
    ACTIVE --> PAUSED: Pause
    ACTIVE --> PAST_DUE: Payment Failed
    PAUSED --> ACTIVE: Resume
    PAUSED --> CANCELLED: Cancel while Paused
    PAST_DUE --> ACTIVE: Payment Success
    PAST_DUE --> CANCELLED: Max Retries Exceeded
    ACTIVE --> CANCELLED: Cancel
    CANCELLED --> [*]
```

### 10.3 Domain Events

| Event | Trigger | Data |
|-------|---------|------|
| SubscriptionCreated | New subscription | SubscriptionId, CustomerId, Items |
| SubscriptionActivated | Activated | SubscriptionId |
| SubscriptionPaused | Paused | SubscriptionId, PauseEnd |
| SubscriptionResumed | Resumed | SubscriptionId |
| SubscriptionCancelled | Cancelled | SubscriptionId, Reason |
| SubscriptionRenewed | Renewal processed | SubscriptionId, OrderId |
| SubscriptionPaymentFailed | Payment failed | SubscriptionId, Reason |

---

## 11. Module Structure

### 11.1 Layered Architecture per Module

```
src/
├── modules/
│   ├── product/
│   │   ├── domain/
│   │   │   ├── entities/
│   │   │   │   ├── Product.ts
│   │   │   │   ├── Variant.ts
│   │   │   │   └── Category.ts
│   │   │   ├── value-objects/
│   │   │   │   ├── SKU.ts
│   │   │   │   ├── Attributes.ts
│   │   │   │   └── Weight.ts
│   │   │   ├── events/
│   │   │   │   ├── ProductCreated.ts
│   │   │   │   └── ProductUpdated.ts
│   │   │   ├── repositories/
│   │   │   │   └── ProductRepository.ts (interface)
│   │   │   └── services/
│   │   │       └── ProductDomainService.ts
│   │   ├── application/
│   │   │   ├── commands/
│   │   │   │   ├── CreateProduct.ts
│   │   │   │   └── UpdateProduct.ts
│   │   │   ├── queries/
│   │   │   │   ├── GetProduct.ts
│   │   │   │   └── ListProducts.ts
│   │   │   ├── handlers/
│   │   │   │   ├── CreateProductHandler.ts
│   │   │   │   └── GetProductHandler.ts
│   │   │   └── dto/
│   │   │       ├── ProductDTO.ts
│   │   │       └── VariantDTO.ts
│   │   ├── infrastructure/
│   │   │   ├── persistence/
│   │   │   │   ├── PostgresProductRepository.ts
│   │   │   │   └── ProductMapper.ts
│   │   │   ├── messaging/
│   │   │   │   └── ProductEventPublisher.ts
│   │   │   └── cache/
│   │   │       └── ProductCache.ts
│   │   └── api/
│   │       ├── ProductController.ts
│   │       └── ProductRoutes.ts
│   │
│   ├── cart/
│   │   └── ... (same structure)
│   │
│   ├── order/
│   │   └── ... (same structure)
│   │
│   ├── inventory/
│   │   └── ... (same structure)
│   │
│   ├── pricing/
│   │   └── ... (same structure)
│   │
│   ├── promotion/
│   │   └── ... (same structure)
│   │
│   ├── payment/
│   │   └── ... (same structure)
│   │
│   └── subscription/
│       └── ... (same structure)
│
├── shared/
│   ├── domain/
│   │   ├── Entity.ts
│   │   ├── AggregateRoot.ts
│   │   ├── ValueObject.ts
│   │   ├── DomainEvent.ts
│   │   └── Money.ts
│   ├── infrastructure/
│   │   ├── EventBus.ts
│   │   ├── UnitOfWork.ts
│   │   └── TransactionManager.ts
│   └── application/
│       ├── Command.ts
│       ├── Query.ts
│       └── Handler.ts
│
└── infrastructure/
    ├── database/
    │   └── PostgresConnection.ts
    ├── messaging/
    │   └── KafkaClient.ts
    ├── cache/
    │   └── RedisClient.ts
    └── http/
        └── HttpServer.ts
```

### 11.2 Module Dependencies

```mermaid
graph TB
    subgraph "API Layer"
        PRODUCT_API[Product API]
        CART_API[Cart API]
        ORDER_API[Order API]
    end

    subgraph "Application Layer"
        PRODUCT_APP[Product Application]
        CART_APP[Cart Application]
        ORDER_APP[Order Application]
        INVENTORY_APP[Inventory Application]
        PRICING_APP[Pricing Application]
        PAYMENT_APP[Payment Application]
    end

    subgraph "Domain Layer"
        PRODUCT_DOM[Product Domain]
        CART_DOM[Cart Domain]
        ORDER_DOM[Order Domain]
        INVENTORY_DOM[Inventory Domain]
        PRICING_DOM[Pricing Domain]
        PAYMENT_DOM[Payment Domain]
    end

    subgraph "Infrastructure Layer"
        DB[Database]
        CACHE[Cache]
        EVENTS[Event Bus]
    end

    PRODUCT_API --> PRODUCT_APP
    CART_API --> CART_APP
    ORDER_API --> ORDER_APP

    PRODUCT_APP --> PRODUCT_DOM
    CART_APP --> CART_DOM
    CART_APP --> PRICING_APP
    CART_APP --> INVENTORY_APP
    ORDER_APP --> ORDER_DOM
    ORDER_APP --> PAYMENT_APP
    ORDER_APP --> INVENTORY_APP

    PRODUCT_DOM --> DB
    CART_DOM --> DB
    CART_DOM --> CACHE
    ORDER_DOM --> DB
    INVENTORY_DOM --> DB
    PAYMENT_DOM --> DB

    PRODUCT_APP --> EVENTS
    CART_APP --> EVENTS
    ORDER_APP --> EVENTS
```

---

## 12. Anti-Corruption Layer

### 12.1 External Service Adapters

```mermaid
classDiagram
    class ICustomerGateway {
        <<interface>>
        +getCustomer(CustomerId) CustomerDTO
        +getAddresses(CustomerId) List~AddressDTO~
    }

    class UsersServiceAdapter {
        +getCustomer(CustomerId) CustomerDTO
        +getAddresses(CustomerId) List~AddressDTO~
    }

    class IPaymentGateway {
        <<interface>>
        +createPaymentIntent(PaymentRequest) PaymentIntentDTO
        +capturePayment(PaymentIntentId) PaymentResultDTO
        +refund(PaymentIntentId, Money) RefundResultDTO
    }

    class StripeAdapter {
        +createPaymentIntent(PaymentRequest) PaymentIntentDTO
        +capturePayment(PaymentIntentId) PaymentResultDTO
        +refund(PaymentIntentId, Money) RefundResultDTO
    }

    class AdyenAdapter {
        +createPaymentIntent(PaymentRequest) PaymentIntentDTO
        +capturePayment(PaymentIntentId) PaymentResultDTO
        +refund(PaymentIntentId, Money) RefundResultDTO
    }

    ICustomerGateway <|.. UsersServiceAdapter
    IPaymentGateway <|.. StripeAdapter
    IPaymentGateway <|.. AdyenAdapter
```

### 12.2 Translation Examples

| Internal Model | External Model (Users Service) | Mapping |
|----------------|-------------------------------|---------|
| CustomerReference | Customer | Extract id, type, segment only |
| N/A | email, phone, address | Never stored internally |

| Internal Model | External Model (Payment Gateway) | Mapping |
|----------------|--------------------------------|---------|
| PaymentIntent | Stripe PaymentIntent | Map status codes |
| Money | amount (cents) | Convert to/from cents |
| CardInfo | Card | Mask full number |

---

## 13. Domain Services

### 13.1 Cross-Aggregate Services

| Service | Responsibility | Aggregates Involved |
|---------|---------------|---------------------|
| CheckoutService | Orchestrate checkout flow | Cart, Order, Inventory, Payment |
| PriceCalculationService | Resolve final prices | Pricing, Promotion, Product |
| InventoryAllocationService | Reserve/release stock | Inventory, Cart, Order |
| OrderFulfillmentService | Manage fulfillment | Order, Inventory |
| SubscriptionBillingService | Process renewals | Subscription, Order, Payment |

### 13.2 CheckoutService Flow

```mermaid
sequenceDiagram
    participant API
    participant CheckoutService
    participant Cart
    participant Inventory
    participant PriceService
    participant Payment
    participant Order

    API->>CheckoutService: checkout(cartId)
    CheckoutService->>Cart: getCart(cartId)
    CheckoutService->>PriceService: calculateFinalPrices(cart)
    CheckoutService->>Inventory: reserveItems(cart.items)

    alt Reservation Success
        CheckoutService->>Payment: createPaymentIntent(total)
        alt Payment Success
            CheckoutService->>Order: createOrder(cart)
            CheckoutService->>Inventory: convertToOrderReservation()
            CheckoutService->>Cart: markConverted()
            CheckoutService-->>API: Order Created
        else Payment Failed
            CheckoutService->>Inventory: releaseReservations()
            CheckoutService-->>API: Payment Failed
        end
    else Reservation Failed
        CheckoutService-->>API: Insufficient Inventory
    end
```

---

## 14. Event Handling

### 14.1 Event Bus Configuration

```yaml
event_bus:
  type: kafka
  topics:
    products:
      name: ecommerce.products.events
      partitions: 12
      replication_factor: 3
      retention: 7d
    orders:
      name: ecommerce.orders.events
      partitions: 24
      replication_factor: 3
      retention: 30d
    carts:
      name: ecommerce.carts.events
      partitions: 12
      replication_factor: 3
      retention: 7d
    inventory:
      name: ecommerce.inventory.events
      partitions: 12
      replication_factor: 3
      retention: 7d
```

### 14.2 Event Handlers Matrix

| Event | Handler | Action |
|-------|---------|--------|
| OrderConfirmed | InventoryHandler | Decrement stock |
| OrderConfirmed | NotificationPublisher | Publish to notification topic |
| OrderCancelled | InventoryHandler | Release reservation |
| OrderCancelled | PaymentHandler | Initiate refund |
| CartAbandoned | NotificationPublisher | Publish abandonment event |
| ProductUpdated | SearchIndexHandler | Reindex product |
| LowStockAlert | NotificationPublisher | Alert inventory team |

---

## Related Documents

- [SA-System-Overview.md](./SA-System-Overview.md) - System context
- [SA-API-Design.md](./SA-API-Design.md) - API specifications
- [SA-Data-Architecture.md](./SA-Data-Architecture.md) - Data layer
- [Business Logic Summary](../Business%20Logic/BUSINESS-LOGIC-SUMMARY.md) - Business rules

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-26 | Architecture Team | Initial domain architecture documentation |
