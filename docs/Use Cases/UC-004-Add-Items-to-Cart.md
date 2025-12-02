# Use Case: Add Items to Cart

## Use Case ID
UC-004

## Use Case Name
Add Items to Cart

## Actor(s)
- Primary Actor: Customer (Guest or Registered User)
- Secondary Actors: System, Inventory Service, Pricing Service, Cart Service

## Preconditions
- Product is available and active in catalog
- Customer has access to view the product
- Shopping cart service is operational
- Product has available inventory (for physical/limited digital products)
- Customer session is active

## Postconditions
- Success: Item is added to cart with correct quantity and price
- Failure: Error message displayed, cart remains unchanged

## Triggers
- Customer clicks "Add to Cart" button from product details page
- Customer clicks "Add to Cart" from product listing/catalog
- Customer uses quick add feature
- Customer adds item from wishlist
- Customer reorders from order history

## Basic Flow (Happy Path)
1. Customer selects product to add to cart
2. Customer specifies quantity (default is 1)
3. For products with variants, customer selects required options
4. Customer clicks "Add to Cart" button
5. System validates product availability:
   - Checks product is active
   - Verifies inventory level (BR-IT-001)
   - Confirms customer eligibility
6. System validates quantity:
   - Checks against available inventory
   - Validates minimum order quantity
   - Validates maximum order quantity per customer
   - Checks bulk order requirements for B2B
7. System reserves inventory temporarily (BR-IT-002)
8. System calculates item price:
   - Applies customer segment pricing (BR-PM-002)
   - Applies volume discounts if applicable (BR-PM-004)
   - Applies active promotions
   - Uses contract pricing for B2B (BR-PM-005)
9. System retrieves or creates shopping cart:
   - For registered users: Retrieves persistent cart (BR-SC-001)
   - For guests: Creates/retrieves session cart
10. System checks if item already exists in cart:
    - If exists: Updates quantity (adds to existing)
    - If new: Adds as new line item
11. System updates cart totals:
    - Subtotal calculation
    - Estimated tax calculation
    - Shipping estimate (if applicable)
    - Discount application
12. System saves cart state
13. System displays success notification:
    - "Item added to cart"
    - Shows cart item count update
    - Displays mini-cart preview
14. System provides options:
    - "Continue Shopping"
    - "View Cart"
    - "Checkout"
15. System logs cart addition for analytics

## Alternative Flows

### Alternative Flow 1: Add Bundle Product
- **Condition**: Product is a bundle (BR-PC-005)
- **Steps**:
  1. Customer adds bundle to cart
  2. System validates all bundle components available
  3. System reserves inventory for all components
  4. System adds bundle as single line item
  5. System applies bundle pricing (not sum of parts)
  6. System marks items as bundle in cart
  7. System prevents individual component removal

### Alternative Flow 2: Add Digital Product
- **Condition**: Product is digital (BR-PC-003)
- **Steps**:
  1. Customer adds digital product
  2. System checks license availability (BR-IT-004)
  3. System skips physical inventory check
  4. System adds item without shipping calculation
  5. System marks item as instant delivery
  6. System validates license limits per customer

### Alternative Flow 3: Add Service Product
- **Condition**: Product is a service (BR-PC-004)
- **Steps**:
  1. Customer selects service and time slot
  2. System validates time slot availability (BR-IT-005)
  3. System temporarily reserves time slot
  4. System adds service with appointment details
  5. System includes service location if required
  6. System calculates service-specific pricing

### Alternative Flow 4: Add Subscription Product
- **Condition**: Product is subscription-based (BR-PM-006)
- **Steps**:
  1. Customer selects subscription and billing frequency
  2. System adds subscription to cart
  3. System displays recurring charge notice
  4. System shows trial period if applicable (BR-SM-004)
  5. System calculates first payment amount
  6. System marks item as subscription in cart

### Alternative Flow 5: Quick Add from Catalog
- **Condition**: Customer uses quick add without viewing details
- **Steps**:
  1. Customer clicks quick add from product grid
  2. System uses default variant/options
  3. System adds single quantity to cart
  4. System performs standard validations
  5. System updates cart without page redirect
  6. System shows inline success message

### Alternative Flow 6: Bulk Add for B2B
- **Condition**: B2B customer adds items in bulk (BR-SC-006)
- **Steps**:
  1. B2B customer enters SKUs and quantities
  2. System validates all SKUs exist
  3. System checks bulk pricing tiers
  4. System applies volume discounts
  5. System validates against credit limit
  6. System adds all valid items to cart
  7. System reports any invalid items

### Alternative Flow 7: Add from Wishlist
- **Condition**: Customer adds saved wishlist item
- **Steps**:
  1. Customer views wishlist
  2. Customer clicks "Add to Cart" on wishlist item
  3. System retrieves current product information
  4. System validates current availability and price
  5. System adds item to cart
  6. System optionally removes from wishlist
  7. System notifies of any price changes

### Alternative Flow 8: Reorder from History
- **Condition**: Customer reorders previous purchase (BR-CA-006)
- **Steps**:
  1. Customer views order history
  2. Customer clicks "Reorder" on previous order
  3. System retrieves all items from order
  4. System validates current availability
  5. System updates to current pricing
  6. System adds available items to cart
  7. System notifies of unavailable items
  8. System notifies of price changes

## Exception Flows

### Exception 1: Out of Stock
- **Condition**: Product has insufficient inventory
- **Steps**:
  1. System detects insufficient stock
  2. System displays "Out of Stock" message
  3. System shows available quantity if any
  4. System offers to add available quantity
  5. System suggests "Notify when available" option
  6. System provides estimated restock date if known
  7. Cart remains unchanged

### Exception 2: Maximum Quantity Exceeded
- **Condition**: Customer exceeds maximum allowed quantity
- **Steps**:
  1. System detects quantity limit violation
  2. System displays maximum allowed quantity
  3. System explains limit reason (per customer/per order)
  4. System adjusts quantity to maximum allowed
  5. System asks for confirmation
  6. Customer confirms or cancels

### Exception 3: Cart Service Unavailable
- **Condition**: Cart service is down or unreachable
- **Steps**:
  1. System cannot access cart service
  2. System displays temporary error message
  3. System suggests trying again
  4. System maintains product selection
  5. System logs service failure
  6. System attempts retry with exponential backoff

### Exception 4: Invalid Product Configuration
- **Condition**: Selected variant/options combination invalid
- **Steps**:
  1. System detects invalid configuration
  2. System highlights missing/invalid selections
  3. System explains required selections
  4. System prevents add to cart
  5. Customer must correct selections
  6. System re-validates on correction

### Exception 5: Session Expired
- **Condition**: Customer session timeout during add
- **Steps**:
  1. System detects expired session
  2. System creates new session
  3. System attempts to recover cart state
  4. System adds item to new session cart
  5. If registered user, prompts to login
  6. System merges carts after login

### Exception 6: Pricing Error
- **Condition**: Cannot calculate product price
- **Steps**:
  1. Pricing service returns error
  2. System prevents adding to cart
  3. System displays "Price unavailable" message
  4. System suggests contacting support
  5. System logs pricing error
  6. System notifies operations team

### Exception 7: Geographic Restriction
- **Condition**: Product not available in customer's location
- **Steps**:
  1. System detects geographic restriction
  2. System displays restriction message
  3. System explains why product unavailable
  4. System suggests alternatives if available
  5. System provides option to change location
  6. Cart remains unchanged

## Business Rules
- BR-SC-001: Persistent cart across sessions for registered users
- BR-SC-004: Automatic cart validation (stock, pricing, eligibility)
- BR-SC-006: Quick add and bulk order capabilities
- BR-IT-001: Real-time availability tracking
- BR-IT-002: Reserved inventory for pending orders
- BR-IT-004: Digital product license/download limits
- BR-IT-005: Service capacity management
- BR-PM-002: Price variations based on customer segment
- BR-PM-004: Bulk pricing and volume discounts
- BR-PM-005: Contract-based pricing for B2B
- BR-PM-006: Subscription pricing with recurring billing
- BR-PC-005: Bundle products supported
- Maximum items per cart: 200
- Cart timeout for guests: 2 hours
- Cart persistence for registered users: 30 days
- Reserved inventory timeout: 15 minutes
- Minimum order quantity may apply
- Maximum order quantity may apply per product

## Data Requirements
- Input Data:
  - Product ID/SKU
  - Quantity
  - Variant selections
  - Service date/time (if applicable)
  - Subscription frequency (if applicable)
  - Customer ID (if logged in)
  - Session ID
- Output Data:
  - Cart ID
  - Line item ID
  - Updated cart totals
  - Item count
  - Success/error message
  - Inventory reservation ID
  - Estimated delivery
- Data Validation:
  - Product ID must exist and be active
  - Quantity must be positive integer
  - Quantity within min/max bounds
  - Variant selections complete and valid
  - Service date in future
  - Price greater than zero (unless free)

## UI/UX Considerations
- Clear "Add to Cart" button visibility
- Quantity selector with +/- controls
- Loading indicator during add process
- Success notification non-intrusive
- Mini-cart preview slides out
- Cart count badge updates instantly
- Clear error messages for failures
- Inline validation for quantities
- Mobile-optimized interaction
- Accessibility:
  - Keyboard navigation support
  - Screen reader announcements
  - Focus management after add
  - Clear button states
- Visual feedback for cart updates
- Smooth animations for cart preview
- Option to quickly view cart
- Continue shopping easily
- One-click add for simple products

## Security Considerations
- Validate product eligibility
- Prevent cart manipulation
- Rate limiting on add requests (max 30 per minute)
- Session validation
- CSRF protection
- Validate quantities server-side
- No client-side price calculation
- Secure cart data storage
- Prevent inventory hoarding
- Bot detection for bulk adds
- Age verification for restricted items
- B2B authorization checks

## Performance Requirements
- Add to cart: <1 second
- Inventory check: <500ms
- Price calculation: <300ms
- Cart update: <500ms
- Success notification: Instant
- Mini-cart render: <300ms
- Support 100 concurrent cart operations
- Cart data cached appropriately
- Async inventory reservation
- Optimistic UI updates

## Related Use Cases
- UC-003: View Product Details
- UC-005: Manage Shopping Cart
- UC-007: Guest Checkout
- UC-008: Registered User Checkout
- UC-025: Add to Wishlist
- UC-010: Apply Promo Code
- UC-041: Check Product Availability
- UC-014: Create Order from Cart

## Notes
- Cart abandonment should be tracked
- Consider implementing saved for later functionality
- Cart may trigger promotional thresholds
- Bundle items should maintain relationships
- Consider implementing cart recommendations
- Cart sharing for B2B approvals needed
- Price changes should be highlighted
- Inventory reservations need cleanup job
- Consider progressive discount indicators

## Acceptance Criteria
- [ ] Product successfully adds to cart
- [ ] Quantity updates correctly for existing items
- [ ] Cart count badge updates immediately
- [ ] Success notification displays
- [ ] Inventory is temporarily reserved
- [ ] Correct pricing applied based on customer
- [ ] Volume discounts calculate correctly
- [ ] Bundle products add as single item
- [ ] Digital products skip shipping
- [ ] Service products include appointment
- [ ] Subscription products show recurring price
- [ ] Out of stock products cannot be added
- [ ] Maximum quantity limits enforced
- [ ] Cart persists for registered users
- [ ] Guest cart maintains session
- [ ] B2B pricing applies correctly
- [ ] Performance requirements met
- [ ] Error messages are clear
- [ ] Mobile experience optimized