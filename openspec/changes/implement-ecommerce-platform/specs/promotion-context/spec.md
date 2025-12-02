# Promotion Context Capability

## ADDED Requirements

### Requirement: Promotion Aggregate

The system SHALL manage promotions with codes, discount types, validity periods, and usage limits.

#### Scenario: Create percentage discount promotion
- **GIVEN** promotion details with type PERCENTAGE and value 10
- **WHEN** creating the promotion
- **THEN** promotion SHALL be created with status DRAFT
- **AND** code SHALL be unique and case-insensitive

#### Scenario: Create fixed amount discount promotion
- **GIVEN** promotion details with type FIXED_AMOUNT and value $15
- **WHEN** creating the promotion
- **THEN** promotion SHALL be created with currency specified

#### Scenario: Create BOGO promotion
- **GIVEN** promotion details with type BUY_X_GET_Y
- **AND** configuration buy_quantity=2, get_quantity=1, get_discount=100%
- **WHEN** creating the promotion
- **THEN** BOGO promotion SHALL be created

#### Scenario: Create free shipping promotion
- **GIVEN** promotion details with type FREE_SHIPPING
- **WHEN** creating the promotion
- **THEN** promotion SHALL apply shipping_discount=100%

#### Scenario: Duplicate promotion code
- **GIVEN** existing promotion with code "SAVE10"
- **WHEN** creating another with code "save10"
- **THEN** the system SHALL reject with "Promotion code already exists" error

### Requirement: Promotion Activation

The system SHALL support promotion lifecycle from DRAFT to ACTIVE to EXPIRED.

#### Scenario: Activate promotion
- **GIVEN** a DRAFT promotion with valid dates
- **WHEN** activating the promotion
- **THEN** promotion status SHALL change to ACTIVE
- **AND** a PromotionActivated event SHALL be raised

#### Scenario: Deactivate promotion
- **GIVEN** an ACTIVE promotion
- **WHEN** deactivating the promotion
- **THEN** promotion status SHALL change to INACTIVE
- **AND** a PromotionDeactivated event SHALL be raised

#### Scenario: Automatic expiration
- **GIVEN** promotion with end_date in the past
- **WHEN** status is checked
- **THEN** promotion SHALL be marked EXPIRED

### Requirement: Promotion Rules

The system SHALL support configurable rules that determine promotion eligibility.

#### Scenario: Minimum order amount rule
- **GIVEN** promotion with minimum_order_amount=$50
- **AND** cart with subtotal $45
- **WHEN** evaluating eligibility
- **THEN** promotion SHALL be ineligible with reason "Minimum order amount not met"

#### Scenario: Specific products rule
- **GIVEN** promotion applicable to products [A, B, C]
- **AND** cart containing only product D
- **WHEN** evaluating eligibility
- **THEN** promotion SHALL be ineligible with reason "No eligible products in cart"

#### Scenario: Specific categories rule
- **GIVEN** promotion applicable to category "Electronics"
- **AND** cart with products in "Electronics"
- **WHEN** evaluating eligibility
- **THEN** promotion SHALL be eligible

#### Scenario: Customer segment rule
- **GIVEN** promotion for "premium" segment only
- **AND** standard customer
- **WHEN** evaluating eligibility
- **THEN** promotion SHALL be ineligible with reason "Not available for your customer segment"

#### Scenario: First order only rule
- **GIVEN** promotion with first_order_only=true
- **AND** customer with previous orders
- **WHEN** evaluating eligibility
- **THEN** promotion SHALL be ineligible with reason "Valid for first order only"

#### Scenario: Multiple rules AND logic
- **GIVEN** promotion with minimum_amount AND specific_products rules
- **WHEN** cart meets only one rule
- **THEN** promotion SHALL be ineligible

### Requirement: Usage Limits

The system SHALL enforce usage limits on promotions.

#### Scenario: Global usage limit
- **GIVEN** promotion with max_uses=1000
- **AND** current usage_count=1000
- **WHEN** attempting to apply promotion
- **THEN** the system SHALL reject with "Promotion limit reached" error
- **AND** a PromotionLimitReached event SHALL be raised

#### Scenario: Per-customer usage limit
- **GIVEN** promotion with max_uses_per_customer=1
- **AND** customer already used promotion
- **WHEN** customer attempts to apply again
- **THEN** the system SHALL reject with "Already used this promotion" error

#### Scenario: Record usage
- **GIVEN** promotion successfully applied to order
- **WHEN** order is confirmed
- **THEN** usage_count SHALL increment
- **AND** customer usage SHALL be recorded

### Requirement: Promotion Evaluation

The system SHALL calculate discount amounts based on promotion type and cart contents.

#### Scenario: Calculate percentage discount
- **GIVEN** 10% promotion on cart subtotal $100
- **WHEN** calculating discount
- **THEN** discount_amount SHALL be $10

#### Scenario: Calculate fixed amount discount
- **GIVEN** $15 off promotion on cart subtotal $100
- **WHEN** calculating discount
- **THEN** discount_amount SHALL be $15

#### Scenario: Fixed amount exceeds subtotal
- **GIVEN** $50 off promotion on cart subtotal $30
- **WHEN** calculating discount
- **THEN** discount_amount SHALL be capped at $30

#### Scenario: Calculate BOGO discount
- **GIVEN** Buy 2 Get 1 Free promotion
- **AND** cart with 5 eligible items at $10 each
- **WHEN** calculating discount
- **THEN** discount_amount SHALL be $10 (1 free item for every 2 purchased)

#### Scenario: Calculate product-specific discount
- **GIVEN** 20% off on product A only
- **AND** cart with product A ($50) and product B ($30)
- **WHEN** calculating discount
- **THEN** discount_amount SHALL be $10 (20% of $50)

### Requirement: Promotion Stacking

The system SHALL support configurable promotion stacking rules.

#### Scenario: Stackable promotions
- **GIVEN** two promotions marked stackable=true
- **WHEN** applying both to cart
- **THEN** both discounts SHALL be applied

#### Scenario: Non-stackable promotion
- **GIVEN** promotion A (stackable=false) already applied
- **WHEN** attempting to apply promotion B
- **THEN** the system SHALL reject with "Cannot combine with existing promotion" error

#### Scenario: Best promotion selection
- **GIVEN** multiple eligible non-stackable promotions
- **WHEN** customer views available promotions
- **THEN** the best value promotion SHALL be highlighted

### Requirement: Promotion Code Validation

The system SHALL validate promotion codes and return eligibility status.

#### Scenario: Validate active promotion code
- **GIVEN** active promotion with code "SAVE10"
- **AND** cart meeting all requirements
- **WHEN** validating code "SAVE10"
- **THEN** response SHALL indicate valid=true with discount preview

#### Scenario: Validate non-existent code
- **GIVEN** no promotion with code "FAKE"
- **WHEN** validating code "FAKE"
- **THEN** response SHALL indicate valid=false with reason "Invalid promotion code"

#### Scenario: Validate expired code
- **GIVEN** expired promotion with code "OLD20"
- **WHEN** validating code "OLD20"
- **THEN** response SHALL indicate valid=false with reason "Promotion has expired"
