# Business Rules - Shipping Calculation

## Document Metadata
- **Document ID**: BR-DOC-014
- **Version**: 1.0
- **Date**: November 19, 2024
- **Related Screens**: MOB-CHK-001, WEB-CHK-001, ADMIN-SET-003
- **Related Use Cases**: UC-018, UC-007, UC-008
- **Related Requirements**: BR-CO-003, BR-IT-001

## Business Rules

### BR-SHIP-001: Shipping Method Eligibility

**Description:**
Available shipping methods are determined by product characteristics, destination, and business rules.

**Trigger Condition:**
- Shipping address entered
- Cart contents evaluated
- Checkout shipping step
- Method selection

**Rule Logic:**
```
Method Availability:
Standard Ground:
  - Available everywhere
  - 5-7 business days
  - Most economical

Express/2-Day:
  - Major cities only
  - 2 business days
  - Not available for PO boxes

Next Day/Overnight:
  - Limited zip codes
  - By cutoff time (2 PM)
  - Premium pricing

Same Day:
  - Metro areas only
  - Order by 12 PM
  - Limited products

Restrictions:
IF has_hazmat_items THEN
  Ground only
ELSE IF has_oversized THEN
  Freight only
ELSE IF rural_address THEN
  No same/next day
ELSE IF po_box THEN
  USPS only
END IF
```

**Examples:**
- Example 1: Battery in cart → Only ground shipping shown
- Example 2: NYC address, order at 11 AM → Same day available
- Example 3: PO Box address → Only USPS options

**Affected Screens:**
- Shipping method selection
- Cart shipping estimate
- Product page delivery promise
- Checkout options

**Validation Requirements:**
- Address classification
- Product compatibility
- Cutoff time checking
- Service availability

**Error Handling:**
- Error condition: No shipping methods available
- Error message: "No shipping options available to this address"

**Exceptions:**
- Military addresses special handling
- International different rules
- B2B may have contracts

**Business Rationale:**
Manages customer expectations, ensures safe delivery, optimizes costs, maintains service quality.

---

### BR-SHIP-002: Shipping Rate Calculation

**Description:**
Shipping rates are calculated based on multiple factors including weight, dimensions, distance, and method.

**Trigger Condition:**
- Shipping method selected
- Address confirmed
- Cart finalized
- Rate quote needed

**Rule Logic:**
```
Rate Calculation Factors:
- Weight (actual vs dimensional)
- Package dimensions
- Distance/zones
- Delivery speed
- Fuel surcharges
- Residential surcharge
- Insurance/signature

Calculation Method:
base_rate = carrier_rate(weight, zone, service)
dimensional_weight = (L × W × H) / 139
billable_weight = MAX(actual_weight, dimensional_weight)

total_rate = base_rate
  + fuel_surcharge (10-20%)
  + residential_fee (if applicable)
  + signature_fee (if required)
  + insurance (if valuable)
  + handling_fee

Free Shipping Rules:
IF order_total >= free_threshold THEN
  shipping_cost = 0
ELSE IF customer_tier = "VIP" THEN
  shipping_cost = 0
ELSE IF promotion_active THEN
  Apply discount
END IF
```

**Examples:**
- Example 1: 5 lbs, zone 5, ground → $12.50 + fuel → $14.00
- Example 2: Large box, 2 lbs → Dimensional weight applies → $18.00
- Example 3: Order $75, free threshold $50 → Free shipping

**Affected Screens:**
- Shipping calculator
- Cart estimates
- Checkout rates
- Order confirmation

**Validation Requirements:**
- Accurate weight data
- Dimension tracking
- Zone calculation
- Rate table current

**Error Handling:**
- Error condition: Cannot calculate rate
- Error message: "Shipping will be calculated after review"

**Exceptions:**
- Flat rate options
- Promotional rates
- Contract rates for B2B

**Business Rationale:**
Accurate cost recovery, competitive rates, margin protection, customer satisfaction.

---

### BR-SHIP-003: Free Shipping Thresholds

**Description:**
Free shipping is offered based on order value, customer segment, and promotions.

**Trigger Condition:**
- Cart value checked
- Customer segment identified
- Promotion applied
- Threshold evaluated

**Rule Logic:**
```
Threshold Rules:
Standard Customers:
- Domestic: $50 minimum
- Express: $150 minimum
- International: $200 minimum

Customer Segments:
- VIP/Platinum: Always free
- Gold: $25 minimum
- Silver: $35 minimum
- New customers: $75 minimum

Product Exclusions:
- Oversized items
- Hazmat products
- Freight shipments
- Special handling items

Dynamic Thresholds:
IF cart_value < threshold THEN
  message = "Add $X for free shipping"
  suggest_products(value = X)
ELSE
  apply_free_shipping
END IF

Promotional Periods:
- Holiday: Lower thresholds
- Flash sales: No minimum
- Member days: Exclusive free
```

**Examples:**
- Example 1: Cart $45, need $50 → "Add $5 for free shipping"
- Example 2: VIP customer, any amount → Free shipping
- Example 3: Flash sale active → Free shipping no minimum

**Affected Screens:**
- Cart messaging
- Product pages
- Checkout shipping
- Promotional banners

**Validation Requirements:**
- Real-time threshold checking
- Clear messaging
- Segment verification
- Exclusion handling

**Error Handling:**
- Error condition: Threshold calculation error
- Error message: Standard shipping rates apply

**Exceptions:**
- Some items never qualify
- B2B different thresholds
- Subscription orders waived

**Business Rationale:**
Increases average order value, competitive necessity, customer loyalty reward, marketing tool.

---

### BR-SHIP-004: Multi-Package Shipment Rules

**Description:**
Orders may ship in multiple packages based on various factors.

**Trigger Condition:**
- Multiple items ordered
- Different warehouses
- Size/weight limits
- Product compatibility

**Rule Logic:**
```
Split Shipment Triggers:
- Items from different warehouses
- Combined weight > 50 lbs
- Combined size > carrier limits
- Incompatible products (hazmat + regular)
- Different delivery speeds selected

Package Optimization:
WHILE items_to_pack:
  Create new package
  WHILE package_not_full AND items_remain:
    Add compatible items
    Check weight limit
    Check dimension limit
  END WHILE
  Calculate package rate
END WHILE

Consolidation Rules:
- Same warehouse preferred
- Compatible items together
- Minimize package count
- Consider shipping cost

Customer Communication:
- Show expected packages
- Separate tracking numbers
- Explain split reason
- Single shipping charge
```

**Examples:**
- Example 1: 3 items, 2 warehouses → 2 packages
- Example 2: 75 lbs total → Split into 2 packages
- Example 3: Battery + clothing → Separate packages required

**Affected Screens:**
- Checkout package preview
- Shipment notifications
- Tracking information
- Order details

**Validation Requirements:**
- Weight limits enforced
- Compatibility checked
- Optimization run
- Clear communication

**Error Handling:**
- Error condition: Cannot optimize packages
- Error message: "Your order will ship in multiple packages"

**Exceptions:**
- Gift orders prefer single package
- Express all together if possible
- International minimize splits

**Business Rationale:**
Optimizes shipping costs, ensures compliance, manages carrier limits, improves delivery success.

---

### BR-SHIP-005: International Shipping Rules

**Description:**
International shipments require special handling for customs, duties, and delivery options.

**Trigger Condition:**
- International address
- Cross-border shipment
- Export validation
- Customs forms needed

**Rule Logic:**
```
International Methods:
- Economy: 10-21 days, no tracking
- Standard: 7-14 days, basic tracking
- Express: 3-5 days, full tracking
- DHL/FedEx: 2-3 days, premium

Restrictions:
- Prohibited items list
- Country-specific bans
- Value limits ($2000)
- Quantity limits
- License requirements

Customs Documentation:
- Commercial invoice
- CN22/CN23 forms
- Export declarations
- Certificate of origin
- Dangerous goods declaration

Duty/Tax Options:
DAP (Delivered at Place):
  Customer pays on delivery
  We provide estimate

DDP (Delivered Duty Paid):
  We prepay duties
  Include in checkout price
```

**Examples:**
- Example 1: Ship to UK, DDP → Include VAT and duties in price
- Example 2: Restricted item to Australia → Not available for shipping
- Example 3: Express to Japan → 3-day delivery with tracking

**Affected Screens:**
- International checkout
- Customs forms generation
- Shipping options
- Duty calculator

**Validation Requirements:**
- Country restrictions
- Product eligibility
- Value limits
- Documentation complete

**Error Handling:**
- Error condition: Country not served
- Error message: "Shipping not available to this country"

**Exceptions:**
- Military APO/FPO different
- Some countries limited service
- Trade agreements affect duties

**Business Rationale:**
Enables global sales, compliance with regulations, competitive international offering, customer transparency.

---

### BR-SHIP-006: Expedited Shipping Rules

**Description:**
Expedited shipping options have specific cutoffs, availability, and pricing rules.

**Trigger Condition:**
- Expedited option selected
- Time check performed
- Availability verified
- Order placed

**Rule Logic:**
```
Cutoff Times (Local):
Same Day: 12:00 PM
Next Day: 2:00 PM
Two Day: 11:59 PM

Availability Rules:
IF current_time > cutoff THEN
  Push to next available day
  Show new delivery date
ELSE IF weekend_order THEN
  Monday delivery earliest
ELSE IF holiday THEN
  Skip holiday in calculation
END IF

Pricing Premium:
Same Day: Base + 300%
Next Day: Base + 200%
Two Day: Base + 50%

Eligibility:
- In-stock items only
- Weight < 30 lbs
- Value < $5000
- Metro areas only (same day)
- No hazmat/restricted items
```

**Examples:**
- Example 1: Order 3 PM, next day selected → Delivery day after tomorrow
- Example 2: Friday 1 PM, next day → Monday delivery
- Example 3: Same day in rural area → Not available

**Affected Screens:**
- Shipping method selection
- Delivery date display
- Cutoff time warnings
- Order confirmation

**Validation Requirements:**
- Real-time cutoff checking
- Time zone handling
- Calendar integration
- Availability verification

**Error Handling:**
- Error condition: Missed cutoff
- Error message: "Order by [time] for [service] delivery"

**Exceptions:**
- VIP extended cutoffs
- B2B different times
- Some products excluded

**Business Rationale:**
Premium service offering, competitive advantage, revenue generation, customer urgency needs.

---

### BR-SHIP-007: Shipping Zones and Distance

**Description:**
Shipping zones determine rates based on distance from fulfillment center to destination.

**Trigger Condition:**
- Address entered
- Fulfillment center assigned
- Rate calculation
- Zone lookup

**Rule Logic:**
```
Zone Determination:
- Zone 1-2: Local (same state/adjacent)
- Zone 3-4: Regional (500-1000 miles)
- Zone 5-6: Cross-country (1000-2000 miles)
- Zone 7-8: Far/remote (2000+ miles)
- Zone 9: Offshore territories

Zone Calculation:
origin_zip = fulfillment_center.zip
destination_zip = customer.zip
zone = carrier_zone_lookup(origin_zip, destination_zip)

Rate Impact:
Zone 1-2: Base rate
Zone 3-4: Base × 1.3
Zone 5-6: Base × 1.6
Zone 7-8: Base × 2.0
Zone 9: Base × 2.5

Multi-Warehouse:
- Calculate from each warehouse
- Choose optimal based on:
  - Lowest cost
  - Fastest delivery
  - Inventory availability
```

**Examples:**
- Example 1: CA warehouse to CA address → Zone 2, lowest rate
- Example 2: NY warehouse to CA address → Zone 8, highest rate
- Example 3: Multiple warehouses → Ship from closest with stock

**Affected Screens:**
- Shipping calculator
- Rate display
- Warehouse selection
- Admin shipping config

**Validation Requirements:**
- Accurate zone tables
- Warehouse locations current
- Zip code validation
- Optimal routing

**Error Handling:**
- Error condition: Zone cannot be determined
- Error message: Use highest zone as default

**Exceptions:**
- Flat rate shipping ignores zones
- Some carriers different zones
- International separate system

**Business Rationale:**
Accurate cost calculation, optimal fulfillment, competitive shipping rates, margin protection.

---

### BR-SHIP-008: Delivery Date Calculation

**Description:**
Accurate delivery dates are calculated based on processing time, shipping method, and calendar.

**Trigger Condition:**
- Shipping method selected
- Order placed
- Delivery promise needed
- Tracking updated

**Rule Logic:**
```
Delivery Calculation:
delivery_date = order_date
  + processing_time (1-2 days)
  + transit_time (varies by method)
  + calendar_adjustments

Processing Time:
- In-stock: 1 business day
- Custom/personalized: 3-5 days
- Backorder: Per availability
- Drop-ship: Vendor dependent

Transit Time:
- Ground: 5-7 business days
- Express: 2-3 business days
- Next Day: 1 business day
- Same Day: 0 days

Calendar Adjustments:
- Skip weekends
- Skip holidays
- Carrier-specific holidays
- Weather delays (if known)

Display Format:
"Delivered by [Day], [Date]"
"Estimated delivery: [Date Range]"
```

**Examples:**
- Example 1: Monday order, ground shipping → Delivered by next Monday
- Example 2: Friday order, next day → Delivered Monday (skip weekend)
- Example 3: Order before holiday → Add holiday to calculation

**Affected Screens:**
- Product pages (promise)
- Cart (estimate)
- Checkout (confirmation)
- Tracking (updates)

**Validation Requirements:**
- Business day calculation
- Holiday calendar current
- Carrier schedules
- Time zone handling

**Error Handling:**
- Error condition: Cannot calculate date
- Error message: "Estimated delivery 5-10 business days"

**Exceptions:**
- International less precise
- Rural areas may add days
- Peak season delays

**Business Rationale:**
Sets customer expectations, reduces inquiries, competitive advantage, improves satisfaction.

---

### BR-SHIP-009: Special Handling Requirements

**Description:**
Certain products require special shipping handling with additional rules and fees.

**Trigger Condition:**
- Special product in cart
- Handling requirements checked
- Shipping calculated
- Carrier selected

**Rule Logic:**
```
Special Handling Types:
Fragile Items:
- Extra packaging required
- "Fragile" labels
- Insurance recommended
- No ground for high-value

Hazmat/Dangerous Goods:
- Ground shipping only
- Hazmat fee ($30-50)
- Special documentation
- Limited carriers

Temperature Controlled:
- Cold chain required
- Express shipping only
- Insulated packaging
- Monitor included

High Value (>$1000):
- Signature required
- Insurance mandatory
- Adult signature
- Declared value fee

Oversized/Freight:
- LTL freight required
- Liftgate service
- Residential surcharge
- Appointment delivery
```

**Examples:**
- Example 1: Perfume (hazmat) → Ground only + $30 fee
- Example 2: $2000 electronics → Signature + insurance required
- Example 3: Refrigerated medicine → Express with cold pack

**Affected Screens:**
- Product shipping info
- Cart special requirements
- Checkout handling fees
- Delivery instructions

**Validation Requirements:**
- Product flags checked
- Carrier capabilities
- Documentation requirements
- Fee calculation

**Error Handling:**
- Error condition: Cannot ship special handling
- Error message: "Special shipping requirements. Contact customer service."

**Exceptions:**
- B2B may have exemptions
- Some addresses not eligible
- Carrier limitations apply

**Business Rationale:**
Ensures safe delivery, regulatory compliance, protects high-value items, manages liability.

---

### BR-SHIP-010: Shipping Promotions and Discounts

**Description:**
Shipping promotions can be applied based on various triggers and conditions.

**Trigger Condition:**
- Promotion code entered
- Automatic promotion triggered
- Customer segment qualified
- Special period active

**Rule Logic:**
```
Promotion Types:
- Free shipping (no minimum)
- Reduced threshold free shipping
- Flat rate shipping ($5, $10)
- Percentage off shipping (50% off)
- Upgraded shipping (free express)
- BOGO shipping (ship 2 for price of 1)

Application Priority:
1. Customer segment benefits
2. Promotional codes
3. Automatic promotions
4. Standard rules

Stacking Rules:
- Free shipping doesn't stack
- Best promotion applies
- Segment + promo may combine
- Maximum 1 shipping promotion

Exclusions:
- International orders
- Freight shipments
- Hazmat products
- Express/Same day (unless specified)
```

**Examples:**
- Example 1: "FREESHIP" code → Free standard shipping
- Example 2: VIP + promo → VIP benefit applies (better)
- Example 3: Holiday free shipping → All orders qualify

**Affected Screens:**
- Promo code entry
- Shipping selection
- Cart promotions
- Checkout summary

**Validation Requirements:**
- Promotion validity
- Eligibility checking
- Correct application
- Clear messaging

**Error Handling:**
- Error condition: Promotion not applicable
- Error message: "Shipping promotion cannot be applied to this order"

**Exceptions:**
- Some products excluded
- Minimum order values may apply
- Time-limited availability

**Business Rationale:**
Drives conversions, seasonal campaigns, customer acquisition, competitive response.

---

## Cross-Functional Shipping Rules

### Shipping Integration Points
- Carrier APIs (FedEx, UPS, USPS, DHL)
- Address validation service
- Zone lookup tables
- Warehouse management system
- Order management system
- Tracking services

### Shipping Data Requirements
Store for each shipment:
- Carrier and service selected
- Tracking number(s)
- Actual weight and dimensions
- Shipping cost charged
- Actual shipping paid
- Delivery confirmation

### Performance Requirements
- Rate quotes: < 2 seconds
- Address validation: < 1 second
- Delivery calculation: Real-time
- Tracking updates: Every 4 hours

### Shipping SLAs
- Processing: 1-2 business days
- Ground delivery: 5-7 days
- Express delivery: 2-3 days
- Next day: By end of next business day
- International: Per service level

---

**Document Version**: 1.0
**Last Updated**: November 19, 2024
**Next Review**: Q1 2025
**Owner**: Fulfillment Team