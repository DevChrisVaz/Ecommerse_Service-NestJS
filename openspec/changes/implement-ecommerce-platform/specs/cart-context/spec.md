# Cart Context Capability

## ADDED Requirements

### Requirement: Cart Aggregate

The system SHALL manage shopping carts as aggregate roots, supporting both guest and registered customer carts with configurable expiration.

#### Scenario: Create guest cart
- **GIVEN** no customer authentication
- **WHEN** creating a new cart
- **THEN** a guest cart SHALL be created with anonymous token
- **AND** expiration SHALL be set to 2 hours
- **AND** a CartCreated domain event SHALL be raised

#### Scenario: Create registered customer cart
- **GIVEN** authenticated customer without existing cart
- **WHEN** creating a new cart
- **THEN** a cart SHALL be created linked to customer_id
- **AND** expiration SHALL be set to 30 days
- **AND** a CartCreated domain event SHALL be raised

#### Scenario: Retrieve existing customer cart
- **GIVEN** authenticated customer with existing cart
- **WHEN** requesting cart
- **THEN** the existing cart SHALL be returned

#### Scenario: Merge guest cart on login
- **GIVEN** a guest cart with items
- **AND** customer logs in with existing cart
- **WHEN** the session is established
- **THEN** guest cart items SHALL be merged into customer cart
- **AND** the guest cart SHALL be deleted

#### Scenario: Cart expiration
- **GIVEN** a cart past its expiration time
- **WHEN** accessing the cart
- **THEN** the system SHALL return "Cart not found" error
- **AND** a CartExpired domain event SHALL be raised

### Requirement: Cart Items

The system SHALL manage cart items with quantity, price snapshots, and variant references.

#### Scenario: Add item to cart
- **GIVEN** an active cart and available variant
- **WHEN** adding the variant with quantity 2
- **THEN** the item SHALL be added to cart
- **AND** current price SHALL be captured
- **AND** an ItemAdded domain event SHALL be raised

#### Scenario: Add item already in cart
- **GIVEN** a cart containing variant "A" with quantity 2
- **WHEN** adding variant "A" with quantity 3
- **THEN** the existing item quantity SHALL be updated to 5
- **AND** an ItemQuantityUpdated domain event SHALL be raised

#### Scenario: Add item exceeding max quantity
- **GIVEN** a cart item with quantity 9990
- **WHEN** adding 100 more of the same item
- **THEN** the system SHALL reject with "Maximum quantity is 9999" error

#### Scenario: Add item when cart at max items
- **GIVEN** a cart with 100 items
- **WHEN** adding a new item
- **THEN** the system SHALL reject with "Cart limited to 100 items" error

#### Scenario: Update item quantity
- **GIVEN** a cart item with quantity 2
- **WHEN** updating quantity to 5
- **THEN** the item quantity SHALL be updated
- **AND** cart totals SHALL be recalculated

#### Scenario: Update item quantity to zero
- **GIVEN** a cart item with quantity 2
- **WHEN** updating quantity to 0
- **THEN** the item SHALL be removed from cart
- **AND** an ItemRemoved domain event SHALL be raised

#### Scenario: Remove item from cart
- **GIVEN** a cart with multiple items
- **WHEN** removing an item
- **THEN** the item SHALL be removed
- **AND** cart totals SHALL be recalculated
- **AND** an ItemRemoved domain event SHALL be raised

### Requirement: Cart Calculations

The system SHALL calculate cart totals including subtotal, taxes, shipping estimates, discounts, and final total.

#### Scenario: Calculate cart subtotal
- **GIVEN** a cart with items
- **WHEN** calculating totals
- **THEN** subtotal SHALL equal sum of (item price × quantity) for all items

#### Scenario: Calculate cart with promotions
- **GIVEN** a cart with $100 subtotal
- **AND** a 10% discount promotion applied
- **WHEN** calculating totals
- **THEN** discount_amount SHALL be $10
- **AND** total SHALL be subtotal - discount + tax + shipping

#### Scenario: Recalculate on item change
- **GIVEN** a cart with calculated totals
- **WHEN** an item is added, updated, or removed
- **THEN** all totals SHALL be automatically recalculated

### Requirement: Cart Promotions

The system SHALL support applying and removing promotion codes from carts.

#### Scenario: Apply valid promotion code
- **GIVEN** an active promotion with code "SAVE10"
- **AND** a cart meeting promotion requirements
- **WHEN** applying promotion code "SAVE10"
- **THEN** the promotion SHALL be applied to cart
- **AND** discount SHALL be calculated
- **AND** a PromotionApplied domain event SHALL be raised

#### Scenario: Apply invalid promotion code
- **GIVEN** a non-existent promotion code
- **WHEN** applying the code to cart
- **THEN** the system SHALL reject with "Invalid promotion code" error

#### Scenario: Apply expired promotion code
- **GIVEN** an expired promotion
- **WHEN** applying the promotion code
- **THEN** the system SHALL reject with "Promotion has expired" error

#### Scenario: Apply promotion not meeting minimum
- **GIVEN** a promotion requiring $50 minimum
- **AND** a cart with $30 subtotal
- **WHEN** applying the promotion
- **THEN** the system SHALL reject with "Minimum order amount not met" error

#### Scenario: Remove promotion from cart
- **GIVEN** a cart with applied promotion
- **WHEN** removing the promotion
- **THEN** the promotion SHALL be removed
- **AND** totals SHALL be recalculated
- **AND** a PromotionRemoved domain event SHALL be raised

### Requirement: Checkout Initiation

The system SHALL validate cart readiness and initiate checkout process.

#### Scenario: Initiate checkout with valid cart
- **GIVEN** a cart with items and sufficient inventory
- **WHEN** initiating checkout
- **THEN** inventory SHALL be reserved
- **AND** a checkout session SHALL be created
- **AND** cart status SHALL change to CHECKOUT_IN_PROGRESS

#### Scenario: Initiate checkout with empty cart
- **GIVEN** an empty cart
- **WHEN** attempting to initiate checkout
- **THEN** the system SHALL reject with "Cart is empty" error

#### Scenario: Initiate checkout with insufficient inventory
- **GIVEN** a cart with item requiring 10 units
- **AND** only 5 units available in inventory
- **WHEN** initiating checkout
- **THEN** the system SHALL reject with "Insufficient inventory" error
- **AND** response SHALL indicate which items are unavailable

#### Scenario: Initiate checkout with inactive product
- **GIVEN** a cart containing an archived product
- **WHEN** initiating checkout
- **THEN** the system SHALL reject with "Product no longer available" error

### Requirement: Cart API Endpoints

The system SHALL expose REST endpoints for cart operations.

#### Scenario: POST /v1/carts creates cart
- **WHEN** requesting POST /v1/carts
- **THEN** response status SHALL be 201 Created
- **AND** response SHALL include cart with ID and token

#### Scenario: GET /v1/carts/{id} returns cart
- **GIVEN** an existing cart
- **WHEN** requesting GET /v1/carts/{id}
- **THEN** response status SHALL be 200
- **AND** response SHALL include cart with items and totals

#### Scenario: POST /v1/carts/{id}/items adds item
- **GIVEN** an existing cart and valid variant
- **WHEN** requesting POST /v1/carts/{id}/items with variant_id and quantity
- **THEN** response status SHALL be 201
- **AND** response SHALL include updated cart

#### Scenario: PUT /v1/carts/{id}/items/{item_id} updates item
- **GIVEN** an existing cart item
- **WHEN** requesting PUT /v1/carts/{id}/items/{item_id} with new quantity
- **THEN** response status SHALL be 200
- **AND** response SHALL include updated cart

#### Scenario: DELETE /v1/carts/{id}/items/{item_id} removes item
- **GIVEN** an existing cart item
- **WHEN** requesting DELETE /v1/carts/{id}/items/{item_id}
- **THEN** response status SHALL be 200
- **AND** response SHALL include updated cart

#### Scenario: POST /v1/carts/{id}/promotions applies promotion
- **GIVEN** an existing cart and valid promotion code
- **WHEN** requesting POST /v1/carts/{id}/promotions with code
- **THEN** response status SHALL be 200
- **AND** response SHALL include cart with applied promotion
