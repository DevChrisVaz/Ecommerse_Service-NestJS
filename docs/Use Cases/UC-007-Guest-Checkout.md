# Use Case: Guest Checkout

## Use Case ID
UC-007

## Use Case Name
Guest Checkout

## Actor(s)
- Primary Actor: Guest Customer
- Secondary Actors: System, Payment Service, Inventory Service, Order Service, Notification Service

## Preconditions
- Shopping cart contains at least one item
- Guest checkout is enabled (BR-CA-001)
- All cart items are available and valid
- Checkout service is operational
- Payment processing is available

## Postconditions
- Success: Order is created, payment processed, confirmation sent
- Failure: Checkout cancelled, cart preserved, error message displayed

## Triggers
- Guest customer clicks "Checkout" from cart
- Guest customer selects "Checkout as Guest" option
- Guest customer proceeds without creating account

## Basic Flow (Happy Path)
1. Guest customer clicks "Proceed to Checkout" from cart
2. System displays checkout options:
   - "Sign In" for existing customers
   - "Create Account" for new customers
   - "Checkout as Guest" option
3. Guest customer selects "Checkout as Guest"
4. System validates cart contents (BR-SC-004):
   - Product availability
   - Pricing accuracy
   - Inventory levels
   - Promotion validity
5. System displays guest checkout form
6. **Contact Information Step:**
   - Guest enters email address
   - Guest enters phone number
   - System validates email format
   - System checks for existing account
   - If account exists: System suggests login
7. **Shipping Information Step:**
   - Guest enters shipping address:
     * First and last name
     * Address line 1 and 2
     * City
     * State/Province
     * ZIP/Postal code
     * Country
   - System validates address format
   - System suggests address corrections (BR-CO-002)
   - Guest confirms or corrects address
8. **Shipping Method Selection:**
   - System calculates shipping options
   - System displays available methods:
     * Standard shipping
     * Express shipping
     * Next day delivery
   - Guest selects shipping method
   - System updates order total
9. **Billing Information Step:**
   - Guest selects "Same as shipping" or enters different address
   - If different: Guest enters billing address
   - System validates billing address
10. **Payment Information Step:**
    - System displays payment options
    - Guest selects payment method:
      * Credit/Debit card
      * PayPal
      * Other accepted methods
    - Guest enters payment details
    - System validates payment information
11. **Order Review Step:**
    - System displays complete order summary:
      * Items with quantities and prices
      * Shipping address
      * Billing address
      * Shipping method and cost
      * Tax calculation (BR-TX-001)
      * Discounts applied
      * Order total
    - Guest reviews all information
    - System displays terms and conditions
    - Guest accepts terms (BR-CO-006)
    - Guest clicks "Place Order"
12. **Order Processing:**
    - System creates order record
    - System reserves inventory (BR-IT-002)
    - System processes payment (BR-PY-001)
    - System generates order number
    - System creates order confirmation
13. **Order Confirmation:**
    - System displays confirmation page
    - System sends confirmation email
    - System provides order tracking information
    - System offers account creation option
14. System clears guest cart
15. System logs order for analytics

## Alternative Flows

### Alternative Flow 1: Mixed Cart (Physical and Digital)
- **Condition**: Cart contains both physical and digital items
- **Steps**:
  1. System identifies mixed cart
  2. For physical items: Collects shipping address
  3. For digital items: Skip shipping, shows instant delivery
  4. System separates fulfillment methods
  5. System processes as single order
  6. Digital items available immediately after payment

### Alternative Flow 2: Digital Only Checkout
- **Condition**: Cart contains only digital products
- **Steps**:
  1. System detects digital-only cart
  2. System skips shipping address step
  3. System only collects billing information
  4. System processes payment
  5. System provides immediate download/access
  6. System sends digital delivery email

### Alternative Flow 3: Service Booking Checkout
- **Condition**: Cart contains service items
- **Steps**:
  1. System identifies service items
  2. System confirms service appointment details
  3. System collects service location (if applicable)
  4. System may require deposit only
  5. System sends appointment confirmation
  6. System creates calendar entry

### Alternative Flow 4: Apply Guest Promo Code
- **Condition**: Guest has promotional code
- **Steps**:
  1. Guest enters promo code during checkout
  2. System validates code eligibility
  3. System applies discount
  4. System updates order total
  5. System shows discount in summary
  6. Guest continues checkout

### Alternative Flow 5: Create Account After Checkout
- **Condition**: Guest chooses to create account post-order
- **Steps**:
  1. After order completion, system offers account creation
  2. Guest chooses to create account
  3. System pre-fills email from order
  4. Guest creates password
  5. System creates account
  6. System associates order with new account
  7. System sends welcome email

### Alternative Flow 6: PayPal Express Checkout
- **Condition**: Guest selects PayPal Express
- **Steps**:
  1. Guest clicks PayPal button
  2. System redirects to PayPal
  3. Guest logs into PayPal
  4. PayPal provides shipping/billing info
  5. Guest confirms on PayPal
  6. System receives payment confirmation
  7. System completes order

### Alternative Flow 7: Existing Customer Using Guest
- **Condition**: System detects email has account
- **Steps**:
  1. Guest enters email address
  2. System finds existing account
  3. System displays notification
  4. System offers quick login option
  5. If guest continues: Proceeds as guest
  6. If login: Switches to registered checkout
  7. Order not linked to account if guest continues

## Exception Flows

### Exception 1: Payment Declined
- **Condition**: Payment processor declines transaction
- **Steps**:
  1. Payment processing fails
  2. System displays decline reason:
     - Insufficient funds
     - Invalid card number
     - Expired card
     - Failed security check
  3. System maintains order state
  4. System suggests alternate payment
  5. Guest can update payment info
  6. System retries payment
  7. After 3 failures: System suggests contact support

### Exception 2: Invalid Shipping Address
- **Condition**: Address validation fails
- **Steps**:
  1. System cannot validate address
  2. System shows validation error
  3. System suggests corrections
  4. Guest reviews suggestions
  5. Guest corrects or confirms address
  6. System re-validates
  7. If still invalid: Manual override option

### Exception 3: Item Becomes Unavailable
- **Condition**: Product goes out of stock during checkout
- **Steps**:
  1. System detects inventory issue
  2. System displays which item unavailable
  3. System provides options:
     - Remove item and continue
     - Return to cart
     - Find alternative
  4. Guest chooses action
  5. System updates order accordingly
  6. System recalculates totals

### Exception 4: Session Timeout
- **Condition**: Checkout takes too long
- **Steps**:
  1. Guest session expires
  2. System saves checkout progress
  3. System displays timeout message
  4. System prompts to continue
  5. Guest confirms to continue
  6. System restores checkout state
  7. Guest continues from last step

### Exception 5: Promo Code Invalid
- **Condition**: Promotional code no longer valid
- **Steps**:
  1. System validates promo code
  2. Code is expired or invalid
  3. System shows error message
  4. System removes discount
  5. System updates totals
  6. Guest can enter different code
  7. Guest decides to continue or cancel

### Exception 6: Shipping Restriction
- **Condition**: Items cannot ship to address
- **Steps**:
  1. System detects shipping restriction
  2. System identifies restricted items
  3. System explains restriction
  4. System provides options:
     - Change shipping address
     - Remove restricted items
  5. Guest takes action
  6. System re-validates

## Business Rules
- BR-CA-001: Support both registered and guest checkout
- BR-CO-001: Flexible checkout flow adaptable to product types
- BR-CO-002: Address validation and suggestion
- BR-CO-003: Delivery/fulfillment option selection
- BR-CO-004: Payment method selection with fallback
- BR-CO-005: Order review and confirmation
- BR-CO-006: Terms and conditions acceptance tracking
- BR-TX-001: Location-based tax calculation
- BR-PY-001: Multiple payment method support
- BR-IT-002: Reserved inventory for pending orders
- Guest checkout limited to certain regions
- Email address required for guest orders
- Guest orders cannot use store credit
- Some items may require account creation

## Data Requirements
- Input Data:
  - Email address
  - Phone number
  - Shipping address
  - Billing address
  - Payment information
  - Shipping method selection
  - Terms acceptance
  - Promo codes (optional)
- Output Data:
  - Order ID
  - Order confirmation
  - Tracking information
  - Receipt/invoice
  - Estimated delivery
  - Digital product access (if applicable)
- Data Validation:
  - Valid email format
  - Phone number format
  - Complete address fields
  - Valid payment details
  - Address deliverability
  - Payment authorization

## UI/UX Considerations
- Multi-step checkout with progress indicator
- Clear step labels and navigation
- Inline field validation
- Auto-complete for addresses
- Smart defaults (country, state)
- Mobile-optimized forms
- Single page or multi-page option
- Clear error messaging
- Loading states for calculations
- Security badges for trust
- Guest benefits clearly stated
- Order summary always visible
- Edit capability for each section
- Accessibility compliance:
  - Proper form labels
  - Error announcements
  - Keyboard navigation
  - Screen reader support

## Security Considerations
- PCI compliance for payment data
- SSL/TLS encryption required
- No storage of guest payment info
- Tokenization of sensitive data
- CSRF protection
- Session security
- Rate limiting on checkout attempts
- Address verification (AVS)
- CVV verification
- Fraud detection rules
- IP geolocation checks
- Order velocity monitoring

## Performance Requirements
- Checkout page load: <2 seconds
- Address validation: <1 second
- Shipping calculation: <2 seconds
- Tax calculation: <1 second
- Payment processing: <5 seconds
- Order confirmation: <2 seconds
- Email delivery: <1 minute
- Support 500 concurrent checkouts

## Related Use Cases
- UC-005: Manage Shopping Cart
- UC-008: Registered User Checkout
- UC-009: Create Account
- UC-010: Apply Promo Code
- UC-011: Complete Purchase
- UC-014: Create Order from Cart
- UC-042: Calculate Shipping
- UC-043: Calculate Tax
- UC-047: Process Payment

## Notes
- Consider implementing express checkout options
- Address autocomplete improves conversion
- Multiple payment options increase success rate
- Clear guest benefits reduce friction
- Option to save information for next purchase
- Consider one-click checkout alternatives
- Abandoned checkout recovery important
- A/B test checkout flow variations

## Acceptance Criteria
- [ ] Guest can complete purchase without account
- [ ] Email and phone are collected
- [ ] Shipping address validates correctly
- [ ] Billing address can differ from shipping
- [ ] Multiple shipping methods available
- [ ] Tax calculates based on location
- [ ] Multiple payment methods work
- [ ] Order review shows all details
- [ ] Terms must be accepted
- [ ] Payment processes successfully
- [ ] Order confirmation displays
- [ ] Confirmation email sends
- [ ] Order tracking provided
- [ ] Account creation offered post-purchase
- [ ] Cart clears after order
- [ ] Session data cleaned up
- [ ] Performance requirements met
- [ ] Security standards followed
- [ ] Mobile checkout works smoothly