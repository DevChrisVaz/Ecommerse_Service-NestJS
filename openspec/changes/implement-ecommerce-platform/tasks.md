# Tasks: Implement Ecommerce Platform

## Phase 1: Foundation (Shared Infrastructure)

### 1.1 Shared Domain Layer
- [ ] 1.1.1 Create `src/shared/domain/entity.ts` - Base Entity class with ID and equality
- [ ] 1.1.2 Create `src/shared/domain/aggregate-root.ts` - AggregateRoot with domain event collection
- [ ] 1.1.3 Create `src/shared/domain/value-object.ts` - Base ValueObject class
- [ ] 1.1.4 Create `src/shared/domain/domain-event.ts` - DomainEvent interface and base
- [ ] 1.1.5 Create `src/shared/domain/money.ts` - Money value object with currency
- [ ] 1.1.6 Create `src/shared/domain/identifier.ts` - UUID-based identifier value object
- [ ] 1.1.7 Write unit tests for all shared domain classes

### 1.2 Shared Application Layer
- [ ] 1.2.1 Create `src/shared/application/command.ts` - Command interface
- [ ] 1.2.2 Create `src/shared/application/query.ts` - Query interface
- [ ] 1.2.3 Create `src/shared/application/command-handler.ts` - CommandHandler interface
- [ ] 1.2.4 Create `src/shared/application/query-handler.ts` - QueryHandler interface
- [ ] 1.2.5 Create `src/shared/application/command-bus.ts` - Command bus abstraction
- [ ] 1.2.6 Create `src/shared/application/query-bus.ts` - Query bus abstraction
- [ ] 1.2.7 Create `src/shared/application/unit-of-work.ts` - Transaction management port

### 1.3 Shared Infrastructure Layer
- [ ] 1.3.1 Configure PostgreSQL connection with TypeORM/Prisma
- [ ] 1.3.2 Configure Redis connection and cache module
- [ ] 1.3.3 Create in-process event bus implementation
- [ ] 1.3.4 Create outbox table and relay mechanism
- [ ] 1.3.5 Set up health check endpoints (`/health/live`, `/health/ready`)
- [ ] 1.3.6 Configure Prometheus metrics endpoint
- [ ] 1.3.7 Set up structured JSON logging

### 1.4 API Foundation
- [ ] 1.4.1 Create global exception filter with standardized error responses
- [ ] 1.4.2 Create request validation pipe with class-validator
- [ ] 1.4.3 Create request ID middleware for tracing
- [ ] 1.4.4 Create response interceptor for standard response format
- [ ] 1.4.5 Create JWT authentication guard (validates against Auth Service)
- [ ] 1.4.6 Create rate limiting guard

## Phase 2: Core Domain Contexts

### 2.1 Product Context
- [ ] 2.1.1 Create Product aggregate root with status, visibility, metadata
- [ ] 2.1.2 Create Variant entity with SKU, attributes, weight, dimensions
- [ ] 2.1.3 Create Category aggregate with hierarchical path
- [ ] 2.1.4 Create value objects: SKU, Attributes, Weight, Dimensions, ProductStatus
- [ ] 2.1.5 Create domain events: ProductCreated, ProductUpdated, VariantAdded
- [ ] 2.1.6 Create ProductRepository port and PostgreSQL adapter
- [ ] 2.1.7 Create CategoryRepository port and adapter
- [ ] 2.1.8 Create commands: CreateProduct, UpdateProduct, AddVariant, PublishProduct
- [ ] 2.1.9 Create queries: GetProduct, ListProducts, GetProductsByCategory
- [ ] 2.1.10 Create command/query handlers
- [ ] 2.1.11 Create REST controllers for `/v1/products` and `/v1/categories`
- [ ] 2.1.12 Create DTOs with validation
- [ ] 2.1.13 Write unit and integration tests

### 2.2 Inventory Context
- [ ] 2.2.1 Create InventoryItem aggregate with stock levels
- [ ] 2.2.2 Create Reservation entity with expiration
- [ ] 2.2.3 Create value objects: Quantity, ReorderPoint, ReservationType
- [ ] 2.2.4 Create domain events: StockReserved, StockReleased, LowStockAlert
- [ ] 2.2.5 Create InventoryRepository port and adapter with pessimistic locking
- [ ] 2.2.6 Create ReservationRepository port and adapter
- [ ] 2.2.7 Create commands: ReserveStock, ReleaseStock, AdjustStock
- [ ] 2.2.8 Create queries: GetInventory, CheckAvailability
- [ ] 2.2.9 Create handlers with distributed locking (Redis)
- [ ] 2.2.10 Create scheduled job to release expired reservations
- [ ] 2.2.11 Write tests for concurrent stock operations

### 2.3 Pricing Context
- [ ] 2.3.1 Create PriceList aggregate with type, currency, validity
- [ ] 2.3.2 Create PriceEntry entity with quantity ranges
- [ ] 2.3.3 Create value objects: QuantityRange, DateRange, PriceType
- [ ] 2.3.4 Create PriceResolutionService domain service
- [ ] 2.3.5 Create domain events: PriceCreated, PriceUpdated
- [ ] 2.3.6 Create PriceListRepository port and adapter
- [ ] 2.3.7 Create commands: CreatePriceList, AddPriceEntry, UpdatePrice
- [ ] 2.3.8 Create queries: GetPriceForVariant, GetPriceList
- [ ] 2.3.9 Create price caching strategy (Redis)
- [ ] 2.3.10 Write tests for price resolution priority

### 2.4 Cart Context
- [ ] 2.4.1 Create Cart aggregate with items, promotions, totals
- [ ] 2.4.2 Create CartItem entity with quantity, prices
- [ ] 2.4.3 Create value objects: CartToken, AppliedPromotion, CartStatus
- [ ] 2.4.4 Create domain events: CartCreated, ItemAdded, ItemRemoved, PromotionApplied
- [ ] 2.4.5 Create CartRepository port and adapter
- [ ] 2.4.6 Create CartCalculationService domain service
- [ ] 2.4.7 Create commands: CreateCart, AddItem, UpdateItemQuantity, RemoveItem, ApplyPromotion
- [ ] 2.4.8 Create queries: GetCart, GetCartSummary
- [ ] 2.4.9 Create handlers integrating with Pricing and Inventory contexts
- [ ] 2.4.10 Create REST controllers for `/v1/carts`
- [ ] 2.4.11 Implement cart expiration (30 days registered, 2 hours guest)
- [ ] 2.4.12 Write tests for cart rules (max 100 items, max 9999 qty)

### 2.5 Order Context
- [ ] 2.5.1 Create Order aggregate with event sourcing
- [ ] 2.5.2 Create OrderItem entity with fulfillment tracking
- [ ] 2.5.3 Create value objects: OrderNumber, OrderStatus, FinancialStatus, FulfillmentStatus, Address
- [ ] 2.5.4 Implement Order state machine (DRAFT → PENDING → CONFIRMED → PROCESSING → SHIPPED → DELIVERED)
- [ ] 2.5.5 Create domain events: OrderCreated, OrderConfirmed, OrderCancelled, OrderShipped, OrderDelivered
- [ ] 2.5.6 Create event store tables and snapshot mechanism
- [ ] 2.5.7 Create OrderRepository port with event sourcing adapter
- [ ] 2.5.8 Create commands: CreateOrder, ConfirmOrder, CancelOrder, ShipOrder
- [ ] 2.5.9 Create queries: GetOrder, ListOrders, GetOrderHistory
- [ ] 2.5.10 Create order materialized view for queries
- [ ] 2.5.11 Create CheckoutService orchestrating cart → order flow
- [ ] 2.5.12 Create REST controllers for `/v1/orders` and `/v1/checkout`
- [ ] 2.5.13 Write tests for state machine transitions

## Phase 3: Supporting Domain Contexts

### 3.1 Promotion Context
- [ ] 3.1.1 Create Promotion aggregate with rules, validity, usage limits
- [ ] 3.1.2 Create value objects: PromotionCode, DiscountValue, PromotionRule, UsageLimit
- [ ] 3.1.3 Create PromotionEvaluationService domain service
- [ ] 3.1.4 Create domain events: PromotionCreated, PromotionApplied, PromotionLimitReached
- [ ] 3.1.5 Create PromotionRepository port and adapter
- [ ] 3.1.6 Create commands: CreatePromotion, ActivatePromotion, RecordUsage
- [ ] 3.1.7 Create queries: ValidatePromotionCode, GetActivePromotions
- [ ] 3.1.8 Implement promotion types: PERCENTAGE, FIXED_AMOUNT, BOGO, FREE_SHIPPING
- [ ] 3.1.9 Implement rule types: MINIMUM_AMOUNT, SPECIFIC_PRODUCTS, CUSTOMER_SEGMENT
- [ ] 3.1.10 Write tests for stackable promotions

### 3.2 Payment Context
- [ ] 3.2.1 Create Payment aggregate with state machine
- [ ] 3.2.2 Create PaymentMethod aggregate (stored tokens)
- [ ] 3.2.3 Create value objects: PaymentStatus, CardInfo, GatewayTransactionId
- [ ] 3.2.4 Create PaymentGateway port (abstract interface)
- [ ] 3.2.5 Create StripeAdapter implementing PaymentGateway
- [ ] 3.2.6 Create domain events: PaymentAuthorized, PaymentCaptured, PaymentFailed, PaymentRefunded
- [ ] 3.2.7 Create PaymentRepository port and adapter
- [ ] 3.2.8 Create commands: CreatePaymentIntent, CapturePayment, RefundPayment
- [ ] 3.2.9 Create webhook handler for payment gateway callbacks
- [ ] 3.2.10 Create REST controllers for `/v1/payments`
- [ ] 3.2.11 Write tests with mocked payment gateway

### 3.3 Subscription Context
- [ ] 3.3.1 Create Subscription aggregate with event sourcing
- [ ] 3.3.2 Create SubscriptionItem entity
- [ ] 3.3.3 Create value objects: BillingCycle, Period, SubscriptionStatus
- [ ] 3.3.4 Implement Subscription state machine (TRIALING → ACTIVE → PAUSED → CANCELLED)
- [ ] 3.3.5 Create domain events: SubscriptionCreated, SubscriptionRenewed, SubscriptionCancelled
- [ ] 3.3.6 Create SubscriptionRepository port with event sourcing adapter
- [ ] 3.3.7 Create SubscriptionBillingService domain service
- [ ] 3.3.8 Create commands: CreateSubscription, PauseSubscription, ResumeSubscription, CancelSubscription
- [ ] 3.3.9 Create queries: GetSubscription, ListSubscriptions
- [ ] 3.3.10 Create scheduled job for renewal processing
- [ ] 3.3.11 Create REST controllers for `/v1/subscriptions`
- [ ] 3.3.12 Write tests for billing cycle calculations

## Phase 4: Integration & Polish

### 4.1 External Service Adapters
- [ ] 4.1.1 Create AuthServiceAdapter for JWT validation
- [ ] 4.1.2 Create UsersServiceAdapter for customer profile fetching
- [ ] 4.1.3 Create TaxServiceAdapter with fallback rates
- [ ] 4.1.4 Create ShippingServiceAdapter for rate calculation
- [ ] 4.1.5 Create FraudDetectionAdapter for risk scoring
- [ ] 4.1.6 Create NotificationEventPublisher for Kafka events
- [ ] 4.1.7 Implement circuit breakers for all external adapters
- [ ] 4.1.8 Write integration tests with WireMock

### 4.2 Saga Implementation
- [ ] 4.2.1 Create Saga base class with compensating transactions
- [ ] 4.2.2 Implement CheckoutSaga (reserve → payment → order → confirm inventory)
- [ ] 4.2.3 Implement SubscriptionRenewalSaga
- [ ] 4.2.4 Write tests for saga compensation flows

### 4.3 E2E Testing
- [ ] 4.3.1 Set up test database with migrations
- [ ] 4.3.2 Create E2E test suite for Product CRUD flow
- [ ] 4.3.3 Create E2E test suite for Cart → Checkout → Order flow
- [ ] 4.3.4 Create E2E test suite for Subscription lifecycle
- [ ] 4.3.5 Create E2E test suite for error scenarios

### 4.4 Documentation & Optimization
- [ ] 4.4.1 Generate OpenAPI specification from decorators
- [ ] 4.4.2 Create API documentation site
- [ ] 4.4.3 Implement query optimization with database indexes
- [ ] 4.4.4 Implement response caching for product queries
- [ ] 4.4.5 Performance test and tune connection pools
- [ ] 4.4.6 Document deployment procedures

## Validation Checkpoints

After each phase completion:
- [ ] All tests passing with 80%+ coverage
- [ ] No critical security vulnerabilities (npm audit)
- [ ] API endpoints documented and tested
- [ ] OpenSpec validation passes: `openspec validate implement-ecommerce-platform --strict`
