# Payment Context Capability

## ADDED Requirements

### Requirement: Payment Intent

The system SHALL manage payment intents representing customer payment intentions before actual processing.

#### Scenario: Create payment intent
- **GIVEN** order requiring payment of $99.99 USD
- **WHEN** creating payment intent
- **THEN** payment intent SHALL be created with status REQUIRES_PAYMENT_METHOD
- **AND** client_secret SHALL be generated for frontend use
- **AND** amount and currency SHALL be captured

#### Scenario: Idempotent payment intent creation
- **GIVEN** existing payment intent for order
- **AND** same idempotency key
- **WHEN** creating payment intent again
- **THEN** existing payment intent SHALL be returned
- **AND** no duplicate SHALL be created

### Requirement: Payment Processing

The system SHALL process payments through configurable payment gateway adapters.

#### Scenario: Authorize payment
- **GIVEN** valid payment intent
- **AND** payment method details
- **WHEN** authorizing payment
- **THEN** payment SHALL be authorized with gateway
- **AND** status SHALL change to REQUIRES_CAPTURE
- **AND** a PaymentAuthorized event SHALL be raised

#### Scenario: Capture authorized payment
- **GIVEN** authorized payment
- **WHEN** capturing payment
- **THEN** funds SHALL be captured
- **AND** status SHALL change to SUCCEEDED
- **AND** a PaymentCaptured event SHALL be raised

#### Scenario: Auto-capture payment
- **GIVEN** payment intent with capture_method=automatic
- **WHEN** payment is authorized
- **THEN** payment SHALL be automatically captured

#### Scenario: Payment declined
- **GIVEN** valid payment intent
- **AND** payment method that will be declined
- **WHEN** attempting authorization
- **THEN** status SHALL change to FAILED
- **AND** decline_reason SHALL be captured
- **AND** a PaymentFailed event SHALL be raised

#### Scenario: Cancel payment intent
- **GIVEN** uncaptured payment intent
- **WHEN** cancelling payment
- **THEN** authorization SHALL be voided
- **AND** status SHALL change to CANCELLED

### Requirement: Refunds

The system SHALL support full and partial refunds on captured payments.

#### Scenario: Full refund
- **GIVEN** captured payment of $100
- **WHEN** requesting full refund
- **THEN** refund SHALL be processed for $100
- **AND** a RefundProcessed event SHALL be raised

#### Scenario: Partial refund
- **GIVEN** captured payment of $100
- **WHEN** requesting refund of $30
- **THEN** refund SHALL be processed for $30
- **AND** payment SHALL show refunded_amount=$30

#### Scenario: Multiple partial refunds
- **GIVEN** captured payment of $100
- **AND** existing refund of $30
- **WHEN** requesting additional refund of $40
- **THEN** refund SHALL be processed
- **AND** total refunded_amount SHALL be $70

#### Scenario: Refund exceeds payment
- **GIVEN** captured payment of $100
- **WHEN** requesting refund of $120
- **THEN** the system SHALL reject with "Refund exceeds payment amount" error

### Requirement: Payment Methods (Stored)

The system SHALL support storing tokenized payment methods for returning customers.

#### Scenario: Save payment method
- **GIVEN** customer completing payment
- **AND** save_payment_method=true
- **WHEN** payment succeeds
- **THEN** tokenized payment method SHALL be stored
- **AND** linked to customer_id
- **AND** only last_four and card_brand SHALL be stored

#### Scenario: List saved payment methods
- **GIVEN** customer with saved payment methods
- **WHEN** requesting payment methods
- **THEN** list of tokenized methods SHALL be returned
- **AND** sensitive card details SHALL NOT be included

#### Scenario: Use saved payment method
- **GIVEN** customer with saved payment method
- **WHEN** creating payment intent with saved method token
- **THEN** payment SHALL use stored token
- **AND** no new card details required

#### Scenario: Delete saved payment method
- **GIVEN** customer with saved payment method
- **WHEN** deleting the method
- **THEN** method SHALL be removed from customer
- **AND** gateway token SHALL be deleted

### Requirement: Payment Gateway Adapter

The system SHALL abstract payment gateway operations behind a port interface.

#### Scenario: Gateway timeout
- **GIVEN** payment gateway experiencing slowness
- **WHEN** timeout threshold exceeded
- **THEN** payment SHALL fail with "Gateway timeout" error
- **AND** no duplicate charge SHALL be possible

#### Scenario: Gateway unavailable
- **GIVEN** payment gateway unavailable
- **WHEN** attempting payment
- **THEN** circuit breaker SHALL open
- **AND** subsequent requests SHALL fail fast

### Requirement: Webhook Processing

The system SHALL process payment gateway webhook events for asynchronous updates.

#### Scenario: Payment succeeded webhook
- **GIVEN** webhook event "payment_intent.succeeded"
- **WHEN** processing webhook
- **THEN** payment status SHALL be updated to SUCCEEDED
- **AND** order confirmation SHALL be triggered

#### Scenario: Payment failed webhook
- **GIVEN** webhook event "payment_intent.payment_failed"
- **WHEN** processing webhook
- **THEN** payment status SHALL be updated to FAILED
- **AND** order SHALL NOT be confirmed

#### Scenario: Refund processed webhook
- **GIVEN** webhook event "charge.refunded"
- **WHEN** processing webhook
- **THEN** refund status SHALL be updated
- **AND** order financial_status SHALL reflect refund

#### Scenario: Webhook signature validation
- **GIVEN** incoming webhook
- **WHEN** processing
- **THEN** signature SHALL be validated against secret
- **AND** invalid signatures SHALL be rejected with 400

#### Scenario: Duplicate webhook handling
- **GIVEN** webhook already processed (by event_id)
- **WHEN** same webhook received again
- **THEN** webhook SHALL be acknowledged without reprocessing

### Requirement: PCI Compliance

The system SHALL maintain PCI compliance by never handling raw card data.

#### Scenario: No raw card storage
- **GIVEN** payment processing
- **THEN** raw card numbers SHALL NEVER be stored or logged

#### Scenario: Tokenized data only
- **GIVEN** payment method
- **THEN** only gateway tokens and metadata SHALL be stored
- **AND** tokens SHALL be useless without gateway access
