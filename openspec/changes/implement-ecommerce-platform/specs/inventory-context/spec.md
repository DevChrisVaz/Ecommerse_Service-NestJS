# Inventory Context Capability

## ADDED Requirements

### Requirement: Inventory Item Aggregate

The system SHALL manage inventory levels per variant with support for available, reserved, and total stock tracking.

#### Scenario: Initialize inventory for variant
- **GIVEN** a new product variant
- **WHEN** initializing inventory
- **THEN** inventory item SHALL be created with available_quantity and total_quantity
- **AND** reserved_quantity SHALL be 0

#### Scenario: Query available inventory
- **GIVEN** inventory with total=100, reserved=20
- **WHEN** querying available quantity
- **THEN** available SHALL be calculated as total - reserved = 80

#### Scenario: Adjust stock increase
- **GIVEN** inventory with total=50
- **WHEN** adjusting stock by +30
- **THEN** total_quantity SHALL be 80
- **AND** adjustment_reason and reference SHALL be recorded
- **AND** a StockAdjusted event SHALL be raised

#### Scenario: Adjust stock decrease
- **GIVEN** inventory with total=50, reserved=10
- **WHEN** adjusting stock by -20
- **THEN** total_quantity SHALL be 30
- **AND** available quantity SHALL be 20

#### Scenario: Prevent stock decrease below reserved
- **GIVEN** inventory with total=50, reserved=40
- **WHEN** attempting to adjust stock by -20
- **THEN** the system SHALL reject with "Cannot reduce below reserved quantity" error

### Requirement: Stock Reservation

The system SHALL support temporary stock reservations during checkout with automatic expiration.

#### Scenario: Reserve stock for checkout
- **GIVEN** available inventory of 50 units
- **WHEN** reserving 10 units for checkout
- **THEN** reservation SHALL be created with expiration (15 minutes)
- **AND** reserved_quantity SHALL increase by 10
- **AND** available quantity SHALL be 40
- **AND** a StockReserved event SHALL be raised

#### Scenario: Reserve insufficient stock
- **GIVEN** available inventory of 5 units
- **WHEN** attempting to reserve 10 units
- **THEN** the system SHALL reject with "Insufficient inventory" error

#### Scenario: Concurrent reservation race condition
- **GIVEN** available inventory of 10 units
- **WHEN** two concurrent reservations each request 10 units
- **THEN** exactly one reservation SHALL succeed
- **AND** the other SHALL fail with "Insufficient inventory"

#### Scenario: Confirm reservation (order placed)
- **GIVEN** a reservation for 10 units
- **WHEN** the order is confirmed
- **THEN** the reservation SHALL be confirmed
- **AND** total_quantity SHALL decrease by 10
- **AND** reserved_quantity SHALL decrease by 10
- **AND** a StockConfirmed event SHALL be raised

#### Scenario: Release reservation (checkout abandoned)
- **GIVEN** a reservation for 10 units
- **WHEN** the checkout is abandoned or expires
- **THEN** the reservation SHALL be released
- **AND** reserved_quantity SHALL decrease by 10
- **AND** available quantity SHALL increase by 10
- **AND** a StockReleased event SHALL be raised

#### Scenario: Automatic reservation expiration
- **GIVEN** a reservation past its expiration time
- **WHEN** the expiration job runs
- **THEN** expired reservations SHALL be released automatically

### Requirement: Low Stock Alerts

The system SHALL detect low stock conditions and raise alerts.

#### Scenario: Low stock threshold breach
- **GIVEN** inventory with reorder_point=20
- **AND** available_quantity=25
- **WHEN** available_quantity drops to 15
- **THEN** a LowStockAlert event SHALL be raised
- **AND** alert SHALL include variant_id and current quantity

#### Scenario: Stock restored above threshold
- **GIVEN** inventory in low stock state
- **WHEN** stock is replenished above reorder_point
- **THEN** low stock alert SHALL be cleared

### Requirement: Inventory Tracking

The system SHALL maintain audit trail of all inventory changes.

#### Scenario: Track stock adjustment
- **GIVEN** a stock adjustment
- **WHEN** recording the adjustment
- **THEN** record SHALL include timestamp, quantity_change, reason, reference_id, actor

#### Scenario: Query inventory history
- **GIVEN** variant with inventory history
- **WHEN** querying history
- **THEN** all adjustments SHALL be returned in chronological order

### Requirement: Multi-Location Inventory (Future)

The system SHALL be designed to support future multi-location inventory tracking.

#### Scenario: Single location (default)
- **GIVEN** no location specified
- **WHEN** managing inventory
- **THEN** default location SHALL be used

### Requirement: Inventory Checking Service

The system SHALL provide a service to check availability across multiple variants.

#### Scenario: Check single variant availability
- **GIVEN** variant with available=50
- **WHEN** checking availability for quantity=10
- **THEN** response SHALL indicate available=true with available_quantity=50

#### Scenario: Check multiple variants availability
- **GIVEN** cart items referencing multiple variants
- **WHEN** checking availability for all items
- **THEN** response SHALL indicate availability for each variant
- **AND** any insufficient items SHALL be flagged

#### Scenario: Check availability with requested quantity
- **GIVEN** variant with available=5
- **WHEN** checking availability for quantity=10
- **THEN** response SHALL indicate available=false
- **AND** response SHALL include available_quantity=5
