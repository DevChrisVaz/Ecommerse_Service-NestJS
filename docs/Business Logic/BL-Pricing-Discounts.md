# Business Rules - Pricing & Discounts

## Document Metadata
- **Document ID**: BR-DOC-003
- **Version**: 1.0
- **Date**: November 19, 2024
- **Related Screens**: All product displays, cart, checkout screens
- **Related Use Cases**: UC-001, UC-003, UC-004, UC-005, UC-010, UC-013
- **Related Requirements**: BR-PM-001 through BR-PM-006, BR-PR-001 through BR-PR-006

## Business Rules

### BR-PRICE-001: Base Price Determination Hierarchy

**Description:**
System determines the applicable base price for a product based on a defined hierarchy of pricing rules.

**Trigger Condition:**
- Product price requested
- Customer views product
- Item added to cart
- Price recalculation triggered

**Rule Logic:**
```
1. IF B2B_customer AND has_contract_price THEN use contract_price
2. ELSE IF customer_segment_price exists THEN use segment_price
3. ELSE IF volume_tier_applicable THEN use tier_price
4. ELSE IF promotional_price_active THEN use promo_price
5. ELSE IF customer_group_price exists THEN use group_price
6. ELSE IF location_based_price exists THEN use location_price
7. ELSE use base_catalog_price
```

**Examples:**
- Example 1: B2B customer with $45 contract price, catalog=$50 → Shows $45
- Example 2: VIP customer segment 20% off, base=$100 → Shows $80
- Example 3: Regular customer, no special pricing, base=$50 → Shows $50

**Affected Screens:**
- Product listing pages - Price display
- Product detail pages - Price calculation
- Cart - Line item pricing
- Checkout - Final price validation

**Validation Requirements:**
- Contract prices must be within valid date range
- Segment assignment must be current
- Price must be greater than $0 (unless free)
- Currency must match customer's locale

**Error Handling:**
- Error condition: No valid price found
- Error message: "Price temporarily unavailable. Please contact customer service."

**Exceptions:**
- Free products bypass pricing hierarchy
- Bundle components may have special pricing
- Clearance items may override hierarchy

**Business Rationale:**
Ensures consistent pricing logic, honors negotiated contracts first, rewards loyal customers, maintains profitability across channels.

---

### BR-PRICE-002: Volume/Tiered Pricing Calculation

**Description:**
Products can have multiple price points based on quantity purchased.

**Trigger Condition:**
- Quantity changed in cart
- Bulk order form submitted
- B2B quick order entry

**Rule Logic:**
```
IF quantity >= tier_5_min (1000+) THEN apply tier_5_price
ELSE IF quantity >= tier_4_min (500+) THEN apply tier_4_price
ELSE IF quantity >= tier_3_min (100+) THEN apply tier_3_price
ELSE IF quantity >= tier_2_min (50+) THEN apply tier_2_price
ELSE IF quantity >= tier_1_min (10+) THEN apply tier_1_price
ELSE apply base_price

Additional rules:
- IF graduated_pricing THEN apply tier price only to quantities in that tier
- IF volume_pricing THEN apply tier price to entire quantity
- IF next_tier_gap < 10% THEN show "Buy X more for better price"
```

**Examples:**
- Example 1: Buy 1-9 @ $10, 10-49 @ $9, 50+ @ $8. Customer buys 15 → $9 each
- Example 2: Graduated: 1-10 @ $10, 11-20 @ $9. Buy 15 → (10×$10 + 5×$9) = $145
- Example 3: Customer at 48 units → Shows "Buy 2 more for $8/unit pricing"

**Affected Screens:**
- Product detail - Pricing table display
- Cart - Dynamic price updates
- B2B quick order - Bulk pricing indicators

**Validation Requirements:**
- Tiers must not overlap
- Higher quantities must have equal or lower price
- Minimum quantities must be achievable
- Display savings amount/percentage

**Error Handling:**
- Error condition: Invalid tier configuration
- Error message: "Volume pricing unavailable. Using standard pricing."

**Exceptions:**
- Contract prices may override volume tiers
- Promotional prices might not allow volume discounts
- Some products excluded from tiering

**Business Rationale:**
Encourages larger purchases, rewards bulk buyers, competes with wholesale channels, improves order value.

---

### BR-PRICE-003: Promotional Discount Application

**Description:**
Rules for applying promotional discounts to products and orders.

**Trigger Condition:**
- Promo code entered
- Automatic promotion triggered
- Cart meets promotion criteria

**Rule Logic:**
```
Promotion Types and Application:
1. Percentage off: price × (1 - discount_percentage)
2. Fixed amount off: price - discount_amount
3. BOGO: If quantity >= 2, make cheapest free
4. Buy X Get Y: If has X products, add Y free
5. Threshold discount: If cart >= threshold, apply discount
6. Bundle discount: Special price for product combination
7. Category discount: Applies to all items in category
8. Stacking rules:
   - IF exclusive_promotion THEN no other promotions
   - IF stackable AND same_type THEN use best only
   - IF stackable AND different_type THEN apply in order
   - Maximum stack: 3 promotions
```

**Examples:**
- Example 1: 20% off + $10 off coupon → Apply 20% first, then $10
- Example 2: BOGO + 25% off → Exclusive, customer gets better deal
- Example 3: Category sale 30% + member 10% → Stacks to 37% off

**Affected Screens:**
- Cart - Promotion summary
- Checkout - Discount breakdown
- Product pages - Sale badges

**Validation Requirements:**
- Validate promotion dates
- Check customer eligibility
- Verify product inclusion
- Calculate stacking correctly

**Error Handling:**
- Error condition: Promotion cannot be applied
- Error message: "This promotion cannot be combined with other offers"

**Exceptions:**
- Employee discounts may stack differently
- Clearance items often excluded
- B2B contract prices typically exclude promotions

**Business Rationale:**
Drives sales through targeted offers, clears inventory, rewards loyalty, while maintaining profitability controls.

---

### BR-PRICE-004: Dynamic Pricing Rules

**Description:**
Prices can change based on various factors including time, demand, and inventory.

**Trigger Condition:**
- Scheduled price change
- Inventory level threshold
- Demand spike detected
- Competitor price change

**Rule Logic:**
```
IF flash_sale_active AND within_time_window THEN use flash_price
ELSE IF inventory_level < 10% THEN increase_price by scarcity_factor
ELSE IF inventory_level > 200% of normal THEN decrease_price by clearance_factor
ELSE IF peak_demand_detected THEN apply surge_pricing (max 150% base)
ELSE IF competitor_price_lower AND match_enabled THEN match_competitor
ELSE IF happy_hour_window THEN apply time_based_discount
ELSE IF weekend_pricing THEN use weekend_rate
ELSE use standard_price
```

**Examples:**
- Example 1: Flash sale 2-4 PM, regular=$50 → Shows $35 during window
- Example 2: Only 5 units left, base=$100 → Shows $120 (scarcity pricing)
- Example 3: Competitor at $45, we're at $50 → Auto-match to $45

**Affected Screens:**
- All price displays - Real-time updates
- Cart - Price change notifications
- Product pages - Countdown timers

**Validation Requirements:**
- Price changes must be logged
- Cannot exceed min/max boundaries
- Must honor prices already in cart for 15 minutes
- Competitor matching requires verification

**Error Handling:**
- Error condition: Dynamic pricing calculation fails
- Error message: System falls back to base price

**Exceptions:**
- B2B contract prices don't change dynamically
- Regulated products may have restrictions
- Subscriptions lock in pricing

**Business Rationale:**
Maximizes revenue through demand-based pricing, manages inventory levels, remains competitive, creates urgency.

---

### BR-PRICE-005: Currency Conversion and Display

**Description:**
Multi-currency support with proper conversion and display rules.

**Trigger Condition:**
- Customer selects different currency
- Geographic location detected
- International customer login

**Rule Logic:**
```
IF customer_currency != base_currency THEN
  converted_price = base_price × exchange_rate × (1 + conversion_margin)

Rounding rules:
- USD/EUR/GBP: Round to nearest 0.01
- JPY/KRW: Round to nearest integer
- Always round up for customer price
- Round down for refunds

Display rules:
- Show currency symbol according to locale
- Include country code for ambiguous symbols ($)
- Show original price on hover/tap
- Update exchange rates daily at 00:00 UTC
```

**Examples:**
- Example 1: $100 USD → €85 EUR (rate: 0.85) → Display: €85.00
- Example 2: $49.99 USD → ¥5,435 JPY → Display: ¥5,435
- Example 3: Refund €85.67 → $100.50 (round down)

**Affected Screens:**
- All price displays
- Currency selector
- Checkout payment

**Validation Requirements:**
- Valid ISO currency codes
- Exchange rates less than 24 hours old
- Consistent currency throughout session
- Payment processor support for currency

**Error Handling:**
- Error condition: Exchange rate unavailable
- Error message: "Prices shown in USD. Local currency at checkout."

**Exceptions:**
- B2B may have fixed currency contracts
- Some payment methods require specific currencies
- Cryptocurrencies have special handling

**Business Rationale:**
Enables global sales, reduces checkout friction, provides transparency, manages foreign exchange risk.

---

### BR-PRICE-006: Contract and Negotiated Pricing

**Description:**
B2B customers can have individually negotiated prices that override all other pricing.

**Trigger Condition:**
- B2B customer login
- Contract price check
- Purchase order creation

**Rule Logic:**
```
IF contract_active AND within_date_range THEN
  IF SKU has specific_contract_price THEN use contract_price
  ELSE IF category has contract_discount THEN apply category_discount
  ELSE IF blanket_discount exists THEN apply to eligible items

Contract validation:
- Check contract start and end dates
- Verify credit limit not exceeded
- Confirm authorized purchaser
- Validate against contract terms (min order, etc.)

Price lock rules:
- Quoted prices valid for quote_validity_period (default 30 days)
- PO prices locked once approved
- Contract renewals may update pricing
```

**Examples:**
- Example 1: Contract price $45 for SKU-123, retail=$60 → Uses $45
- Example 2: 25% off category "Electronics" in contract → Applied to all electronics
- Example 3: Contract expired yesterday → Reverts to standard B2B pricing

**Affected Screens:**
- B2B product catalog
- PO creation screen
- Contract management admin

**Validation Requirements:**
- Contract must be signed and active
- Customer account in good standing
- Within credit limits
- Authorized user

**Error Handling:**
- Error condition: Contract expired
- Error message: "Contract pricing expired. Please contact your account manager."

**Exceptions:**
- Emergency orders may bypass contracts
- Spot purchases outside contract allowed
- Government contracts have special rules

**Business Rationale:**
Maintains B2B relationships, ensures contract compliance, provides predictable pricing, enables volume commitments.

---

### BR-PRICE-007: Subscription Pricing Models

**Description:**
Special pricing rules for subscription-based products and services.

**Trigger Condition:**
- Subscription product selected
- Billing cycle change
- Renewal processing

**Rule Logic:**
```
Subscription price calculation:
- IF annual_billing THEN monthly_price × 12 × annual_discount
- IF trial_period THEN first_period_price = trial_price
- IF promotional_rate THEN initial_periods at promo_price
- IF loyalty_duration > threshold THEN apply retention_discount

Billing cycles:
- Daily (min 7 days)
- Weekly
- Monthly (most common)
- Quarterly
- Semi-annual
- Annual

Price changes:
- Existing subscriptions grandfather for 12 months
- Price increases require 30-day notice
- Downgrades prorate immediately
- Upgrades bill immediately or prorate
```

**Examples:**
- Example 1: $10/month or $100/year → Annual saves $20
- Example 2: First 3 months at $5, then $15/month
- Example 3: Customer for 2 years → 10% loyalty discount applied

**Affected Screens:**
- Subscription product pages
- Subscription management
- Billing history

**Validation Requirements:**
- Valid payment method required
- Terms acceptance mandatory
- Renewal date calculation
- Proration accuracy

**Error Handling:**
- Error condition: Invalid billing cycle
- Error message: "Please select a valid billing frequency"

**Exceptions:**
- Enterprise subscriptions negotiated individually
- Lifetime subscriptions have one-time pricing
- Educational discounts may apply

**Business Rationale:**
Predictable recurring revenue, customer lifetime value optimization, reduces churn through commitments, competitive with SaaS models.

---

### BR-PRICE-008: Minimum and Maximum Price Constraints

**Description:**
All prices must fall within defined boundaries for legal and business reasons.

**Trigger Condition:**
- Price calculation
- Discount application
- Admin price override

**Rule Logic:**
```
Global constraints:
- Minimum price: $0.01 (except free items)
- Maximum price: $999,999.99
- Maximum discount: 90% off regular price

Category constraints:
- Luxury items: Max discount 50%
- Electronics: MAP (Minimum Advertised Price) enforcement
- Pharmacy: Regulated price ranges
- Alcohol: Minimum pricing laws by region

Calculation order:
1. Apply all discounts
2. Check against minimums
3. If below minimum, set to minimum
4. If above maximum, flag for review
5. Log any constraint violations
```

**Examples:**
- Example 1: $10 item with 95% discount → Limited to 90% ($1 minimum)
- Example 2: Electronics MAP $299, discount would make $250 → Stays at $299
- Example 3: Admin sets price to $0.001 → Adjusted to $0.01

**Affected Screens:**
- Admin pricing tools
- Discount configuration
- Price display everywhere

**Validation Requirements:**
- Validate against MAP agreements
- Check regional regulations
- Prevent negative prices
- Alert on unusual prices

**Error Handling:**
- Error condition: Price violates constraint
- Error message: "Price adjusted to meet minimum requirements"

**Exceptions:**
- Free samples allowed with approval
- Penny auctions have special rules
- Charitable donations different

**Business Rationale:**
Maintains brand value, ensures legal compliance, prevents pricing errors, protects manufacturer relationships.

---

### BR-PRICE-009: Price Match Guarantee

**Description:**
Rules for matching competitor prices when requested by customers.

**Trigger Condition:**
- Customer requests price match
- Automated competitor price check
- Customer service override

**Rule Logic:**
```
Eligibility criteria:
- Identical product (same SKU/model)
- Sold by authorized retailer
- Currently in stock at competitor
- Includes shipping cost in comparison
- Within 14 days of purchase

Exclusions:
- Marketplace sellers
- Auction sites
- Clearance/liquidation prices
- Member-only prices
- Bundle prices
- International retailers

Process:
1. Verify competitor price
2. Check eligibility criteria
3. Calculate match price
4. Apply as manual discount
5. Log for reporting
6. Limit 1 match per item per customer
```

**Examples:**
- Example 1: Amazon has for $45, we're $50 → Match to $45
- Example 2: eBay auction at $30 → Not eligible (auction)
- Example 3: Costco member price $40 → Not eligible (membership required)

**Affected Screens:**
- Customer service tools
- Price match request form
- Order adjustment screen

**Validation Requirements:**
- Proof of competitor price
- Valid URL or screenshot
- Manual verification for high-value
- Manager approval over threshold

**Error Handling:**
- Error condition: Cannot verify competitor price
- Error message: "Unable to verify competitor price. Please contact customer service."

**Exceptions:**
- Black Friday excluded
- Launch day products excluded
- B2B customers use contract prices

**Business Rationale:**
Remains competitive, reduces cart abandonment, builds trust, retains customers while controlling margin impact.

---

### BR-PRICE-010: Loyalty and Points Pricing

**Description:**
Integration of loyalty points as currency or discount mechanism.

**Trigger Condition:**
- Customer has loyalty points
- Points redemption selected
- Earning calculation

**Rule Logic:**
```
Points earning:
- Standard: 1 point per $1 spent
- Silver tier: 1.5 points per $1
- Gold tier: 2 points per $1
- Platinum tier: 3 points per $1
- Promotional periods: Up to 5x points

Points redemption:
- 100 points = $1 discount
- Minimum redemption: 500 points
- Maximum per order: 50% of order value
- Cannot combine with certain promotions
- Points expire after 12 months of inactivity

Special rules:
- Gift cards don't earn points
- Points purchases earn at 50% rate
- Returns deduct points earned
- Tier qualification based on annual spend
```

**Examples:**
- Example 1: $100 order, Gold tier → Earns 200 points
- Example 2: 5000 points available → Can redeem for $50 discount
- Example 3: $80 order, wants to use 10000 points → Limited to $40 (50%)

**Affected Screens:**
- Cart - Points redemption option
- Checkout - Points/cash combination
- Account - Points balance display

**Validation Requirements:**
- Sufficient points balance
- Valid points (not expired)
- Redemption limits enforced
- Real-time balance updates

**Error Handling:**
- Error condition: Insufficient points
- Error message: "You need X more points for this redemption"

**Exceptions:**
- Special promotions may have different ratios
- VIP customers may have better rates
- B2B typically excluded from points

**Business Rationale:**
Drives loyalty and repeat purchases, increases customer lifetime value, provides flexible discount mechanism, creates engaged customer base.

---

## Cross-Functional Price Calculation

### Standard Price Calculation Flow
1. Get base product price
2. Apply customer segment pricing
3. Apply volume/tier discounts
4. Apply active promotions
5. Apply loyalty discounts
6. Check price constraints
7. Apply taxes
8. Display in customer currency

### Price Display Requirements
- Always show currency
- Include/exclude tax based on region
- Show original price if discounted
- Display savings amount
- Update real-time for dynamic pricing
- Mobile: Abbreviated format allowed

### Price Audit Requirements
All price changes must log:
- Original price
- New price
- Reason for change
- User/system that made change
- Timestamp
- Affected customer segments

### Integration Dependencies
- Exchange rate service
- Tax calculation service
- Competitor price feeds
- Inventory levels
- Customer segment service
- Loyalty points system
- Contract management system

---

**Document Version**: 1.0
**Last Updated**: November 19, 2024
**Next Review**: Q1 2025
**Owner**: Pricing Strategy Team