# Business Rules - Cart Validation & Management

## Document Metadata
- **Document ID**: BR-DOC-004
- **Version**: 1.0
- **Date**: November 19, 2024
- **Related Screens**: MOB-CART-001, MOB-CART-002, WEB-CART-001, MOB-PROD-001, WEB-PROD-001
- **Related Use Cases**: UC-004, UC-005, UC-010
- **Related Requirements**: BR-SC-001, BR-SC-002, BR-SC-004, BR-SC-005, BR-SC-006

## Business Rules

### BR-CART-001: Cart Item Quantity Limits

**Description:**
Each product in the cart must adhere to defined minimum and maximum quantity limits.

**Trigger Condition:**
- Adding item to cart
- Updating item quantity
- Cart validation at checkout

**Rule Logic:**
- IF quantity < product.minimum_quantity THEN reject with minimum requirement
- IF quantity > product.maximum_quantity THEN limit to maximum
- IF quantity > available_inventory THEN limit to available
- IF total_quantity_across_carts > per_customer_limit THEN reject
- IF B2B_customer AND quantity < bulk_minimum THEN show bulk requirement
- IF quantity_increment_required AND quantity % increment != 0 THEN adjust to nearest valid
- ELSE accept quantity

**Examples:**
- Example 1: Product min=1, max=10, user enters 15 → Limited to 10
- Example 2: Bulk product requires 12 units minimum, user enters 5 → Error shown
- Example 3: Product sold in increments of 6, user enters 10 → Adjusted to 12

**Affected Screens:**
- MOB-CART-001 Shopping Cart - Quantity selector limits
- WEB-CART-001 Shopping Cart Page - Quantity validation
- Product Detail screens - Add to cart validation

**Validation Requirements:**
- Real-time validation on quantity change
- Clear messaging about limits
- Show available inventory if limited
- Disable increment/decrement at boundaries

**Error Handling:**
- Error condition: Quantity outside valid range
- Error message: "Quantity must be between [min] and [max] for this product"

**Exceptions:**
- Admin orders can override limits
- B2B contracts may have custom limits
- Promotional items may have special rules

**Business Rationale:**
Prevents inventory hoarding, ensures fair distribution, maintains profitability on bulk items, and prevents system abuse.

---

### BR-CART-002: Cart Persistence Rules

**Description:**
Shopping carts persist according to user type and session status.

**Trigger Condition:**
- User adds item to cart
- Session expires
- User logs in/out
- Time-based expiration

**Rule Logic:**
- IF registered_user THEN persist cart for 30 days
- IF guest_user THEN persist cart for 2 hours
- IF user_logs_in AND has_guest_cart THEN merge carts
- IF cart_inactive > persistence_period THEN expire cart
- IF saved_for_later THEN persist for 90 days
- IF B2B_quote_cart THEN persist for 60 days
- IF cart_shared_for_approval THEN persist until action taken
- ELSE follow standard persistence

**Examples:**
- Example 1: Guest adds items, closes browser, returns in 3 hours → Cart expired
- Example 2: Registered user's cart from 25 days ago → Still available
- Example 3: Guest creates cart, then logs in → Carts merged

**Affected Screens:**
- All cart screens - Persistence indicators
- Login screens - Cart merge notifications
- Account dashboard - Saved carts display

**Validation Requirements:**
- Timestamp last cart activity
- Clean up expired carts daily
- Preserve cart ID for analytics
- Handle merge conflicts appropriately

**Error Handling:**
- Error condition: Cart expired
- Error message: "Your previous cart has expired. Items have been saved to your wishlist."

**Exceptions:**
- Carts with out-of-stock items extend persistence
- High-value carts may persist longer
- Abandoned cart recovery may restore expired carts

**Business Rationale:**
Balances system resources with customer convenience. Longer persistence for registered users encourages account creation.

---

### BR-CART-003: Cart Merge Logic

**Description:**
Rules for merging carts when a guest user logs in or user has multiple sessions.

**Trigger Condition:**
- Guest user logs in with existing cart
- User logs in from new device
- Session restoration after timeout

**Rule Logic:**
- IF duplicate_items THEN sum quantities up to maximum
- IF price_changed THEN use current price
- IF item_unavailable THEN move to saved for later
- IF total_items > 200 THEN keep most recent 200
- IF conflicting_promotions THEN re-evaluate eligibility
- IF different_currencies THEN convert to account default
- IF B2B_contract_pricing THEN update all prices
- ELSE merge all unique items

**Examples:**
- Example 1: Guest has 2 items, account has 3 items → Merged to 5 items
- Example 2: Same product in both carts → Quantities combined
- Example 3: Guest cart has expired promo → Promo removed on merge

**Affected Screens:**
- Login screens - Post-login cart status
- Cart screens - Merge result display
- Notification system - Merge alerts

**Validation Requirements:**
- Prevent duplicate line items
- Validate merged quantities
- Recalculate all prices
- Update inventory reservations

**Error Handling:**
- Error condition: Merge would exceed limits
- Error message: "Some items couldn't be added due to quantity limits"

**Exceptions:**
- B2B approval carts don't merge
- Subscription items handled separately
- Quote carts remain separate

**Business Rationale:**
Provides seamless experience across devices while preventing cart manipulation and maintaining data integrity.

---

### BR-CART-004: Cart Price Validation

**Description:**
Ensures cart prices remain accurate and current throughout the shopping session.

**Trigger Condition:**
- Cart viewed
- Item added/modified
- Proceeding to checkout
- Price change detected

**Rule Logic:**
- IF item_price_changed THEN update and notify
- IF promotion_expired THEN remove and notify
- IF customer_segment_changed THEN recalculate all prices
- IF currency_changed THEN convert all prices
- IF B2B_contract_activated THEN apply contract prices
- IF bulk_tier_reached THEN apply volume discount
- IF price_increase > 10% THEN highlight change
- ELSE maintain current prices

**Examples:**
- Example 1: Product price increased from $50 to $55 → Notification shown
- Example 2: Customer reaches 10-unit tier → Bulk price applied automatically
- Example 3: B2B user logs in → Contract prices replace public prices

**Affected Screens:**
- MOB-CART-001 Shopping Cart - Price change indicators
- WEB-CART-001 Shopping Cart Page - Price update notifications
- Checkout screens - Final price validation

**Validation Requirements:**
- Check prices on every cart display
- Log all price changes
- Validate against current catalog
- Honor price at time of addition for limited time

**Error Handling:**
- Error condition: Unable to validate price
- Error message: "We're updating your cart prices. Please review before checkout."

**Exceptions:**
- Locked prices for approved B2B quotes
- Price protection for recent purchases
- Admin override capabilities

**Business Rationale:**
Maintains pricing integrity, prevents customer surprise at checkout, ensures profitability, and reduces disputes.

---

### BR-CART-005: Mixed Cart Handling

**Description:**
Rules for carts containing different product types (physical, digital, services, subscriptions).

**Trigger Condition:**
- Multiple product types in cart
- Checkout initiation
- Shipping calculation

**Rule Logic:**
- IF cart_has_physical AND digital THEN separate fulfillment groups
- IF cart_has_subscription THEN require account creation
- IF cart_has_service THEN require scheduling selection
- IF cart_has_age_restricted THEN require age verification
- IF cart_has_different_warehouses THEN calculate multiple shipments
- IF cart_has_pre_order THEN group by availability date
- IF cart_has_B2B_and_B2C THEN reject mixing
- ELSE process as single fulfillment

**Examples:**
- Example 1: Physical + Digital products → Two fulfillment methods shown
- Example 2: Subscription + One-time products → Separated in checkout
- Example 3: B2B products + Regular products → Error, cannot mix

**Affected Screens:**
- Cart screens - Grouped display by type
- Checkout screens - Multiple fulfillment sections
- Order confirmation - Separated delivery info

**Validation Requirements:**
- Identify product types correctly
- Group items by fulfillment method
- Calculate shipping only for physical
- Show appropriate delivery timeframes

**Error Handling:**
- Error condition: Incompatible product mix
- Error message: "B2B products cannot be purchased with regular items. Please create separate orders."

**Exceptions:**
- Bundle products treated as single type
- Gift combinations may have special rules
- Admin orders can override restrictions

**Business Rationale:**
Ensures proper fulfillment, accurate shipping costs, appropriate checkout flows, and clear customer expectations.

---

### BR-CART-006: Saved for Later Management

**Description:**
Items can be saved for future purchase with specific rules and limitations.

**Trigger Condition:**
- User moves item to saved for later
- Saved item expiration check
- User moves saved item to cart

**Rule Logic:**
- IF guest_user THEN saved items last session only
- IF registered_user THEN saved items persist 90 days
- IF item_discontinued THEN remove from saved
- IF price_changed THEN show new price when moving to cart
- IF max_saved_items = 50 THEN prevent additional saves
- IF moving_to_cart AND out_of_stock THEN prevent move
- IF saved_item_on_sale THEN send notification
- ELSE standard saved item handling

**Examples:**
- Example 1: User saves 5 items for later → Available for 90 days
- Example 2: Saved item goes on sale → Email notification sent
- Example 3: Saved item discontinued → Automatically removed

**Affected Screens:**
- MOB-CART-002 Saved for Later
- Cart screens - Save for later option
- Account dashboard - Saved items section

**Validation Requirements:**
- Track save date for expiration
- Validate availability before cart move
- Update prices on display
- Clean up expired items daily

**Error Handling:**
- Error condition: Cannot move to cart
- Error message: "This item is currently unavailable. We'll notify you when it's back in stock."

**Exceptions:**
- Wishlist items have different rules
- B2B saved quotes persist longer
- Sale notifications can be disabled

**Business Rationale:**
Reduces cart abandonment, enables consideration purchases, drives return visits, and manages system resources efficiently.

---

### BR-CART-007: Cart-Level Promotions Validation

**Description:**
Validation of promotional codes and automatic promotions at the cart level.

**Trigger Condition:**
- Promo code entered
- Cart contents change
- Automatic promotion qualification

**Rule Logic:**
- IF promo_code_invalid THEN show error
- IF promo_code_expired THEN show expiration message
- IF usage_limit_reached THEN deny application
- IF minimum_not_met THEN show requirements
- IF excluded_items_in_cart THEN show exclusions
- IF better_promo_available THEN auto-apply best
- IF multiple_promos_allowed THEN stack per rules
- ELSE apply promotion

**Examples:**
- Example 1: $10 off $50+ order, cart=$45 → Show "$5 more for discount"
- Example 2: BOGO promotion + 20% off code → Only one allowed
- Example 3: VIP customer automatic 15% off → Applied without code

**Affected Screens:**
- MOB-CART-001 Shopping Cart - Promo code field
- WEB-CART-001 Shopping Cart Page - Promotion display
- Checkout screens - Final promotion validation

**Validation Requirements:**
- Validate code format and existence
- Check usage history
- Verify item eligibility
- Calculate best combination

**Error Handling:**
- Error condition: Invalid promo code
- Error message: "The code '[CODE]' is not valid or has expired"

**Exceptions:**
- Customer service can override restrictions
- B2B negotiated discounts stack differently
- Flash sales may bypass normal rules

**Business Rationale:**
Drives sales through promotions while preventing abuse, maintaining margins, and ensuring fair usage.

---

### BR-CART-008: Inventory Reservation

**Description:**
Temporary inventory reservation to prevent overselling during the shopping session.

**Trigger Condition:**
- Item added to cart
- Quantity updated
- Reservation expiration
- Checkout initiated

**Rule Logic:**
- IF inventory_available THEN reserve for 15 minutes
- IF reservation_expires AND not_checked_out THEN release inventory
- IF quantity_increased THEN extend reservation
- IF other_user_completes_purchase THEN check availability
- IF last_item_reserved THEN show urgency message
- IF B2B_bulk_order THEN reserve for 60 minutes
- IF pre_order THEN no reservation needed
- ELSE standard reservation rules

**Examples:**
- Example 1: Add 2 items to cart → Reserved for 15 minutes
- Example 2: Cart idle for 16 minutes → Reservation released
- Example 3: Last item in stock → "Only 1 left - order soon!"

**Affected Screens:**
- Cart screens - Stock availability indicators
- Product screens - Real-time stock updates
- Checkout - Final availability check

**Validation Requirements:**
- Timestamp all reservations
- Clean up expired reservations
- Real-time stock checking
- Prevent double reservation

**Error Handling:**
- Error condition: Item no longer available
- Error message: "Sorry, this item is no longer available. It has been removed from your cart."

**Exceptions:**
- Digital products don't need reservation
- Infinite inventory items skip reservation
- Admin orders can override

**Business Rationale:**
Prevents overselling while not holding inventory indefinitely, balances availability for all customers, creates urgency for conversion.

---

### BR-CART-009: Bundle Product Validation

**Description:**
Special handling for bundled products that must be kept together.

**Trigger Condition:**
- Bundle added to cart
- Bundle component availability change
- Bundle modification attempt

**Rule Logic:**
- IF bundle_component_unavailable THEN entire bundle unavailable
- IF attempting_to_remove_component THEN prevent with message
- IF bundle_discount_applied THEN cannot separate items
- IF custom_bundle THEN validate configuration
- IF bundle_partially_returned THEN maintain bundle pricing
- IF one_component_on_backorder THEN delay entire bundle
- ELSE treat as single unit

**Examples:**
- Example 1: Computer bundle with mouse out of stock → Bundle unavailable
- Example 2: Try to remove monitor from bundle → Not allowed
- Example 3: Custom PC configuration → All parts must be compatible

**Affected Screens:**
- Cart screens - Bundle display as unit
- Product detail - Bundle configuration
- Checkout - Bundle fulfillment rules

**Validation Requirements:**
- Validate all components available
- Prevent individual modifications
- Apply bundle pricing correctly
- Check compatibility for custom bundles

**Error Handling:**
- Error condition: Bundle incomplete
- Error message: "This bundle must be purchased as a complete set"

**Exceptions:**
- Service bundles may allow flexibility
- Promotional bundles might separate after purchase
- Custom bundles for B2B

**Business Rationale:**
Maintains bundle profitability, ensures complete solution delivery, simplifies inventory management, preserves promotional intent.

---

### BR-CART-010: Geographic Restrictions

**Description:**
Certain products cannot be shipped to specific locations due to legal or business restrictions.

**Trigger Condition:**
- Shipping address selected
- Cart validation
- Checkout initiation

**Rule Logic:**
- IF product_restricted_in_region THEN prevent checkout
- IF shipping_address_prohibited THEN show restriction
- IF age_restricted AND region_requires_verification THEN add verification step
- IF hazmat_product AND address_type = "PO Box" THEN reject
- IF international AND product_export_restricted THEN block
- IF state_specific_tax_rules THEN apply accordingly
- IF military_address THEN check APO/FPO eligibility
- ELSE allow shipment

**Examples:**
- Example 1: Alcohol in cart, shipping to dry county → Not allowed
- Example 2: Lithium batteries to PO Box → Rejected
- Example 3: Software to embargoed country → Export restricted

**Affected Screens:**
- Cart screens - Restriction warnings
- Checkout - Address validation
- Product pages - Shipping restrictions noted

**Validation Requirements:**
- Validate address against restrictions
- Check product flags for limitations
- Verify international shipping rules
- Update dynamically with address change

**Error Handling:**
- Error condition: Cannot ship to location
- Error message: "These items cannot be shipped to your location: [list items and reasons]"

**Exceptions:**
- Business accounts may have exemptions
- Military bases have special rules
- In-store pickup bypasses shipping restrictions

**Business Rationale:**
Ensures legal compliance, avoids penalties, reduces return costs, maintains business licenses, and manages risk appropriately.

---

### BR-CART-011: Cart Analytics Tracking

**Description:**
Cart events must be tracked for analytics and abandoned cart recovery.

**Trigger Condition:**
- Any cart modification
- Cart view
- Cart abandonment

**Rule Logic:**
- IF item_added THEN track product, quantity, value
- IF item_removed THEN track removal reason if available
- IF quantity_changed THEN track from/to values
- IF cart_abandoned THEN trigger recovery flow after 1 hour
- IF promo_applied THEN track code and discount
- IF cart_converted THEN track time_in_cart
- IF saved_for_later THEN track for remarketing
- ELSE track standard cart events

**Examples:**
- Example 1: Item added → Event: add_to_cart, product_id, quantity, price
- Example 2: Cart idle 1 hour → Abandoned cart email triggered
- Example 3: Purchase completed → Cart conversion tracked with duration

**Affected Screens:**
- All cart interaction points
- Analytics dashboard
- Marketing automation integration

**Validation Requirements:**
- Include session ID
- Track timestamp
- Capture user ID if known
- Include cart value

**Error Handling:**
- Error condition: Tracking failure
- Error message: None shown to user (log only)

**Exceptions:**
- GDPR users may opt out
- B2B carts may have different rules
- Test transactions excluded

**Business Rationale:**
Enables optimization, powers abandoned cart recovery, provides insights for merchandising, and measures promotion effectiveness.

---

## Cross-Functional Rules

### Cart Calculation Order
1. Base product prices
2. Customer segment pricing
3. Volume discounts
4. Promotional discounts
5. Taxes
6. Shipping
7. Total

### Cart State Validations
Must validate at these points:
- Every cart view
- Before checkout
- After login
- After address entry
- Before payment

### Cart Limit Summary
- Maximum items: 200
- Maximum quantity per item: Product-specific
- Maximum saved items: 50
- Guest cart duration: 2 hours
- Registered cart duration: 30 days
- Reservation duration: 15 minutes

### Integration Requirements
- Inventory service: Real-time availability
- Pricing service: Current prices
- Promotion engine: Discount calculation
- Tax service: Tax estimates
- Analytics service: Event tracking
- Email service: Abandonment recovery

---

**Document Version**: 1.0
**Last Updated**: November 19, 2024
**Next Review**: Q1 2025
**Owner**: E-commerce Product Team