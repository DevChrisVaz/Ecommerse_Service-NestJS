# Business Rules - Payment Processing Rules

## Document Metadata
- **Document ID**: BR-DOC-007
- **Version**: 1.0
- **Date**: November 19, 2024
- **Related Screens**: MOB-CHK-001, WEB-CHK-001, WEB-ACC-005, ADMIN-ORD-002
- **Related Use Cases**: UC-014, UC-007, UC-008
- **Related Requirements**: BR-PY-001 through BR-PY-006

## Business Rules

### BR-PAY-001: Payment Method Validation

**Description:**
Payment methods must be validated for authenticity, validity, and eligibility before processing.

**Trigger Condition:**
- Payment method entered
- Saved payment selected
- Payment processing initiated
- Method update attempted

**Rule Logic:**
```
Credit/Debit Card Validation:
- Card number: Luhn algorithm check
- Expiration: Must be future date
- CVV: Required for new cards
- Name: Must match account holder
- Address: AVS verification required

Digital Wallet Validation:
- Account linked and authorized
- Sufficient balance (if applicable)
- Two-factor if required
- Currency supported

Bank Account Validation:
- Routing number valid
- Account number format correct
- Micro-deposit verification
- Account ownership verification

Validation Steps:
1. Format validation (client-side)
2. Blacklist check
3. Fraud scoring
4. Authorization attempt
5. 3D Secure if required
```

**Examples:**
- Example 1: Card expires this month → Rejected, update required
- Example 2: CVV incorrect → Payment fails validation
- Example 3: Address mismatch → Additional verification required

**Affected Screens:**
- Payment method entry forms
- Saved payment selection
- Checkout payment step
- Account payment management

**Validation Requirements:**
- PCI compliance mandatory
- Real-time validation
- Secure transmission
- No storage of sensitive data

**Error Handling:**
- Error condition: Invalid payment method
- Error message: "Please check your payment information and try again"

**Exceptions:**
- Corporate cards may skip some validation
- Stored payments skip re-validation
- Test mode accepts test cards

**Business Rationale:**
Reduces payment failures, prevents fraud, ensures compliance, improves success rates.

---

### BR-PAY-002: Payment Authorization and Capture

**Description:**
Payments follow a two-step process of authorization and capture with specific timing rules.

**Trigger Condition:**
- Order submitted
- Payment initiated
- Fulfillment ready
- Refund requested

**Rule Logic:**
```
Authorization Flow:
1. Pre-authorize amount + 10% buffer
2. Hold funds on customer account
3. Authorization valid for:
   - Standard: 7 days
   - Hotels/Rental: 30 days
   - B2B: Until invoice
4. Capture on shipment (physical)
5. Capture immediately (digital)

Capture Rules:
IF order_type = "PHYSICAL" THEN
  Capture on shipment
ELSE IF order_type = "DIGITAL" THEN
  Capture immediately
ELSE IF order_type = "SERVICE" THEN
  Capture on service delivery
ELSE IF order_type = "SUBSCRIPTION" THEN
  Capture on billing cycle
END IF

Partial Capture:
- Allowed for partial shipments
- Sum of captures <= authorization
- Remaining auth released after final capture

Authorization Expiry:
- Auto-void if not captured in time
- Customer notified of expiry
- New authorization required
```

**Examples:**
- Example 1: $100 order → Authorize $110 → Ship → Capture $100
- Example 2: Partial ship $60 of $100 → Capture $60 → Ship rest → Capture $40
- Example 3: Auth expires after 7 days → Void → Need new payment

**Affected Screens:**
- Payment processing
- Order management
- Fulfillment systems
- Refund processing

**Validation Requirements:**
- Authorization amount correct
- Capture <= authorization
- Track authorization status
- Handle expiry properly

**Error Handling:**
- Error condition: Authorization expired
- Error message: "Payment authorization expired. Please update payment method."

**Exceptions:**
- High-risk orders may capture immediately
- International may have different windows
- B2B NET terms skip authorization

**Business Rationale:**
Ensures funds available, reduces chargebacks, complies with card rules, manages cash flow.

---

### BR-PAY-003: Payment Retry Logic

**Description:**
Failed payments are retried systematically with specific rules and limits.

**Trigger Condition:**
- Payment failure
- Insufficient funds
- Technical error
- Subscription renewal

**Rule Logic:**
```
Retry Schedule:
Attempt 1: Immediate
Attempt 2: After 24 hours
Attempt 3: After 3 days
Attempt 4: After 5 days
Attempt 5: After 7 days
Final: Cancel/Suspend order

Retry Rules by Failure Type:
- Insufficient funds: Full retry schedule
- Invalid card: No retry, request update
- Fraud block: No retry
- Technical error: Immediate retry (3x)
- Expired card: Request update first

Subscription Retries:
- More aggressive: Daily for 5 days
- Then every 3 days for 2 weeks
- Suspend service after 3 failures
- Cancel after 30 days

Smart Retry Features:
- Time retry for payday (1st, 15th)
- Try different payment method if available
- Reduce amount if partial payment allowed
- Send reminder before retry
```

**Examples:**
- Example 1: NSF on Monday → Retry Tuesday → Success
- Example 2: Subscription fails → Daily retries → Suspended after 3
- Example 3: Technical error → Immediate retry → Success

**Affected Screens:**
- Payment failure notices
- Retry status display
- Account notifications
- Admin payment dashboard

**Validation Requirements:**
- Track retry attempts
- Respect retry limits
- Update customer on status
- Log all attempts

**Error Handling:**
- Error condition: Max retries exceeded
- Error message: "Payment could not be processed. Please update payment method."

**Exceptions:**
- VIP customers extended retries
- High-value orders manual review
- B2B different retry schedule

**Business Rationale:**
Recovers failed payments, reduces involuntary churn, manages payment costs, improves success rates.

---

### BR-PAY-004: Refund Processing Rules

**Description:**
Refunds are processed according to specific rules based on payment method and order status.

**Trigger Condition:**
- Return approved
- Cancellation processed
- Overcharge detected
- Customer service override

**Rule Logic:**
```
Refund Timing:
- Credit cards: 3-5 business days
- Debit cards: 5-7 business days
- PayPal: Immediate
- Bank transfer: 5-10 business days
- Store credit: Immediate
- Gift cards: No refunds (store credit only)

Refund Calculation:
Full Refund = Product Price + Tax + Shipping (if faulty)
Partial Refund = Product Price + Tax - Restocking Fee
Store Credit = Full Refund Amount + 10% bonus (optional)

Refund Rules:
IF payment_age > 180 days THEN
  Store credit only
ELSE IF partial_return THEN
  Refund proportional amount
ELSE IF customer_fault THEN
  May apply restocking fee (15%)
ELSE IF merchant_error THEN
  Full refund + shipping
END IF

Refund Methods:
- Original payment method (default)
- Store credit (if requested/required)
- Different card (with verification)
- Check (for large amounts)
- Bank transfer (international)
```

**Examples:**
- Example 1: $100 purchase returned → $100 refunded to card
- Example 2: Partial return of $50 from $150 order → $50 refunded
- Example 3: 200-day old purchase → Store credit only

**Affected Screens:**
- Return processing
- Refund confirmation
- Account credits display
- Admin refund tools

**Validation Requirements:**
- Calculate refund correctly
- Verify refund eligibility
- Process to correct method
- Track refund status

**Error Handling:**
- Error condition: Refund failed
- Error message: "Refund processing failed. Will retry in 24 hours."

**Exceptions:**
- Subscription refunds prorated
- Digital products generally non-refundable
- Custom products no refund

**Business Rationale:**
Maintains customer satisfaction, complies with regulations, manages cash flow, prevents refund fraud.

---

### BR-PAY-005: Split Payment Processing

**Description:**
Orders can be paid using multiple payment methods with specific combination rules.

**Trigger Condition:**
- Multiple payment selected
- Gift card + other payment
- Store credit + payment
- Deposit + balance

**Rule Logic:**
```
Allowed Combinations:
- Gift card + Credit card
- Store credit + Any payment
- Multiple gift cards (max 5)
- Deposit + Final payment
- Points + Cash payment
- NOT: Multiple credit cards

Split Payment Order:
1. Store credit (if any)
2. Gift cards (if any)
3. Loyalty points (if used)
4. Primary payment method

Split Rules:
- Apply fixed amounts first (gift cards)
- Then percentage splits
- Primary payment covers remainder
- Each payment must be >= $1
- Total must equal order amount

Authorization:
- Each payment authorized separately
- If any fails, all reversed
- Capture in same order as auth
```

**Examples:**
- Example 1: $100 order, $25 gift card + $75 credit card
- Example 2: $200 order, $50 store credit + $30 gift + $120 card
- Example 3: One payment fails → All reversed, start over

**Affected Screens:**
- Payment selection page
- Split payment interface
- Order summary
- Payment confirmation

**Validation Requirements:**
- Sum equals order total
- Each payment valid
- Process in correct order
- Handle failures atomically

**Error Handling:**
- Error condition: Partial payment failure
- Error message: "One payment method failed. Please try again."

**Exceptions:**
- B2B single payment only
- Subscriptions single payment only
- Some promotions restrict splits

**Business Rationale:**
Increases conversion, uses gift card liability, provides flexibility, competitive feature.

---

### BR-PAY-006: Payment Security and Fraud Prevention

**Description:**
All payments are subject to security checks and fraud prevention measures.

**Trigger Condition:**
- Payment submitted
- High-risk indicators
- New customer
- Unusual pattern

**Rule Logic:**
```
Fraud Scoring Factors:
- New customer: +10 points
- Rush shipping: +15 points
- Different bill/ship: +20 points
- High value (>$500): +25 points
- Multiple cards tried: +30 points
- Known fraud email: +50 points
- Proxy/VPN detected: +35 points

Action Thresholds:
0-30: Auto-approve
31-60: Additional verification (CVV, AVS)
61-80: Manual review required
81+: Auto-decline

3D Secure Rules:
- Required for EU customers
- Triggered for high-risk scores
- Applied to first-time customers
- Used for high-value orders

Velocity Checks:
- Max 5 orders per day
- Max $5000 per day
- Max 3 payment methods per day
- Max 10 failed attempts per day
```

**Examples:**
- Example 1: Score 75 → Manual review required
- Example 2: EU customer → 3D Secure mandatory
- Example 3: 6th order today → Blocked by velocity check

**Affected Screens:**
- 3D Secure authentication
- Verification requests
- Order holds
- Fraud review queue

**Validation Requirements:**
- Real-time scoring
- Accurate data collection
- Secure verification methods
- Comprehensive logging

**Error Handling:**
- Error condition: High fraud risk
- Error message: "Additional verification required for security"

**Exceptions:**
- Whitelisted customers bypass
- B2B accounts different rules
- Repeat customers lower thresholds

**Business Rationale:**
Prevents fraud losses, reduces chargebacks, maintains payment compliance, protects customers.

---

### BR-PAY-007: B2B Payment Terms

**Description:**
Business accounts can purchase using payment terms instead of immediate payment.

**Trigger Condition:**
- B2B checkout
- NET terms selected
- Invoice generated
- Payment due

**Rule Logic:**
```
Payment Terms Types:
- NET 0: Due immediately
- NET 15: Due in 15 days
- NET 30: Due in 30 days (standard)
- NET 45: Due in 45 days
- NET 60: Due in 60 days
- 2/10 NET 30: 2% discount if paid in 10 days
- EOM: End of month
- COD: Cash on delivery

Terms Eligibility:
IF customer.credit_approved THEN
  IF order_total <= credit_limit THEN
    Allow NET terms
  ELSE
    Require partial prepayment
  END IF
ELSE
  Require credit application
END IF

Late Payment Actions:
1-15 days: Email reminder
16-30 days: Phone call + email
31-45 days: Credit hold warning
46-60 days: Account suspended
61+ days: Collections process
```

**Examples:**
- Example 1: NET 30 terms, order ships today → Payment due in 30 days
- Example 2: 2/10 NET 30, paid day 8 → 2% discount applied
- Example 3: 35 days late → Account on credit hold

**Affected Screens:**
- B2B checkout
- Invoice display
- Payment portal
- Account statements

**Validation Requirements:**
- Credit limit checking
- Terms compliance
- Due date calculation
- Aging tracking

**Error Handling:**
- Error condition: Credit limit exceeded
- Error message: "Order exceeds available credit. Contact your account manager."

**Exceptions:**
- First orders may require prepayment
- Strategic accounts custom terms
- Government NET 45 standard

**Business Rationale:**
Enables B2B sales, industry standard practice, competitive requirement, builds relationships.

---

### BR-PAY-008: Subscription Payment Management

**Description:**
Recurring payments for subscriptions follow specific processing rules.

**Trigger Condition:**
- Subscription renewal date
- Payment method update
- Subscription modification
- Failed payment

**Rule Logic:**
```
Subscription Billing:
- Process 3 days before due date
- Use stored payment token
- Apply current price (unless locked)
- Send receipt immediately

Payment Update Rules:
- Can update anytime
- Verify new payment method
- Update affects next billing
- Keep previous as backup

Failed Payment Handling:
- Retry per BR-PAY-003
- Service continues 3 days (grace)
- Suspend after 3 failures
- Cancel after 30 days suspended
- Reactivation requires payment

Proration Rules:
Upgrade: Charge difference immediately
Downgrade: Credit applied next cycle
Cancellation: No refund (unless annual)
Pause: Extends next billing date
```

**Examples:**
- Example 1: Monthly due 15th → Process payment on 12th
- Example 2: Upgrade mid-cycle → Prorated charge today
- Example 3: Payment fails 3 times → Subscription suspended

**Affected Screens:**
- Subscription management
- Payment update forms
- Billing history
- Renewal notifications

**Validation Requirements:**
- Valid payment on file
- Subscription active
- Price calculation correct
- Retry schedule followed

**Error Handling:**
- Error condition: No valid payment method
- Error message: "Please update payment to continue subscription"

**Exceptions:**
- Annual payments different rules
- Trial periods special handling
- Gift subscriptions paid upfront

**Business Rationale:**
Ensures continuous service, reduces involuntary churn, predictable revenue, customer convenience.

---

### BR-PAY-009: Payment Reconciliation

**Description:**
All payments must be reconciled with orders and properly accounted for.

**Trigger Condition:**
- Payment received
- Daily reconciliation
- Month-end closing
- Dispute filed

**Rule Logic:**
```
Reconciliation Process:
1. Match payment to order
2. Verify amount correct
3. Allocate to GL accounts
4. Handle discrepancies
5. Generate reports

Matching Rules:
- Order number required
- Amount must match (±$0.01)
- Currency must match
- Date within range
- Customer must match

Discrepancy Handling:
Overpayment: Create customer credit
Underpayment: Request additional
Unmatched: Hold for investigation
Duplicate: Refund duplicate
Chargeback: Dispute process

Accounting Allocation:
- Product revenue: By category
- Tax collected: By jurisdiction
- Shipping revenue: Separate
- Discounts: Contra revenue
- Refunds: Negative revenue
```

**Examples:**
- Example 1: Payment $100.00, Order $99.99 → Matched (rounding)
- Example 2: Payment no order number → Manual investigation
- Example 3: Chargeback received → Dispute process initiated

**Affected Screens:**
- Reconciliation dashboard
- Payment reports
- Dispute management
- Financial reports

**Validation Requirements:**
- Daily reconciliation
- Audit trail complete
- Discrepancies flagged
- Reports accurate

**Error Handling:**
- Error condition: Cannot match payment
- Error message: Internal alert to finance team

**Exceptions:**
- Test payments excluded
- Refunds negative entries
- Adjustments with approval

**Business Rationale:**
Financial accuracy, audit compliance, fraud detection, operational efficiency.

---

### BR-PAY-010: International Payment Processing

**Description:**
International payments require special handling for currency, regulations, and methods.

**Trigger Condition:**
- International customer
- Foreign currency
- Cross-border transaction
- Multi-currency checkout

**Rule Logic:**
```
Currency Handling:
- Display in local currency
- Process in merchant currency
- Apply exchange rate + margin (2.5%)
- Lock rate at checkout
- Show both currencies

Payment Methods by Region:
- US/Canada: Cards, PayPal
- Europe: Cards, SEPA, local wallets
- Asia: Cards, Alipay, WeChat Pay
- LatAm: Cards, local methods, installments
- Africa: Mobile money, cards

Compliance Requirements:
- EU: PSD2/SCA compliance
- UK: Similar to EU
- Australia: GST included
- Canada: Multi-tax display
- India: GST registration

Additional Fees:
- Cross-border fee: 1-3%
- Currency conversion: 2.5%
- International processing: $0.20
- May show separately
```

**Examples:**
- Example 1: UK customer pays in GBP → Converted to USD for merchant
- Example 2: EU payment → 3D Secure required
- Example 3: Japanese customer → Shows ¥ price, processes in USD

**Affected Screens:**
- Currency selector
- International checkout
- Payment method selection
- Order confirmation

**Validation Requirements:**
- Accurate exchange rates
- Compliance checking
- Method availability
- Fee transparency

**Error Handling:**
- Error condition: Payment method not available
- Error message: "This payment method is not available in your region"

**Exceptions:**
- B2B may have fixed rates
- Some countries restricted
- Military bases use USD

**Business Rationale:**
Enables global sales, local payment preferences, regulatory compliance, competitive in international markets.

---

## Cross-Functional Payment Rules

### PCI Compliance Requirements
- No storage of card numbers
- No storage of CVV ever
- Tokenization required
- Secure transmission only
- Regular security audits
- Access logging required

### Payment Processing Order
1. Validate payment method
2. Fraud check
3. 3D Secure if required
4. Authorization
5. Order confirmation
6. Capture on fulfillment
7. Reconciliation

### Payment Integration Points
- Payment gateway (primary)
- Fraud detection service
- 3D Secure provider
- Tokenization service
- Alternative payment methods
- Accounting system
- Reconciliation tools

### Audit Requirements
All payment events logged:
- Transaction attempts
- Success/failure reasons
- Amount and currency
- Customer information
- IP address and location
- Timestamp

---

**Document Version**: 1.0
**Last Updated**: November 19, 2024
**Next Review**: Q1 2025
**Owner**: Payments Team