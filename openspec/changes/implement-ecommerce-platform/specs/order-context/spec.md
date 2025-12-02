# Order Context Capability

## ADDED Requirements

### Requirement: Order Aggregate (Event-Sourced)

The system SHALL manage orders as event-sourced aggregates with full audit trail of all state changes.

#### Scenario: Create order from cart
- **GIVEN** a cart with reserved inventory
- **AND** valid shipping and billing addresses
- **WHEN** completing checkout
- **THEN** an order SHALL be created with status PENDING
- **AND** an OrderCreated domain event SHALL be stored
- **AND** order_number SHALL be generated in format "ORD-YYYY-NNNNNN"

#### Scenario: Reconstruct order from events
- **GIVEN** an order with event history
- **WHEN** loading the order
- **THEN** the order state SHALL be reconstructed from events
- **AND** current state SHALL match last known state

#### Scenario: Order snapshot creation
- **GIVEN** an order with more than 100 events
- **WHEN** saving a new event
- **THEN** a snapshot SHALL be created
- **AND** future loads SHALL start from snapshot

### Requirement: Order State Machine

The system SHALL enforce valid order state transitions following the defined state machine.

#### Scenario: Confirm pending order
- **GIVEN** an order with status PENDING
- **AND** successful payment confirmation
- **WHEN** confirming the order
- **THEN** order status SHALL change to CONFIRMED
- **AND** financial_status SHALL change to PAID
- **AND** an OrderConfirmed event SHALL be stored

#### Scenario: Ship confirmed order
- **GIVEN** an order with status CONFIRMED or PROCESSING
- **WHEN** marking as shipped with tracking info
- **THEN** order status SHALL change to SHIPPED
- **AND** fulfillment_status SHALL change to SHIPPED
- **AND** an OrderShipped event SHALL be stored with tracking_number

#### Scenario: Mark order delivered
- **GIVEN** an order with status SHIPPED
- **WHEN** marking as delivered
- **THEN** order status SHALL change to DELIVERED
- **AND** fulfillment_status SHALL change to DELIVERED
- **AND** an OrderDelivered event SHALL be stored

#### Scenario: Invalid state transition
- **GIVEN** an order with status DELIVERED
- **WHEN** attempting to change status to PENDING
- **THEN** the system SHALL reject with "Invalid state transition" error

### Requirement: Order Cancellation

The system SHALL support order cancellation with inventory release and refund initiation.

#### Scenario: Cancel pending order
- **GIVEN** an order with status PENDING
- **WHEN** cancelling the order
- **THEN** order status SHALL change to CANCELLED
- **AND** reserved inventory SHALL be released
- **AND** an OrderCancelled event SHALL be stored

#### Scenario: Cancel confirmed order before shipping
- **GIVEN** an order with status CONFIRMED (not yet shipped)
- **WHEN** cancelling the order
- **THEN** order status SHALL change to CANCELLED
- **AND** refund SHALL be initiated
- **AND** inventory SHALL be released

#### Scenario: Cancel shipped order
- **GIVEN** an order with status SHIPPED
- **WHEN** attempting to cancel
- **THEN** the system SHALL reject with "Cannot cancel shipped order" error

#### Scenario: Customer-initiated cancellation
- **GIVEN** the order owner requesting cancellation
- **WHEN** order is in cancellable state
- **THEN** cancellation SHALL be processed
- **AND** reason SHALL be recorded

### Requirement: Order Items

The system SHALL track order items with immutable price snapshots and fulfillment status.

#### Scenario: Order item creation
- **GIVEN** cart items being converted to order
- **WHEN** creating order items
- **THEN** each item SHALL capture product_id, variant_id, quantity, unit_price
- **AND** prices SHALL be immutable for the order's lifetime

#### Scenario: Partial fulfillment
- **GIVEN** an order with 3 items
- **WHEN** shipping only 2 items
- **THEN** shipped items SHALL have fulfillment_status SHIPPED
- **AND** remaining item SHALL have fulfillment_status UNFULFILLED
- **AND** order fulfillment_status SHALL be PARTIAL

### Requirement: Order Addressing

The system SHALL capture shipping and billing addresses at order time as immutable snapshots.

#### Scenario: Capture shipping address
- **GIVEN** checkout with shipping address
- **WHEN** creating order
- **THEN** shipping_address SHALL be captured as immutable snapshot
- **AND** address SHALL include street, city, state, postal_code, country

#### Scenario: Capture billing address
- **GIVEN** checkout with billing address
- **WHEN** creating order
- **THEN** billing_address SHALL be captured as immutable snapshot

#### Scenario: Same as shipping address
- **GIVEN** customer selects "billing same as shipping"
- **WHEN** creating order
- **THEN** billing_address SHALL copy shipping_address values

### Requirement: Order History

The system SHALL provide complete audit history for each order.

#### Scenario: Query order history
- **GIVEN** an order with multiple state changes
- **WHEN** requesting order history
- **THEN** all events SHALL be returned in chronological order
- **AND** each event SHALL include timestamp, actor, and details

#### Scenario: Order timeline
- **GIVEN** an order
- **WHEN** requesting order timeline
- **THEN** key milestones SHALL be returned (created, confirmed, shipped, delivered)

### Requirement: Order Listing and Filtering

The system SHALL support listing orders with filtering and pagination.

#### Scenario: List customer orders
- **GIVEN** a customer with multiple orders
- **WHEN** requesting their orders
- **THEN** only that customer's orders SHALL be returned
- **AND** orders SHALL be sorted by created_at descending

#### Scenario: Filter orders by status
- **GIVEN** orders in various statuses
- **WHEN** filtering by status=SHIPPED
- **THEN** only SHIPPED orders SHALL be returned

#### Scenario: Filter orders by date range
- **GIVEN** orders from various dates
- **WHEN** filtering with created_after and created_before
- **THEN** only orders within the date range SHALL be returned

#### Scenario: Cursor-based pagination for orders
- **GIVEN** many orders
- **WHEN** requesting with cursor and limit
- **THEN** orders after cursor SHALL be returned
- **AND** next cursor SHALL be provided if more results exist

### Requirement: Checkout Flow

The system SHALL orchestrate the checkout flow with validation at each step.

#### Scenario: Initialize checkout
- **GIVEN** a valid cart
- **WHEN** POSTing to /v1/checkout/start
- **THEN** checkout session SHALL be created
- **AND** session SHALL include steps: shipping_address, billing_address, shipping_method, payment_method
- **AND** expiration SHALL be set to 30 minutes

#### Scenario: Set shipping address
- **GIVEN** an active checkout session
- **WHEN** PUTting to /v1/checkout/{id}/shipping with address
- **THEN** shipping_address step SHALL be marked COMPLETED
- **AND** available shipping methods SHALL be calculated

#### Scenario: Select shipping method
- **GIVEN** checkout with completed shipping_address
- **WHEN** PUTting to /v1/checkout/{id}/shipping-method with rate_id
- **THEN** shipping_method step SHALL be marked COMPLETED
- **AND** shipping_amount SHALL be updated

#### Scenario: Complete checkout
- **GIVEN** checkout with all steps COMPLETED
- **AND** valid payment intent
- **WHEN** POSTing to /v1/checkout/{id}/complete
- **THEN** order SHALL be created
- **AND** cart SHALL be cleared
- **AND** inventory reservations SHALL be confirmed

#### Scenario: Checkout session expiration
- **GIVEN** an expired checkout session
- **WHEN** attempting any checkout operation
- **THEN** the system SHALL reject with "Checkout session expired" error
- **AND** inventory reservations SHALL be released

### Requirement: Order API Endpoints

The system SHALL expose REST endpoints for order operations.

#### Scenario: GET /v1/orders returns customer orders
- **GIVEN** authenticated customer with orders
- **WHEN** requesting GET /v1/orders
- **THEN** response status SHALL be 200
- **AND** response SHALL include only that customer's orders

#### Scenario: GET /v1/orders/{id} returns order details
- **GIVEN** order belonging to authenticated customer
- **WHEN** requesting GET /v1/orders/{id}
- **THEN** response status SHALL be 200
- **AND** response SHALL include full order with items, addresses, payments

#### Scenario: POST /v1/orders/{id}/cancel cancels order
- **GIVEN** cancellable order belonging to customer
- **WHEN** requesting POST /v1/orders/{id}/cancel
- **THEN** response status SHALL be 200
- **AND** order status SHALL be CANCELLED

#### Scenario: Unauthorized order access
- **GIVEN** order belonging to different customer
- **WHEN** requesting GET /v1/orders/{id}
- **THEN** response status SHALL be 404 Not Found
