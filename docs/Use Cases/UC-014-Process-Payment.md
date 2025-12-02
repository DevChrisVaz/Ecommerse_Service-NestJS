# Use Case: Process Payment

## Use Case ID
UC-014

## Use Case Name
Process Payment

## Actor(s)
- Primary Actor: System
- Secondary Actors: Payment Gateway, Customer, Fraud Detection Service, Financial Institution

## Preconditions
- Valid payment information provided
- Payment gateway is operational
- Order total has been calculated
- Customer has authorized payment
- Network connectivity available

## Postconditions
- Success: Payment authorized/captured, order confirmed
- Failure: Payment declined, order held, customer notified

## Triggers
- Customer submits order at checkout
- Subscription renewal date reached
- Manual payment processing initiated
- Refund processing requested

## Basic Flow (Happy Path)
1. System receives payment request with:
   - Order information
   - Payment method details
   - Customer information
   - Billing address
   - Amount to charge
2. System validates payment data:
   - Card number format (Luhn check)
   - Expiration date validity
   - CVV format
   - Required fields present
3. System performs fraud checks:
   - Velocity checks (frequency)
   - Address verification (AVS)
   - IP geolocation validation
   - Blacklist screening
   - Risk scoring
4. System tokenizes sensitive data:
   - Replaces card number with token
   - Stores token reference
   - Maintains PCI compliance
5. System determines payment flow:
   - Authorization only (BR-PY-006)
   - Authorization and capture
   - Split payment handling (BR-PY-002)
6. System connects to payment gateway
7. System sends transaction request:
   - Merchant credentials
   - Transaction type
   - Amount and currency
   - Tokenized card data
   - Customer details
   - Order reference
8. Payment gateway processes request:
   - Validates merchant account
   - Routes to card network
   - Contacts issuing bank
   - Performs authorization
9. System receives gateway response:
   - Approval/decline status
   - Authorization code
   - Transaction ID
   - Response codes
   - AVS/CVV results
10. For approved transactions:
    - System stores authorization
    - Updates order status
    - Reserves/confirms inventory
    - Generates receipt
11. System sends confirmation:
    - Customer notification
    - Order confirmation email
    - Transaction receipt
12. System logs transaction:
    - Complete audit trail
    - Compliance recording
    - Analytics data

## Alternative Flows

### Alternative Flow 1: Split Payment
- **Condition**: Multiple payment methods used (BR-PY-002)
- **Steps**:
  1. System identifies split payment request
  2. Calculates amount per payment method
  3. Processes first payment method
  4. If successful, processes second
  5. If any fail, reverses successful ones
  6. All must succeed for order completion
  7. Combines transaction records

### Alternative Flow 2: Deferred Payment (B2B)
- **Condition**: NET terms payment (BR-PY-003)
- **Steps**:
  1. System identifies B2B account
  2. Validates NET terms eligibility
  3. Checks credit limit availability
  4. Creates invoice record
  5. Updates credit utilization
  6. Sets payment due date
  7. Order proceeds without immediate payment
  8. Payment tracking initiated

### Alternative Flow 3: Digital Wallet Payment
- **Condition**: PayPal/Apple Pay/Google Pay
- **Steps**:
  1. System redirects to wallet provider
  2. Customer authenticates with provider
  3. Provider returns payment token
  4. System processes token payment
  5. Receives instant confirmation
  6. Simplified checkout completion
  7. Enhanced security via tokenization

### Alternative Flow 4: Stored Payment Method
- **Condition**: Using saved card on file
- **Steps**:
  1. System retrieves stored token
  2. Customer provides CVV only
  3. System validates CVV
  4. Processes using token
  5. Updates last used date
  6. Applies same fraud checks
  7. Faster checkout experience

### Alternative Flow 5: Deposit/Installment Payment
- **Condition**: Partial payment required (BR-PY-004)
- **Steps**:
  1. System calculates deposit amount
  2. Processes initial payment
  3. Creates installment schedule
  4. Stores payment method for future
  5. Sets up automatic charges
  6. Sends payment schedule
  7. Tracks remaining balance

### Alternative Flow 6: Refund Processing
- **Condition**: Refund requested (BR-PY-005)
- **Steps**:
  1. System retrieves original transaction
  2. Validates refund eligibility
  3. Calculates refund amount
  4. Initiates refund via gateway
  5. Gateway processes reversal
  6. Updates transaction records
  7. Notifies customer of refund
  8. Adjusts inventory if applicable

### Alternative Flow 7: 3D Secure Authentication
- **Condition**: Card requires additional verification
- **Steps**:
  1. Gateway requests 3D Secure
  2. System redirects to bank page
  3. Customer enters authentication
  4. Bank validates customer
  5. Returns authentication result
  6. System continues with payment
  7. Liability shift activated

## Exception Flows

### Exception 1: Payment Declined
- **Condition**: Issuing bank declines transaction
- **Steps**:
  1. Gateway returns decline code
  2. System interprets decline reason:
     - Insufficient funds
     - Card expired
     - Fraud suspected
     - Technical issue
  3. System logs decline details
  4. Notifies customer with generic message
  5. Suggests alternative payment
  6. Holds order for retry
  7. May trigger fraud review

### Exception 2: Gateway Timeout
- **Condition**: Payment gateway doesn't respond
- **Steps**:
  1. System waits for timeout period
  2. Attempts retry with backoff
  3. If still failing:
     - Queues for later processing
     - Notifies customer of delay
     - Provides reference number
  4. Manual reconciliation may be needed
  5. Order held pending resolution

### Exception 3: Fraud Detection Triggered
- **Condition**: High-risk indicators detected
- **Steps**:
  1. Fraud score exceeds threshold
  2. System flags for manual review
  3. Payment held (not declined)
  4. Order status: Under Review
  5. Fraud team notified
  6. Customer informed of review
  7. Resolution within 24 hours

### Exception 4: Network Failure
- **Condition**: Network connectivity lost
- **Steps**:
  1. System detects network error
  2. Attempts alternate gateway route
  3. If unavailable:
     - Stores transaction locally
     - Queues for retry
     - Implements store-and-forward
  4. Customer shown temporary error
  5. Retry automatically when restored

### Exception 5: Invalid Card Data
- **Condition**: Card validation fails
- **Steps**:
  1. Pre-authorization validation fails
  2. System identifies specific issue
  3. Returns field-specific error
  4. Customer corrects information
  5. Resubmission allowed
  6. Fraud velocity rules apply
  7. Multiple failures may lock

### Exception 6: Partial Authorization
- **Condition**: Bank authorizes less than requested
- **Steps**:
  1. Bank approves partial amount
  2. System receives partial auth
  3. Customer notified of amount
  4. Options provided:
     - Accept partial and pay difference
     - Decline and try another card
  5. Order adjusted if accepted

## Business Rules
- BR-PY-001: Multiple payment method support
- BR-PY-002: Split payment capabilities
- BR-PY-003: Deferred payment options
- BR-PY-004: Deposit and installment payments
- BR-PY-005: Refund and credit processing
- BR-PY-006: Authorization and capture separation
- PCI DSS compliance mandatory
- No storage of sensitive card data
- CVV never stored
- Refunds cannot exceed original amount
- Authorizations expire after 7 days

## Data Requirements
- Input Data:
  - Payment method type
  - Card/account details
  - Billing address
  - Amount and currency
  - Customer information
  - Order reference
  - CVV code
  - Device fingerprint
- Output Data:
  - Transaction ID
  - Authorization code
  - Approval status
  - Decline reason
  - AVS results
  - CVV results
  - Risk score
  - Gateway response
- Data Validation:
  - Card number validation
  - Expiry date check
  - CVV format check
  - Amount validation
  - Currency validation

## UI/UX Considerations
- Secure payment form
- SSL certificate visible
- Trust badges displayed
- Clear error messages
- Processing animation
- Timeout notifications
- Success confirmation
- Receipt generation
- Mobile optimized
- Auto-format card numbers
- Card type detection
- Accessibility compliant

## Security Considerations
- PCI DSS compliance
- TLS 1.2+ encryption
- Tokenization required
- No client-side storage
- Server-side validation
- Fraud detection rules
- IP whitelist/blacklist
- Rate limiting
- Session security
- Audit logging
- Key rotation
- Secure key storage

## Performance Requirements
- Authorization: <5 seconds
- Fraud check: <2 seconds
- Token generation: <500ms
- Gateway timeout: 30 seconds
- Retry logic: 3 attempts
- Support 1000 concurrent payments
- 99.9% uptime requirement
- Failover gateway support

## Related Use Cases
- UC-007: Guest Checkout
- UC-008: Registered User Checkout
- UC-015: Request Return
- UC-016: Process Refund
- UC-060: Subscription Billing
- UC-061: Handle Payment Failure
- UC-062: Fraud Detection

## Notes
- Consider multiple gateway redundancy
- Implement intelligent retry logic
- Store and forward for resilience
- Regular reconciliation important
- Chargeback handling process needed
- Compliance audits required
- International payments need special handling

## Acceptance Criteria
- [ ] Card payments process successfully
- [ ] Digital wallets integrate properly
- [ ] Split payments work correctly
- [ ] Fraud checks execute
- [ ] AVS verification functions
- [ ] 3D Secure works when required
- [ ] Refunds process correctly
- [ ] NET terms apply for B2B
- [ ] Partial payments supported
- [ ] Decline handling works
- [ ] Retry logic functions
- [ ] Tokenization implemented
- [ ] PCI compliance maintained
- [ ] Audit trail complete
- [ ] Performance requirements met
- [ ] Security standards followed
- [ ] Error messages appropriate