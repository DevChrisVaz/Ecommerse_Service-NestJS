# Subscription Context Capability

## ADDED Requirements

### Requirement: Subscription Aggregate (Event-Sourced)

The system SHALL manage subscriptions as event-sourced aggregates supporting recurring product deliveries and billing.

#### Scenario: Create subscription
- **GIVEN** customer, product variant, and billing cycle configuration
- **WHEN** creating subscription
- **THEN** subscription SHALL be created with status ACTIVE
- **AND** next_billing_date SHALL be calculated
- **AND** a SubscriptionCreated event SHALL be stored

#### Scenario: Reconstruct subscription from events
- **GIVEN** subscription with event history
- **WHEN** loading the subscription
- **THEN** subscription state SHALL be reconstructed from events

### Requirement: Billing Cycles

The system SHALL support configurable billing cycles with various periods.

#### Scenario: Weekly billing cycle
- **GIVEN** subscription with period WEEKLY
- **AND** anchor_date Monday
- **WHEN** calculating next billing date
- **THEN** next_billing_date SHALL be next Monday

#### Scenario: Monthly billing cycle
- **GIVEN** subscription with period MONTHLY
- **AND** anchor_day 15th
- **WHEN** calculating next billing date
- **THEN** next_billing_date SHALL be 15th of next month

#### Scenario: Annual billing cycle
- **GIVEN** subscription with period ANNUAL
- **AND** start_date 2025-03-15
- **WHEN** calculating next billing date
- **THEN** next_billing_date SHALL be 2026-03-15

#### Scenario: Billing on non-existent day
- **GIVEN** subscription anchored to 31st
- **AND** next month has only 30 days
- **WHEN** calculating next billing date
- **THEN** next_billing_date SHALL be 30th (last day of month)

### Requirement: Subscription Items

The system SHALL track subscription items with quantity and price.

#### Scenario: Add item to subscription
- **GIVEN** active subscription
- **WHEN** adding variant with quantity 2
- **THEN** subscription item SHALL be created
- **AND** subscription SHALL recalculate totals

#### Scenario: Update item quantity
- **GIVEN** subscription with item quantity 2
- **WHEN** updating quantity to 5
- **THEN** item quantity SHALL be updated
- **AND** next renewal SHALL reflect new quantity

#### Scenario: Remove item from subscription
- **GIVEN** subscription with multiple items
- **WHEN** removing an item
- **THEN** item SHALL be removed
- **AND** totals SHALL be recalculated

#### Scenario: Remove last item
- **GIVEN** subscription with single item
- **WHEN** attempting to remove item
- **THEN** the system SHALL reject with "Subscription must have at least one item" error

### Requirement: Subscription State Machine

The system SHALL enforce valid subscription state transitions.

#### Scenario: Pause active subscription
- **GIVEN** subscription with status ACTIVE
- **WHEN** pausing subscription
- **THEN** status SHALL change to PAUSED
- **AND** next_billing_date SHALL be cleared
- **AND** a SubscriptionPaused event SHALL be stored

#### Scenario: Resume paused subscription
- **GIVEN** subscription with status PAUSED
- **WHEN** resuming subscription
- **THEN** status SHALL change to ACTIVE
- **AND** next_billing_date SHALL be recalculated
- **AND** a SubscriptionResumed event SHALL be stored

#### Scenario: Cancel subscription
- **GIVEN** subscription with status ACTIVE or PAUSED
- **WHEN** cancelling subscription
- **THEN** status SHALL change to CANCELLED
- **AND** cancellation_reason SHALL be recorded
- **AND** a SubscriptionCancelled event SHALL be stored

#### Scenario: Cancel at period end
- **GIVEN** active subscription
- **WHEN** requesting cancel_at_period_end=true
- **THEN** subscription SHALL remain ACTIVE
- **AND** cancel_at_period_end flag SHALL be set
- **AND** subscription SHALL cancel after next renewal

#### Scenario: Reactivate cancelled subscription
- **GIVEN** subscription cancelled within 30 days
- **WHEN** reactivating
- **THEN** status SHALL change to ACTIVE
- **AND** next_billing_date SHALL be recalculated

#### Scenario: Invalid state transition
- **GIVEN** subscription with status CANCELLED (over 30 days)
- **WHEN** attempting to reactivate
- **THEN** the system SHALL reject with "Cannot reactivate expired subscription" error

### Requirement: Subscription Renewal

The system SHALL automatically process subscription renewals.

#### Scenario: Successful renewal
- **GIVEN** active subscription at billing date
- **WHEN** renewal job processes
- **THEN** payment SHALL be charged
- **AND** order SHALL be created
- **AND** next_billing_date SHALL advance
- **AND** a SubscriptionRenewed event SHALL be stored

#### Scenario: Renewal payment failure
- **GIVEN** active subscription
- **AND** payment method declined
- **WHEN** renewal job processes
- **THEN** subscription status SHALL change to PAST_DUE
- **AND** retry SHALL be scheduled
- **AND** customer SHALL be notified

#### Scenario: Retry failed renewal
- **GIVEN** subscription in PAST_DUE status
- **WHEN** retry is attempted
- **THEN** payment SHALL be attempted again
- **AND** successful payment SHALL restore ACTIVE status

#### Scenario: Max retries exceeded
- **GIVEN** subscription in PAST_DUE status
- **AND** 3 failed retry attempts
- **WHEN** max retries exceeded
- **THEN** subscription status SHALL change to CANCELLED
- **AND** reason SHALL be "payment_failed"

### Requirement: Subscription Pricing

The system SHALL support flexible subscription pricing models.

#### Scenario: Fixed price subscription
- **GIVEN** subscription with fixed_price=$29.99/month
- **WHEN** calculating renewal amount
- **THEN** amount SHALL be $29.99

#### Scenario: Variable price subscription
- **GIVEN** subscription with items
- **WHEN** calculating renewal amount
- **THEN** amount SHALL be sum of current item prices

#### Scenario: Subscription discount
- **GIVEN** subscription with 10% discount
- **WHEN** calculating renewal amount
- **THEN** discount SHALL be applied to calculated total

#### Scenario: Trial period
- **GIVEN** new subscription with trial_days=14
- **WHEN** subscription is created
- **THEN** first billing_date SHALL be 14 days from now
- **AND** status SHALL be TRIALING

#### Scenario: Trial ending
- **GIVEN** subscription in TRIALING status
- **AND** trial period ending
- **WHEN** trial ends
- **THEN** first payment SHALL be processed
- **AND** status SHALL change to ACTIVE

### Requirement: Subscription Management API

The system SHALL expose REST endpoints for subscription management.

#### Scenario: GET /v1/subscriptions returns customer subscriptions
- **GIVEN** authenticated customer with subscriptions
- **WHEN** requesting GET /v1/subscriptions
- **THEN** response SHALL include customer's subscriptions

#### Scenario: POST /v1/subscriptions creates subscription
- **GIVEN** authenticated customer and valid subscription data
- **WHEN** requesting POST /v1/subscriptions
- **THEN** subscription SHALL be created
- **AND** response status SHALL be 201

#### Scenario: POST /v1/subscriptions/{id}/pause pauses subscription
- **GIVEN** active subscription owned by customer
- **WHEN** requesting POST /v1/subscriptions/{id}/pause
- **THEN** subscription SHALL be paused

#### Scenario: POST /v1/subscriptions/{id}/resume resumes subscription
- **GIVEN** paused subscription owned by customer
- **WHEN** requesting POST /v1/subscriptions/{id}/resume
- **THEN** subscription SHALL be resumed

#### Scenario: POST /v1/subscriptions/{id}/cancel cancels subscription
- **GIVEN** subscription owned by customer
- **WHEN** requesting POST /v1/subscriptions/{id}/cancel
- **THEN** subscription SHALL be cancelled
