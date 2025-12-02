# Use Case: Registered User Checkout

## Use Case ID
UC-008

## Use Case Name
Registered User Checkout

## Actor(s)
- Primary Actor: Registered Customer
- Secondary Actors: System, Payment Service, Inventory Service, Order Service, Notification Service

## Preconditions
- Customer is logged into their account
- Shopping cart contains at least one item
- Customer account is in good standing
- All cart items are available and valid
- Checkout service is operational

## Postconditions
- Success: Order created, payment processed, order history updated
- Failure: Checkout cancelled, cart preserved, error logged

## Triggers
- Registered customer clicks "Checkout" from cart
- Customer proceeds to checkout after login
- Customer uses quick checkout option

## Basic Flow (Happy Path)
1. Registered customer clicks "Proceed to Checkout"
2. System validates customer session
3. System validates cart contents (BR-SC-004)
4. System retrieves customer profile:
   - Saved addresses
   - Payment methods
   - Preferences
   - Order history
   - Customer segment (BR-CA-002)
5. **Shipping Address Selection:**
   - System displays saved shipping addresses
   - System pre-selects default address
   - Customer confirms or selects different address
   - Option to add new address available
6. **Shipping Method Selection:**
   - System calculates shipping options based on address
   - System displays previously used methods
   - System shows delivery estimates
   - Customer selects shipping method
7. **Billing Information:**
   - System offers "Same as shipping" option
   - Customer confirms or selects different billing address
   - System retrieves saved billing addresses
8. **Payment Method Selection:**
   - System displays saved payment methods (masked)
   - System shows default payment method
   - Customer selects payment method
   - Customer enters CVV for saved card
   - Option to add new payment method
9. **Apply Rewards/Credits:**
   - System shows available store credit
   - System displays loyalty points balance
   - Customer can apply credits/points
   - System recalculates total
10. **Order Review:**
    - System displays complete order summary
    - Shows applied customer discounts (BR-PM-002)
    - Shows loyalty benefits
    - Customer reviews all details
11. **Place Order:**
    - Customer clicks "Place Order"
    - System processes payment (BR-PY-006)
    - System confirms inventory
    - System creates order record
    - System updates order history (BR-CA-006)
12. **Order Confirmation:**
    - System displays confirmation page
    - System sends confirmation email
    - System updates loyalty points
    - System provides tracking information
    - System suggests related products
13. System clears cart
14. System updates customer analytics

## Alternative Flows

### Alternative Flow 1: Express Checkout
- **Condition**: Customer uses one-click checkout
- **Steps**:
  1. Customer clicks "Express Checkout"
  2. System uses default addresses
  3. System uses default payment method
  4. System applies automatic discounts
  5. Customer reviews summary
  6. Customer confirms with single click
  7. System processes order immediately

### Alternative Flow 2: Subscription Checkout
- **Condition**: Cart contains subscription items (BR-SM-001)
- **Steps**:
  1. System detects subscription products
  2. System displays recurring billing notice
  3. Customer selects billing frequency
  4. System shows trial period details (BR-SM-004)
  5. Customer agrees to subscription terms
  6. System sets up recurring billing
  7. System creates subscription record
  8. System schedules future orders

### Alternative Flow 3: B2B Registered Checkout
- **Condition**: B2B customer checkout (BR-CA-002)
- **Steps**:
  1. B2B customer proceeds to checkout
  2. System checks purchase approval requirements
  3. If approval needed: Routes to approval workflow
  4. System validates credit limit
  5. System shows NET payment terms (BR-PY-003)
  6. System generates purchase order number
  7. Customer submits order
  8. System creates invoice

### Alternative Flow 4: Reorder Previous Purchase
- **Condition**: Customer reordering (BR-CA-006)
- **Steps**:
  1. Customer initiated reorder from history
  2. System populates cart with previous items
  3. System validates current availability
  4. System updates to current pricing
  5. Customer proceeds directly to checkout
  6. System pre-fills previous delivery details
  7. Customer confirms and places order

### Alternative Flow 5: Save Cart for Later
- **Condition**: Customer wants to save cart
- **Steps**:
  1. Customer clicks "Save Cart"
  2. System prompts for cart name
  3. Customer names cart
  4. System saves cart configuration
  5. System adds to saved carts list
  6. Customer can retrieve later
  7. System maintains cart for 90 days

### Alternative Flow 6: Split Shipment
- **Condition**: Customer wants items shipped separately
- **Steps**:
  1. Customer selects split shipment option
  2. System groups items by availability
  3. Customer assigns addresses to groups
  4. System calculates shipping per group
  5. Customer reviews split arrangement
  6. System processes as single order
  7. System tracks multiple shipments

### Alternative Flow 7: Gift Order
- **Condition**: Customer sending as gift
- **Steps**:
  1. Customer marks order as gift
  2. System prompts for gift message
  3. Customer enters recipient details
  4. System offers gift wrapping options
  5. System hides prices on packing slip
  6. Customer can add multiple recipients
  7. System processes gift order

## Exception Flows

### Exception 1: Insufficient Store Credit
- **Condition**: Store credit less than order total
- **Steps**:
  1. Customer applies store credit
  2. System applies partial credit
  3. System shows remaining balance
  4. System prompts for additional payment
  5. Customer adds payment method
  6. System processes split payment

### Exception 2: Saved Payment Expired
- **Condition**: Saved card has expired
- **Steps**:
  1. System detects expired card
  2. System notifies customer
  3. System prompts to update card
  4. Customer enters new details
  5. System validates new card
  6. System offers to save updated card
  7. Checkout continues

### Exception 3: Address No Longer Valid
- **Condition**: Saved address cannot be validated
- **Steps**:
  1. System fails address validation
  2. System notifies of issue
  3. System suggests corrections
  4. Customer updates address
  5. System re-validates
  6. System saves corrected address
  7. Checkout proceeds

### Exception 4: Credit Limit Exceeded (B2B)
- **Condition**: B2B order exceeds credit limit
- **Steps**:
  1. System calculates order total
  2. Total exceeds available credit
  3. System displays credit limit message
  4. System shows available credit
  5. System offers options:
     - Reduce order quantity
     - Request credit increase
     - Use alternate payment
  6. Customer takes action

### Exception 5: Loyalty Points Insufficient
- **Condition**: Not enough points for redemption
- **Steps**:
  1. Customer attempts to use points
  2. System shows insufficient points
  3. System displays points balance
  4. System shows points needed
  5. Customer can:
     - Earn more points
     - Proceed without points
     - Reduce point usage

### Exception 6: Approval Required (B2B)
- **Condition**: Order requires manager approval
- **Steps**:
  1. System detects approval threshold
  2. System prevents immediate checkout
  3. System routes to approval queue
  4. System notifies approver
  5. Customer receives pending status
  6. Approval processed separately
  7. Order proceeds after approval

## Business Rules
- BR-CA-001: Support registered checkout
- BR-CA-002: Distinguish B2C and B2B accounts
- BR-CA-003: Account hierarchies for B2B
- BR-CA-004: Multiple addresses per account
- BR-CA-005: Payment method storage
- BR-CA-006: Order history and reorder
- BR-CO-001: Flexible checkout flow
- BR-PM-002: Customer segment pricing
- BR-SM-001: Recurring order generation
- BR-SM-004: Trial period management
- BR-PY-003: NET terms for B2B
- BR-PY-006: Payment authorization and capture
- Registered users get member pricing
- Loyalty points earned on purchases
- Order history maintained indefinitely
- Saved cards require CVV re-entry

## Data Requirements
- Input Data:
  - Customer ID
  - Session token
  - Selected addresses
  - Payment method selection
  - CVV for saved cards
  - Loyalty points to redeem
  - Gift message (if applicable)
  - Shipping preferences
- Output Data:
  - Order ID
  - Confirmation details
  - Tracking information
  - Points earned
  - Updated account history
  - Invoice (B2B)
  - Subscription ID (if applicable)
- Data Validation:
  - Valid session required
  - Address completeness
  - Payment authorization
  - Credit limit checks (B2B)
  - Points balance verification

## UI/UX Considerations
- Streamlined checkout for returning customers
- Pre-filled forms with saved data
- One-click checkout option
- Clear indication of saved information
- Easy address/payment selection
- Loyalty points display prominent
- Member benefits highlighted
- Order history quick access
- Mobile optimized interface
- Progress indicator
- Edit capabilities for each section
- Express checkout prominent
- Accessibility features:
  - Screen reader optimization
  - Keyboard navigation
  - Clear focus indicators
  - Error announcements

## Security Considerations
- Session validation required
- PCI compliance for payments
- CVV required for saved cards
- Secure token storage
- Activity logging
- Suspicious order detection
- Account takeover prevention
- Two-factor for high-value orders
- IP verification for new addresses
- Rate limiting on checkouts

## Performance Requirements
- Page load: <1.5 seconds
- Address retrieval: <500ms
- Payment processing: <5 seconds
- Order creation: <2 seconds
- Points calculation: <500ms
- Email confirmation: <1 minute
- Support 1000 concurrent checkouts
- Database optimization for history
- Caching of customer data

## Related Use Cases
- UC-006: Customer Login
- UC-005: Manage Shopping Cart
- UC-007: Guest Checkout
- UC-012: Manage Account
- UC-013: View Order History
- UC-015: Track Order
- UC-048: Manage Addresses
- UC-049: Manage Payment Methods
- UC-050: Use Loyalty Points

## Notes
- Consider implementing checkout templates for frequent orders
- Subscription management needs separate interface
- B2B approvals may delay order processing
- Gift orders need special handling
- International orders may have additional steps
- Consider voice-activated checkout
- Apple Pay/Google Pay integration beneficial
- Saved carts improve conversion

## Acceptance Criteria
- [ ] Logged-in customers access streamlined checkout
- [ ] Saved addresses display and are selectable
- [ ] Saved payment methods work with CVV
- [ ] Express checkout completes in one click
- [ ] Loyalty points can be redeemed
- [ ] Store credit applies correctly
- [ ] Customer segment pricing applies
- [ ] Order history updates immediately
- [ ] Subscription setup works properly
- [ ] B2B features work (credit limits, terms)
- [ ] Gift orders process correctly
- [ ] Split shipments calculate properly
- [ ] Email confirmation sends
- [ ] Points are earned on purchase
- [ ] Performance requirements met
- [ ] Security measures in place
- [ ] Mobile experience optimized