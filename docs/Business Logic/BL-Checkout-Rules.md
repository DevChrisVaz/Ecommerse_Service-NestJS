# Business Rules - Checkout Rules & Validation

## Document Metadata
- **Document ID**: BR-DOC-005
- **Version**: 1.0
- **Date**: November 19, 2024
- **Related Screens**: MOB-CHK-001, MOB-CHK-002, WEB-CHK-001, WEB-CHK-002
- **Related Use Cases**: UC-007, UC-008, UC-014, UC-018, UC-019
- **Related Requirements**: BR-CO-001 through BR-CO-006, BR-SC-001 through BR-SC-006

## Business Rules

### BR-CHK-001: Checkout Flow Determination

**Description:**
The checkout flow adapts based on cart contents, customer type, and business rules.

**Trigger Condition:**
- Customer initiates checkout
- Cart contents evaluated
- Customer type identified

**Rule Logic:**
```
Flow Selection:
IF guest_customer AND guest_checkout_enabled THEN
  IF cart_has_subscriptions THEN require_registration
  ELSE IF cart_has_age_restricted THEN require_age_verification
  ELSE use_guest_flow
ELSE IF B2B_customer THEN
  IF approval_required THEN use_approval_flow
  ELSE IF PO_creation THEN use_PO_flow
  ELSE use_B2B_direct_flow
ELSE IF registered_customer THEN
  IF saved_payment_exists THEN use_express_checkout
  ELSE use_standard_flow

Step Requirements:
1. Cart validation (always)
2. Customer information (if guest)
3. Shipping address (if physical items)
4. Billing address (always)
5. Delivery method (if applicable)
6. Payment method (always)
7. Order review (always)
8. Terms acceptance (if required)
```

**Examples:**
- Example 1: Guest with physical items → Guest flow with shipping
- Example 2: B2B customer, $10K order → Approval workflow triggered
- Example 3: Digital only purchase → Skip shipping address

**Affected Screens:**
- Checkout screens - Dynamic step display
- Cart - Checkout button behavior
- Order review - Conditional sections

**Validation Requirements:**
- Validate cart before checkout
- Check customer permissions
- Verify checkout configuration
- Ensure all required steps completed

**Error Handling:**
- Error condition: Invalid checkout state
- Error message: "Please complete all required information"

**Exceptions:**
- Admin orders can skip validation
- Reorders may use saved information
- Phone orders have different flow

**Business Rationale:**
Optimizes conversion by minimizing steps, ensures compliance with requirements, provides appropriate experience per customer type.

---

### BR-CHK-002: Address Validation Rules

**Description:**
Shipping and billing addresses must be validated for accuracy and deliverability.

**Trigger Condition:**
- Address entered or modified
- Proceeding to next checkout step
- Address selected from saved addresses

**Rule Logic:**
```
Validation Steps:
1. Format Validation:
   - Required fields present
   - Valid country/state/postal code format
   - No special characters in critical fields

2. Deliverability Check:
   - IF physical_products THEN validate_shipping_address
   - Check against address validation service
   - Suggest corrections for typos
   - Verify PO Box eligibility

3. Restrictions:
   - IF hazmat_items AND PO_Box THEN reject
   - IF international AND restricted_country THEN reject
   - IF military_address THEN verify APO/FPO format
   - IF different_billing THEN validate both addresses

4. Fraud Checks:
   - Compare billing to card address (AVS)
   - Check shipping distance from billing
   - Validate against known fraud addresses
```

**Examples:**
- Example 1: "123 Main St" → Suggests "123 Main Street, Apt 2B"
- Example 2: Battery shipping to PO Box → Rejected
- Example 3: Billing/shipping 3000 miles apart → Fraud review triggered

**Affected Screens:**
- Checkout address forms
- Address book management
- Order review page

**Validation Requirements:**
- Real-time validation as typing
- Clear error messages
- Suggestion UI for corrections
- Support international formats

**Error Handling:**
- Error condition: Invalid address
- Error message: "Please enter a valid delivery address"

**Exceptions:**
- Digital products skip shipping validation
- In-store pickup uses store address
- Some B2B addresses pre-validated

**Business Rationale:**
Reduces delivery failures, prevents fraud, ensures compliance with shipping restrictions, improves customer experience.

---

### BR-CHK-003: Payment Method Eligibility

**Description:**
Available payment methods depend on order characteristics and customer profile.

**Trigger Condition:**
- Payment step reached
- Order total calculated
- Customer type identified

**Rule Logic:**
```
Payment Method Availability:
IF order_total < $10 THEN exclude_amex (high fees)
IF order_total > $3000 THEN require_verified_payment
IF B2B_customer THEN
  IF has_credit_terms THEN show_net_terms_option
  IF PO_approved THEN allow_PO_payment
  ELSE standard_B2B_payments
IF subscription_order THEN require_saved_payment_method
IF international_order THEN
  Show country-specific payment methods
  Exclude domestic-only options
IF high_risk_order THEN
  Exclude certain payment types
  Require additional verification

Supported Methods:
- Credit/Debit Cards (Visa, MC, Amex, Discover)
- Digital Wallets (PayPal, Apple Pay, Google Pay)
- BNPL (Buy Now Pay Later - Klarna, Affirm)
- Bank Transfer (B2B only)
- NET Terms (approved B2B)
- Cryptocurrency (if enabled)
- Gift Cards
- Store Credit
```

**Examples:**
- Example 1: $5 order → No Amex option shown
- Example 2: B2B with NET30 terms → Can select invoice payment
- Example 3: German customer → Shows SEPA, Giropay options

**Affected Screens:**
- Payment method selection
- Payment form display
- Order review

**Validation Requirements:**
- Check payment processor availability
- Validate method against order type
- Verify customer eligibility
- Confirm currency support

**Error Handling:**
- Error condition: No valid payment methods
- Error message: "No payment methods available for this order type"

**Exceptions:**
- Customer service can override restrictions
- Test mode shows all methods
- VIP customers may have special options

**Business Rationale:**
Optimizes payment costs, reduces fraud risk, provides localized experience, ensures payment success rates.

---

### BR-CHK-004: Order Total Validation

**Description:**
Final order total must be validated including all components before payment.

**Trigger Condition:**
- Before payment authorization
- Order review page load
- Any order modification

**Rule Logic:**
```
Total Calculation:
1. Subtotal = Sum of (item_price × quantity)
2. Discounts = Applied promotions + loyalty discounts
3. Subtotal_after_discounts = Subtotal - Discounts
4. Shipping = Calculate based on method and destination
5. Taxes = Calculate based on jurisdiction
6. Order_Total = Subtotal_after_discounts + Shipping + Taxes

Validation Rules:
- IF total < minimum_order_value THEN show_minimum_requirement
- IF total > maximum_order_value THEN require_special_handling
- IF total_changed > 10% since cart THEN highlight_changes
- IF negative_total THEN prevent_checkout
- IF currency_mismatch THEN recalculate_all

Minimum Order Values:
- Standard customers: $10
- B2B customers: $100
- International orders: $50
- Subscription orders: $5
```

**Examples:**
- Example 1: Cart $100, shipping $10, tax $8 → Total $118
- Example 2: Order $8 → Show "Minimum order $10"
- Example 3: After address, tax changes total by 15% → Highlight change

**Affected Screens:**
- Order review page
- Payment page
- Confirmation page

**Validation Requirements:**
- Recalculate on any change
- Show breakdown clearly
- Validate against limits
- Lock total during payment

**Error Handling:**
- Error condition: Calculation error
- Error message: "Unable to calculate total. Please try again."

**Exceptions:**
- Free orders allowed with approval
- B2B may have different minimums
- Samples/replacements bypass minimums

**Business Rationale:**
Ensures profitability per transaction, prevents calculation errors, maintains transparency, reduces disputes.

---

### BR-CHK-005: Inventory Final Check

**Description:**
Final inventory verification before order submission to prevent overselling.

**Trigger Condition:**
- Payment initiation
- Order submission
- Return from payment gateway

**Rule Logic:**
```
Inventory Verification:
FOR each item in cart:
  IF physical_product THEN
    IF available_inventory < requested_quantity THEN
      IF partial_fulfillment_allowed THEN
        Offer available quantity
      ELSE
        Remove item from order
    END IF
  ELSE IF digital_product THEN
    Check license availability
  ELSE IF service_product THEN
    Verify time slot still available
  END IF
END FOR

Actions on Inventory Issues:
- IF any_items_unavailable THEN
  Return to cart
  Show what changed
  Require confirmation
- IF all_items_removed THEN
  Cancel checkout
  Return to cart
- IF price_changed THEN
  Show new total
  Require confirmation
```

**Examples:**
- Example 1: 2 items requested, 1 available → Offer to proceed with 1
- Example 2: Service slot taken → Return to select new time
- Example 3: All items available → Proceed to payment

**Affected Screens:**
- Payment page
- Order review
- Cart (on return)

**Validation Requirements:**
- Real-time inventory check
- Lock inventory during payment
- Release on timeout/cancel
- Clear messaging on changes

**Error Handling:**
- Error condition: Item no longer available
- Error message: "[Item] is no longer available in requested quantity"

**Exceptions:**
- Pre-orders skip availability check
- Backorder items if enabled
- B2B may have reserved inventory

**Business Rationale:**
Prevents overselling and customer disappointment, maintains inventory accuracy, ensures fulfillment capability.

---

### BR-CHK-006: Terms and Conditions Acceptance

**Description:**
Certain orders require explicit acceptance of terms and conditions.

**Trigger Condition:**
- Order contains restricted items
- First order from customer
- B2B purchase order
- Subscription service

**Rule Logic:**
```
Terms Requirements:
IF subscription_product THEN require_subscription_terms
IF age_restricted_product THEN require_age_verification
IF hazmat_product THEN require_shipping_acknowledgment
IF B2B_order THEN require_purchase_terms
IF international_order THEN require_customs_acknowledgment
IF digital_product THEN require_license_agreement
IF high_value_order (>$1000) THEN require_terms_acceptance

Acceptance Methods:
- Checkbox with "I agree to terms and conditions"
- Electronic signature for B2B
- Age verification for restricted items
- SMS confirmation for high-value

Storage Requirements:
- Log IP address
- Timestamp of acceptance
- Version of terms accepted
- Method of acceptance
```

**Examples:**
- Example 1: Alcohol purchase → Age verification required
- Example 2: Software license → EULA acceptance required
- Example 3: B2B $5000 order → Electronic signature required

**Affected Screens:**
- Order review page
- Terms modal/page
- Confirmation page

**Validation Requirements:**
- Cannot proceed without acceptance
- Must show full terms
- Log acceptance details
- Version control on terms

**Error Handling:**
- Error condition: Terms not accepted
- Error message: "You must accept the terms and conditions to continue"

**Exceptions:**
- Returning customers may not need to re-accept
- Admin orders can bypass
- Some regions have different requirements

**Business Rationale:**
Legal compliance and liability protection, age-appropriate sales, clear customer agreement, dispute resolution support.

---

### BR-CHK-007: Fraud Detection Rules

**Description:**
Orders are screened for fraud indicators during checkout.

**Trigger Condition:**
- Order submission
- Payment processing
- High-risk indicators detected

**Rule Logic:**
```
Risk Scoring:
Base Score = 0
IF first_time_customer THEN score += 10
IF shipping != billing address THEN score += 15
IF high_value_order (>$500) THEN score += 20
IF rush_shipping THEN score += 10
IF multiple_payment_failures THEN score += 30
IF known_fraud_email_pattern THEN score += 40
IF IP_location != billing_country THEN score += 25
IF multiple_orders_same_day THEN score += 20

Actions Based on Score:
- Score < 30: Auto-approve
- Score 30-60: Additional verification (CVV, AVS)
- Score 60-80: Manual review required
- Score > 80: Auto-decline

Additional Checks:
- Velocity checks (orders per hour/day)
- Device fingerprinting
- Email verification
- Phone verification for high-value
```

**Examples:**
- Example 1: New customer, different addresses, $600 → Score 45, extra verification
- Example 2: Known customer, same address, $50 → Score 0, auto-approve
- Example 3: Suspicious email, foreign IP, rush → Score 85, declined

**Affected Screens:**
- Payment processing
- Verification screens
- Order confirmation

**Validation Requirements:**
- Real-time scoring
- Clear decline reasons
- Appeal process available
- Log all checks performed

**Error Handling:**
- Error condition: High fraud risk
- Error message: "Unable to process order. Please contact customer service."

**Exceptions:**
- VIP customers lower thresholds
- B2B orders different rules
- Repeat customers get lower scores

**Business Rationale:**
Prevents financial losses from fraud, protects legitimate customers, maintains payment processor compliance, reduces chargebacks.

---

### BR-CHK-008: Multi-Ship Orders

**Description:**
Orders can be split and shipped to multiple addresses.

**Trigger Condition:**
- Multiple ship-to addresses selected
- Gift orders with multiple recipients
- B2B distribution orders

**Rule Logic:**
```
Multi-Ship Rules:
- Maximum addresses per order: 10
- Each address must be validated
- Shipping calculated per destination
- Tax calculated per jurisdiction
- Gift options per shipment

Restrictions:
- Hazmat items: Single address only
- International: Not supported for multi-ship
- Subscriptions: Single address only
- Age-restricted: Requires verification per address

Pricing:
- Shipping calculated separately per destination
- No combined shipping discounts
- Free shipping thresholds per shipment
- Tax based on each delivery address
```

**Examples:**
- Example 1: 3 gifts to 3 addresses → 3 separate shipments
- Example 2: Hazmat product + regular items → Cannot multi-ship
- Example 3: B2B to 5 locations → Allowed with separate shipping

**Affected Screens:**
- Multi-ship selection page
- Address entry for each
- Order review by shipment

**Validation Requirements:**
- Validate each address
- Check item eligibility
- Calculate per shipment
- Clear cost breakdown

**Error Handling:**
- Error condition: Item cannot be multi-shipped
- Error message: "Some items must ship to a single address"

**Exceptions:**
- Corporate gifts may have higher limits
- Some products excluded
- International has different rules

**Business Rationale:**
Enables gift giving and B2B distribution, increases order values, provides convenience while managing complexity.

---

### BR-CHK-009: Express Checkout Rules

**Description:**
Streamlined checkout for eligible customers and orders.

**Trigger Condition:**
- Customer has saved information
- Eligible payment method
- Standard product types

**Rule Logic:**
```
Eligibility:
- Registered customer with saved address
- Saved payment method on file
- No restricted items in cart
- No B2B approval required
- Shipping to validated address

Express Flow:
1. Cart review
2. Select/confirm shipping address
3. Select/confirm payment
4. Place order (one click)

Automatic Selections:
- Default shipping address
- Preferred shipping method
- Default payment method
- Standard options

Exclusions:
- Guest customers
- New addresses
- Gift orders
- Items requiring configuration
- Orders requiring approval
```

**Examples:**
- Example 1: Repeat customer, saved info → 2-click checkout
- Example 2: New address needed → Standard flow required
- Example 3: Apple Pay express → Single authentication

**Affected Screens:**
- Express checkout page
- One-click buttons
- Order confirmation

**Validation Requirements:**
- Validate saved information current
- Check payment method valid
- Verify address deliverable
- Confirm inventory available

**Error Handling:**
- Error condition: Express checkout failed
- Error message: "Please review your order details"

**Exceptions:**
- High-value orders may require full flow
- First order cannot use express
- Some regions restricted

**Business Rationale:**
Reduces friction and cart abandonment, rewards loyal customers, competitive with major retailers, improves conversion rates.

---

### BR-CHK-010: Checkout Timeout Rules

**Description:**
Checkout sessions have time limits for security and inventory management.

**Trigger Condition:**
- Checkout initiated
- Inactivity detected
- Payment processing timeout

**Rule Logic:**
```
Timeout Periods:
- Overall checkout: 30 minutes
- Payment page: 10 minutes
- Inactivity timeout: 5 minutes
- B2B checkout: 60 minutes

On Timeout:
- Save progress where possible
- Release inventory reservations
- Clear sensitive payment data
- Return to cart with message
- Log timeout event

Extensions:
- Active typing resets timer
- Payment processing extends by 5 minutes
- Warning shown at 1 minute remaining
- B2B can request extension

Session Recovery:
- Cart items preserved
- Addresses saved (if logged in)
- Selections remembered
- Payment data cleared
```

**Examples:**
- Example 1: Customer idle 6 minutes on payment → Session expires
- Example 2: Actively filling form → Timer resets continuously
- Example 3: Payment processing → Extended timeout applied

**Affected Screens:**
- All checkout pages
- Timeout warning modal
- Cart (on return)

**Validation Requirements:**
- Client-side timer display
- Server-side enforcement
- Clear warnings
- Graceful recovery

**Error Handling:**
- Error condition: Session expired
- Error message: "Your checkout session expired. Please review your cart."

**Exceptions:**
- Admin assisted orders no timeout
- B2B can have extended timeouts
- Phone orders different rules

**Business Rationale:**
Protects customer security, prevents inventory holding, manages system resources, maintains PCI compliance.

---

## Cross-Functional Checkout Rules

### Checkout State Machine
```
States:
1. CART_READY
2. CHECKOUT_INITIATED
3. INFO_COLLECTED
4. SHIPPING_SELECTED
5. PAYMENT_SELECTED
6. ORDER_REVIEWING
7. PAYMENT_PROCESSING
8. ORDER_COMPLETE
9. ORDER_FAILED

Valid Transitions:
- Can go backward except from PAYMENT_PROCESSING
- Must complete current step to proceed
- Failed payment returns to PAYMENT_SELECTED
```

### Data Persistence Rules
- Cart items: Always preserved
- Customer info: Saved if logged in
- Addresses: Saved to account if permitted
- Payment: Never persisted in checkout
- Selections: Session-based

### Compliance Requirements
- PCI DSS: No payment storage in checkout
- GDPR: Consent for data usage
- CCPA: Privacy notices required
- ADA: Accessible checkout required

### Integration Points
- Address validation service
- Tax calculation service
- Shipping rate service
- Payment gateway
- Fraud detection service
- Inventory service
- Order management system

---

**Document Version**: 1.0
**Last Updated**: November 19, 2024
**Next Review**: Q1 2025
**Owner**: Checkout Product Team