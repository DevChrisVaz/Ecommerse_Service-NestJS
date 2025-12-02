# Use Case: Apply Promo Code

## Use Case ID
UC-010

## Use Case Name
Apply Promo Code

## Actor(s)
- Primary Actor: Customer (Guest or Registered)
- Secondary Actors: System, Promotion Service, Pricing Service

## Preconditions
- Shopping cart contains eligible items
- Promotion system is operational
- Valid promo codes exist in system
- Cart meets minimum requirements for promo code

## Postconditions
- Success: Promo code applied, discount reflected in cart
- Failure: Error message displayed, cart unchanged

## Triggers
- Customer enters promo code in cart
- Customer applies code during checkout
- System auto-applies eligible promotion
- Customer clicks promotional link with code

## Basic Flow (Happy Path)
1. Customer views shopping cart or checkout page
2. Customer locates promo code input field
3. Customer enters promotional code
4. Customer clicks "Apply" or "Add Promo Code"
5. System receives promo code submission
6. System validates code format and structure
7. System queries promotion database for code
8. System validates promotion details:
   - Code exists and is active
   - Current date within validity period (BR-PR-004)
   - Usage limit not exceeded (total uses)
   - Customer usage limit not exceeded
   - Customer segment eligible (BR-PR-003)
9. System validates cart eligibility:
   - Minimum purchase amount met
   - Eligible items in cart
   - Product categories qualify
   - Quantity requirements satisfied
10. System checks stacking rules (BR-PR-002):
    - Compatible with existing discounts
    - Doesn't conflict with other promotions
    - Stacking limits not exceeded
11. System calculates discount amount:
    - Percentage discount (BR-PR-001)
    - Fixed amount discount
    - BOGO calculations
    - Free shipping value
12. System applies best discount combination
13. System updates cart display:
    - Shows discount line item
    - Updates subtotal
    - Recalculates tax if needed
    - Updates order total
14. System displays success message:
    - "Promo code [CODE] applied"
    - Shows discount amount saved
15. System provides option to remove code
16. System logs promo code usage

## Alternative Flows

### Alternative Flow 1: Automatic Promotion
- **Condition**: Cart qualifies for automatic promo (BR-PR-006)
- **Steps**:
  1. System monitors cart changes
  2. Cart meets automatic promotion criteria
  3. System auto-applies best promotion
  4. System shows "Promotion Applied" notification
  5. System displays savings amount
  6. Customer can opt-out if desired
  7. System explains promotion details

### Alternative Flow 2: Multiple Promo Codes
- **Condition**: Customer has multiple codes
- **Steps**:
  1. Customer applies first promo code
  2. System validates and applies
  3. Customer enters second code
  4. System checks stacking rules (BR-PR-002)
  5. If stackable:
     - System applies both codes
     - Shows combined savings
  6. If not stackable:
     - System shows conflict message
     - Offers to replace first code
  7. Customer chooses preference

### Alternative Flow 3: Percentage Discount
- **Condition**: Code provides percentage off (BR-PR-001)
- **Steps**:
  1. System identifies percentage discount
  2. System determines applicable items
  3. System calculates percentage of subtotal
  4. System applies maximum discount cap if exists
  5. System updates all pricing displays
  6. System shows amount saved

### Alternative Flow 4: BOGO Promotion
- **Condition**: Buy One Get One promotion (BR-PR-001)
- **Steps**:
  1. System identifies BOGO promotion
  2. System finds qualifying items in cart
  3. System pairs items for promotion
  4. System marks free items
  5. System adjusts pricing:
     - Full price for first item
     - Discounted/free for second item
  6. System shows BOGO applied indicator

### Alternative Flow 5: Free Shipping Code
- **Condition**: Code provides free shipping
- **Steps**:
  1. System identifies shipping discount
  2. System validates shipping method eligible
  3. System zeros out shipping cost
  4. System shows "Free Shipping Applied"
  5. System updates order total
  6. If express shipping selected:
     - May offer partial discount
     - Or require standard shipping

### Alternative Flow 6: Minimum Purchase Requirement
- **Condition**: Code requires minimum purchase
- **Steps**:
  1. System checks cart subtotal
  2. If below minimum:
     - Shows "Add $X more to qualify"
     - Suggests products to reach minimum
  3. Customer adds items
  4. Cart reaches minimum
  5. System enables code application
  6. Customer applies code successfully

### Alternative Flow 7: First-Time Customer Code
- **Condition**: Code for new customers only
- **Steps**:
  1. System checks customer history
  2. For registered: Checks order count
  3. For guest: Checks email history
  4. If first-time customer:
     - Code applies successfully
     - Welcome discount shown
  5. If returning customer:
     - Shows "New customers only"
     - Suggests other available codes

## Exception Flows

### Exception 1: Invalid Promo Code
- **Condition**: Code doesn't exist
- **Steps**:
  1. System searches for code
  2. Code not found in database
  3. System displays "Invalid promo code"
  4. System suggests checking spelling
  5. System may show similar valid codes
  6. Cart remains unchanged
  7. Customer can try different code

### Exception 2: Expired Promo Code
- **Condition**: Code past expiration date
- **Steps**:
  1. System finds code but expired
  2. System shows "This code has expired"
  3. System displays expiration date
  4. System suggests current promotions
  5. System may offer similar discount
  6. Customer can enter different code

### Exception 3: Usage Limit Exceeded
- **Condition**: Code usage maxed out
- **Steps**:
  1. System checks usage count
  2. Limit exceeded (total or per customer)
  3. System shows appropriate message:
     - "Code usage limit reached"
     - "You've already used this code"
  4. System suggests alternatives
  5. Cart remains unchanged

### Exception 4: Cart Not Eligible
- **Condition**: Cart doesn't meet requirements
- **Steps**:
  1. System validates cart contents
  2. Requirements not met
  3. System shows specific reason:
     - "Minimum purchase not met"
     - "No eligible items in cart"
     - "Code not valid for these products"
  4. System shows what's needed to qualify
  5. Customer can modify cart

### Exception 5: Code Conflicts
- **Condition**: Code conflicts with existing promotion
- **Steps**:
  1. System detects promotion conflict
  2. System explains conflict
  3. System shows options:
     - Keep current promotion
     - Replace with new code
     - Compare savings
  4. Customer chooses option
  5. System applies chosen promotion

### Exception 6: System Error
- **Condition**: Promotion service unavailable
- **Steps**:
  1. System cannot validate code
  2. System shows temporary error
  3. System suggests trying again
  4. System may save code for later
  5. Customer can proceed without code
  6. System logs error for investigation

## Business Rules
- BR-PR-001: Multiple promotion types (percentage, fixed, BOGO)
- BR-PR-002: Promotion stacking rules and exclusions
- BR-PR-003: Targeted promotions by customer segment
- BR-PR-004: Time-bound and quantity-limited promotions
- BR-PR-005: Coupon and promotional code management
- BR-PR-006: Automatic promotions based on cart
- BR-PR-001: Best promotion auto-applies when beneficial
- One-time use codes expire after use
- Codes are case-insensitive
- Maximum 3 codes per order
- Discounts apply before tax
- Free shipping codes may have geographic limits

## Data Requirements
- Input Data:
  - Promo code string
  - Cart contents
  - Customer ID (if logged in)
  - Customer segment
  - Current timestamp
  - Geographic location
- Output Data:
  - Discount amount
  - Discount type
  - Updated cart totals
  - Success/error message
  - Promotion details
  - Savings amount
  - Usage tracking
- Data Validation:
  - Code format validation
  - SQL injection prevention
  - Code exists in system
  - Date range validation
  - Numeric calculations

## UI/UX Considerations
- Prominent promo code field
- Clear "Apply" button
- Inline validation messages
- Success animation/feedback
- Discount clearly shown
- Remove code option visible
- Savings amount highlighted
- Mobile-friendly input
- Auto-capitalize input
- Paste functionality enabled
- Show applied codes clearly
- Expandable details for promotions
- Help text for code location
- Accessibility:
  - Clear labels
  - Error announcements
  - Keyboard accessible
  - Screen reader friendly

## Security Considerations
- Rate limiting on code attempts
- CAPTCHA after multiple failures
- Code injection prevention
- Server-side validation only
- No price manipulation client-side
- Audit trail of code usage
- Fraud detection patterns
- IP tracking for abuse
- One-time code security
- No code details in URLs

## Performance Requirements
- Code validation: <1 second
- Discount calculation: <500ms
- Cart update: <500ms
- Auto-promotion check: <300ms
- Support 500 concurrent validations
- Cache valid promotion rules
- Database indexing on codes
- Async logging of usage

## Related Use Cases
- UC-005: Manage Shopping Cart
- UC-007: Guest Checkout
- UC-008: Registered User Checkout
- UC-011: Complete Purchase
- UC-042: Calculate Shipping
- UC-043: Calculate Tax
- UC-052: View Available Promotions

## Notes
- Consider QR codes for mobile promotions
- Email promo codes should auto-apply via links
- Abandoned cart codes may be time-sensitive
- Influencer codes need special tracking
- A/B test promotion displays
- Consider gamification for code reveals
- Stack ranking of promotions important
- Seasonal codes may need bulk management

## Acceptance Criteria
- [ ] Valid codes apply successfully
- [ ] Invalid codes show error
- [ ] Expired codes detected
- [ ] Usage limits enforced
- [ ] Cart eligibility validated
- [ ] Minimum purchase checked
- [ ] Discount calculates correctly
- [ ] Tax recalculates if needed
- [ ] Multiple codes work per rules
- [ ] Stacking rules enforced
- [ ] Auto-promotions apply
- [ ] BOGO logic works correctly
- [ ] Free shipping applies properly
- [ ] Percentage discounts calculate right
- [ ] Fixed amount discounts work
- [ ] Codes can be removed
- [ ] Success messages clear
- [ ] Mobile experience smooth
- [ ] Performance targets met