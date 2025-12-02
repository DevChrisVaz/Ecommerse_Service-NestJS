# Use Case: Manage Shopping Cart

## Use Case ID
UC-005

## Use Case Name
Manage Shopping Cart

## Actor(s)
- Primary Actor: Customer (Guest or Registered User)
- Secondary Actors: System, Inventory Service, Pricing Service, Promotion Service

## Preconditions
- Shopping cart contains at least one item
- Cart service is operational
- Customer session is active
- Product and pricing data are available

## Postconditions
- Success: Cart is updated according to customer actions
- Failure: Cart remains in previous valid state, error message displayed

## Triggers
- Customer navigates to shopping cart page
- Customer clicks "View Cart" from mini-cart
- Customer modifies cart contents
- System auto-validates cart on access

## Basic Flow (Happy Path)
1. Customer accesses shopping cart page
2. System retrieves current cart contents
3. System validates all cart items (BR-SC-004):
   - Product availability
   - Current pricing
   - Inventory levels
   - Promotion validity
   - Customer eligibility
4. System displays cart page with:
   - List of cart items with details:
     * Product image thumbnail
     * Product name and variant info
     * Unit price
     * Quantity selector
     * Line item total
     * Remove item option
   - Cart summary:
     * Subtotal
     * Discounts applied
     * Estimated tax
     * Estimated shipping
     * Order total
   - Promo code input field
   - Shipping calculator
   - Continue shopping button
   - Proceed to checkout button
5. System highlights any changes since last view:
   - Price changes
   - Out of stock items
   - Expired promotions
6. Customer reviews cart contents
7. Customer can perform actions:
   - Update item quantities
   - Remove items
   - Apply promo codes
   - Calculate shipping
   - Save for later
   - Clear cart
8. System updates cart in real-time
9. System recalculates totals
10. System maintains inventory reservations
11. Customer proceeds to checkout or continues shopping

## Alternative Flows

### Alternative Flow 1: Update Item Quantity
- **Condition**: Customer changes quantity of cart item
- **Steps**:
  1. Customer modifies quantity using selector or input
  2. System validates new quantity:
     - Checks inventory availability
     - Validates min/max limits
     - Checks bulk requirements
  3. System updates inventory reservation
  4. System recalculates:
     - Line item total
     - Volume discounts (BR-PM-004)
     - Cart subtotal
     - Applicable promotions
  5. System updates display immediately
  6. System saves cart state
  7. If quantity invalid, system shows error and reverts

### Alternative Flow 2: Remove Item from Cart
- **Condition**: Customer removes cart item
- **Steps**:
  1. Customer clicks remove/delete on item
  2. System prompts for confirmation (optional)
  3. Customer confirms removal
  4. System removes item from cart
  5. System releases inventory reservation
  6. System recalculates cart totals
  7. System updates promotions if affected
  8. If cart becomes empty, shows empty cart message
  9. System offers recently removed items recovery

### Alternative Flow 3: Apply Promo Code
- **Condition**: Customer enters promotional code
- **Steps**:
  1. Customer enters code in promo field
  2. Customer clicks "Apply"
  3. System validates promo code (BR-PR-005):
     - Code exists and is active
     - Within valid date range
     - Usage limits not exceeded
     - Customer eligible
     - Minimum purchase met
  4. System calculates discount amount
  5. System checks stacking rules (BR-PR-002)
  6. System applies discount to cart
  7. System shows discount in summary
  8. System displays success message
  9. System shows remove option for code

### Alternative Flow 4: Save for Later
- **Condition**: Registered customer saves items
- **Steps**:
  1. Customer clicks "Save for Later" on item
  2. System moves item to saved list
  3. System removes from active cart
  4. System releases inventory reservation
  5. System recalculates cart
  6. System shows saved items section
  7. Customer can move items back to cart

### Alternative Flow 5: Cart Sharing (B2B)
- **Condition**: B2B customer shares cart for approval (BR-SC-003)
- **Steps**:
  1. B2B customer clicks "Share Cart"
  2. System generates shareable cart link
  3. System creates cart snapshot
  4. Customer sends link to approver
  5. Approver accesses shared cart
  6. Approver reviews items and totals
  7. Approver can approve or reject
  8. System notifies original customer
  9. If approved, customer can checkout

### Alternative Flow 6: Calculate Shipping
- **Condition**: Customer wants shipping estimate
- **Steps**:
  1. Customer enters zip/postal code
  2. Customer selects country if needed
  3. System determines shipping options
  4. System calculates rates for each option
  5. System displays shipping choices:
     - Standard shipping
     - Express shipping
     - Next day delivery
  6. Customer selects preferred option
  7. System updates cart total
  8. System saves shipping preference

### Alternative Flow 7: Merge Carts
- **Condition**: Guest customer logs in with existing cart
- **Steps**:
  1. Guest with cart items logs in
  2. System detects existing saved cart
  3. System prompts merge options:
     - Merge carts (combine items)
     - Replace with saved cart
     - Keep current cart
  4. Customer selects preference
  5. If merge: System combines items
  6. System handles duplicate items
  7. System updates quantities
  8. System validates merged cart
  9. System saves consolidated cart

### Alternative Flow 8: Restore Abandoned Cart
- **Condition**: Customer returns to abandoned cart
- **Steps**:
  1. Customer returns after absence
  2. System identifies previous cart (BR-SC-001)
  3. System validates all items
  4. System shows cart recovery message
  5. System highlights any changes:
     - Price updates
     - Unavailable items
     - Expired promotions
  6. Customer reviews restored cart
  7. System provides update options
  8. Customer accepts changes or removes items

## Exception Flows

### Exception 1: Item Out of Stock
- **Condition**: Cart item no longer available
- **Steps**:
  1. System detects item out of stock
  2. System highlights unavailable item
  3. System shows "Out of Stock" message
  4. System suggests alternatives if available
  5. System provides removal option
  6. System offers stock notification
  7. Cart total excludes item
  8. Customer must remove to proceed

### Exception 2: Price Change Detected
- **Condition**: Product price changed since added
- **Steps**:
  1. System detects price difference
  2. System highlights affected item
  3. System shows old and new price
  4. System explains price change
  5. Customer acknowledges change
  6. System updates cart with new price
  7. System recalculates totals

### Exception 3: Promotion Expired
- **Condition**: Applied promotion no longer valid
- **Steps**:
  1. System detects expired promotion
  2. System removes promotion from cart
  3. System shows expiration notice
  4. System updates cart totals
  5. System suggests current promotions
  6. Customer can apply new code

### Exception 4: Invalid Promo Code
- **Condition**: Entered promo code invalid
- **Steps**:
  1. Customer enters invalid code
  2. System validates and fails
  3. System shows specific error:
     - Code not found
     - Code expired
     - Already used
     - Not eligible
     - Minimum not met
  4. System maintains current cart state
  5. Customer can try different code

### Exception 5: Session Timeout
- **Condition**: Customer session expires
- **Steps**:
  1. System detects session timeout
  2. System attempts cart recovery
  3. For guests: Shows session expired message
  4. For registered: Prompts login
  5. System restores cart after authentication
  6. System validates restored items
  7. System proceeds with cart view

### Exception 6: Cart Size Limit
- **Condition**: Cart exceeds maximum items
- **Steps**:
  1. Cart reaches 200 item limit
  2. System prevents additional items
  3. System shows limit message
  4. System suggests checkout or removal
  5. Customer must manage cart size
  6. System may offer bulk order alternative

## Business Rules
- BR-SC-001: Persistent cart for registered users
- BR-SC-002: Support for saved/wishlist items
- BR-SC-003: Cart sharing for B2B approvals
- BR-SC-004: Automatic cart validation
- BR-SC-005: Cart abandonment tracking
- BR-PM-002: Customer segment pricing
- BR-PM-004: Volume discounts
- BR-PR-002: Promotion stacking rules
- BR-PR-005: Coupon management
- BR-PR-006: Automatic promotions
- BR-IT-002: Reserved inventory for pending orders
- Cart timeout: 2 hours for guests, 30 days for registered
- Maximum 200 items per cart
- Inventory reservations expire after 15 minutes
- Minimum order value may apply
- Price updates apply immediately

## Data Requirements
- Input Data:
  - Cart ID
  - Customer ID (if logged in)
  - Item modifications (quantity, removal)
  - Promo codes
  - Shipping location
  - Session information
- Output Data:
  - Updated cart contents
  - Cart totals and calculations
  - Applied discounts
  - Shipping estimates
  - Validation messages
  - Inventory status
  - Save for later items
- Data Validation:
  - Quantities must be positive integers
  - Promo codes alphanumeric
  - Valid shipping locations
  - Cart items must exist
  - Prices must be current

## UI/UX Considerations
- Responsive design for all devices
- Real-time updates without page refresh
- Clear item presentation with images
- Intuitive quantity controls (+/- buttons)
- Prominent checkout button
- Clear pricing breakdown
- Visual discount indicators
- Loading states for calculations
- Inline error messages
- Success confirmations
- Accessibility features:
  - Keyboard navigation
  - Screen reader support
  - Clear focus indicators
  - ARIA labels
- Mobile optimizations:
  - Touch-friendly controls
  - Simplified layout
  - Sticky summary on scroll
- Auto-save functionality
- Undo capability for removals
- Progress indicator to checkout

## Security Considerations
- Session validation
- CSRF protection
- Cart tampering prevention
- Server-side price validation
- Promo code brute force protection
- Rate limiting on updates
- Secure cart data storage
- No client-side price calculation
- Inventory reservation limits
- B2B authorization checks

## Performance Requirements
- Page load: <2 seconds
- Quantity update: <500ms
- Price recalculation: <300ms
- Promo code validation: <1 second
- Shipping calculation: <2 seconds
- Real-time updates via AJAX
- Debounced quantity inputs
- Cached shipping rates
- Optimistic UI updates
- Progressive enhancement

## Related Use Cases
- UC-004: Add Items to Cart
- UC-007: Guest Checkout
- UC-008: Registered User Checkout
- UC-010: Apply Promo Code
- UC-025: Add to Wishlist
- UC-042: Calculate Shipping
- UC-043: Calculate Tax
- UC-011: Complete Purchase

## Notes
- Cart abandonment emails may be triggered
- Consider implementing cart recovery incentives
- Cart modifications should be tracked for analytics
- Bundle items need special handling
- Consider implementing quick checkout options
- Cart may trigger free shipping thresholds
- Recently viewed items could be suggested
- Cross-sell opportunities in cart
- Environmental impact calculator option

## Acceptance Criteria
- [ ] Cart displays all items with details
- [ ] Quantities can be updated
- [ ] Items can be removed
- [ ] Cart totals calculate correctly
- [ ] Promo codes apply successfully
- [ ] Invalid codes show appropriate errors
- [ ] Shipping can be estimated
- [ ] Save for later works (registered users)
- [ ] Cart sharing works (B2B)
- [ ] Price changes are highlighted
- [ ] Out of stock items are marked
- [ ] Cart persists appropriately
- [ ] Session timeout handled gracefully
- [ ] Mobile experience is optimized
- [ ] Accessibility standards met
- [ ] Performance targets achieved
- [ ] Real-time updates work
- [ ] Inventory reservations managed