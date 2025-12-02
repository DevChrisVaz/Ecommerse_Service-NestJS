# Pricing Context Capability

## ADDED Requirements

### Requirement: Price List Aggregate

The system SHALL manage prices through price lists with support for base, customer segment, contract, and promotional pricing types.

#### Scenario: Create base price list
- **GIVEN** valid price list details with type BASE
- **WHEN** creating the price list
- **THEN** price list SHALL be created with currency and validity dates
- **AND** priority SHALL be set to lowest (1)

#### Scenario: Create segment price list
- **GIVEN** customer segment "premium"
- **WHEN** creating price list with type SEGMENT for "premium"
- **THEN** price list SHALL be created with segment association
- **AND** priority SHALL be higher than BASE (2)

#### Scenario: Create contract price list
- **GIVEN** B2B customer contract
- **WHEN** creating price list with type CONTRACT for customer
- **THEN** price list SHALL be created linked to customer_id
- **AND** priority SHALL be highest (4)

#### Scenario: Create promotional price list
- **GIVEN** a promotion campaign
- **WHEN** creating price list with type PROMOTIONAL
- **THEN** price list SHALL be created with validity dates
- **AND** priority SHALL be 3

### Requirement: Price Entry Management

The system SHALL support price entries with quantity-based tiers within price lists.

#### Scenario: Add price entry for variant
- **GIVEN** an existing price list
- **WHEN** adding price entry for variant with price $49.99
- **THEN** price entry SHALL be created with default quantity range (1-∞)

#### Scenario: Add tiered price entry
- **GIVEN** an existing price list
- **WHEN** adding price entries:
  - Quantity 1-9: $10.00
  - Quantity 10-99: $9.00
  - Quantity 100+: $8.00
- **THEN** all entries SHALL be created with non-overlapping ranges

#### Scenario: Overlapping quantity ranges
- **GIVEN** price entry for quantity 1-50
- **WHEN** attempting to add entry for quantity 25-100
- **THEN** the system SHALL reject with "Overlapping quantity ranges" error

#### Scenario: Update price entry
- **GIVEN** an existing price entry
- **WHEN** updating the price
- **THEN** price SHALL be updated
- **AND** a PriceUpdated event SHALL be raised

### Requirement: Price Resolution

The system SHALL resolve the applicable price for a variant based on customer context and quantity.

#### Scenario: Resolve base price
- **GIVEN** variant with BASE price $50
- **AND** no customer context
- **WHEN** resolving price
- **THEN** base price $50 SHALL be returned

#### Scenario: Resolve segment price
- **GIVEN** variant with BASE price $50 and SEGMENT price $45 for "premium"
- **AND** customer in "premium" segment
- **WHEN** resolving price
- **THEN** segment price $45 SHALL be returned (higher priority)

#### Scenario: Resolve contract price
- **GIVEN** variant with SEGMENT price $45 and CONTRACT price $40 for customer
- **AND** the specific customer
- **WHEN** resolving price
- **THEN** contract price $40 SHALL be returned (highest priority)

#### Scenario: Resolve quantity-based price
- **GIVEN** tiered pricing: 1-9=$10, 10-99=$9, 100+=$8
- **AND** quantity 50
- **WHEN** resolving price
- **THEN** $9.00 SHALL be returned

#### Scenario: Resolve price outside validity
- **GIVEN** promotional price valid until yesterday
- **WHEN** resolving price today
- **THEN** promotional price SHALL be ignored
- **AND** next applicable price SHALL be returned

#### Scenario: No price found
- **GIVEN** variant with no price entries
- **WHEN** resolving price
- **THEN** the system SHALL return null or error indicating no price

### Requirement: Price Caching

The system SHALL cache resolved prices to minimize database queries.

#### Scenario: Cache price resolution
- **GIVEN** resolved price for variant/customer/quantity combination
- **WHEN** the same resolution is requested again
- **THEN** cached result SHALL be returned
- **AND** no database query SHALL be executed

#### Scenario: Invalidate cache on price change
- **GIVEN** cached price for variant
- **WHEN** the price entry is updated
- **THEN** related cache entries SHALL be invalidated

#### Scenario: Cache expiration
- **GIVEN** cached price
- **WHEN** cache TTL expires (15 minutes)
- **THEN** next resolution SHALL query database
- **AND** result SHALL be re-cached

### Requirement: Currency Support

The system SHALL support multiple currencies with price lists defined per currency.

#### Scenario: Price list currency
- **GIVEN** price list with currency USD
- **WHEN** adding price entries
- **THEN** all prices SHALL be stored in USD

#### Scenario: Resolve price in requested currency
- **GIVEN** price lists in USD and EUR
- **AND** customer requesting EUR
- **WHEN** resolving price
- **THEN** EUR price list SHALL be used if available

#### Scenario: No price in requested currency
- **GIVEN** only USD price list
- **AND** customer requesting EUR
- **WHEN** resolving price
- **THEN** the system SHALL return null or USD price with currency indicator

### Requirement: Compare-At Pricing

The system SHALL support compare-at (original) prices for displaying discounts.

#### Scenario: Set compare-at price
- **GIVEN** a variant with sale price $40
- **WHEN** setting compare_at_price to $50
- **THEN** both prices SHALL be stored
- **AND** discount percentage (20%) SHALL be calculable

#### Scenario: Compare-at validation
- **GIVEN** a variant with price $50
- **WHEN** setting compare_at_price to $40 (lower than current)
- **THEN** the system SHALL reject with "Compare-at price must exceed current price" error
