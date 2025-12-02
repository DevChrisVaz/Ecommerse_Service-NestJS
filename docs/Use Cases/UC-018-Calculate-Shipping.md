# Use Case: Calculate Shipping

## Use Case ID
UC-018

## Use Case Name
Calculate Shipping

## Actor(s)
- Primary Actor: System
- Secondary Actors: Shipping Service, Customer, External Shipping APIs

## Preconditions
- Shipping configuration is set up
- Destination address available
- Cart contains shippable items
- Shipping service operational

## Postconditions
- Success: Shipping options calculated and displayed
- Failure: Default shipping or error message displayed

## Triggers
- Customer enters shipping address
- Cart contents change
- Customer requests shipping options
- Checkout process initiated

## Basic Flow (Happy Path)
1. System receives shipping calculation request
2. System gathers required data:
   - Origin address (warehouse location)
   - Destination address
   - Cart items with:
     * Weight
     * Dimensions
     * Quantity
     * Shipping class
     * Special handling needs
3. System validates address:
   - Checks address completeness
   - Validates ZIP/postal code
   - Confirms deliverability
4. System determines applicable items:
   - Filters shippable products
   - Groups by shipping class
   - Identifies special requirements
5. System calculates package details:
   - Total weight
   - Dimensional weight
   - Number of packages
   - Package dimensions
6. System checks shipping rules:
   - Free shipping thresholds
   - Shipping restrictions
   - Geographic limitations
   - Promotional shipping offers
7. System queries shipping rates:
   - Internal rate tables
   - Carrier APIs (UPS, FedEx, USPS)
   - Third-party shipping services
8. For each shipping method:
   - Calculates base rate
   - Applies surcharges
   - Adds handling fees
   - Applies discounts
9. System generates shipping options:
   - Standard shipping (5-7 days)
   - Express shipping (2-3 days)
   - Next day delivery
   - Same day (if available)
10. System returns shipping options with:
    - Method name
    - Delivery timeframe
    - Total cost
    - Carrier information
11. System caches results for session

## Alternative Flows

### Alternative Flow 1: Free Shipping Qualified
- **Condition**: Order meets free shipping threshold
- **Steps**:
  1. System calculates order subtotal
  2. Compares against threshold
  3. If qualified: Applies free shipping
  4. Shows "$0.00" for standard method
  5. Other expedited options still priced
  6. Displays "FREE SHIPPING" badge
  7. May exclude certain items

### Alternative Flow 2: Multiple Origin Shipping
- **Condition**: Items ship from different warehouses
- **Steps**:
  1. System identifies item locations
  2. Groups items by warehouse
  3. Calculates shipping per origin
  4. May combine into single rate
  5. Or shows split shipment options
  6. Indicates multiple packages
  7. Shows consolidated or separate delivery

### Alternative Flow 3: International Shipping
- **Condition**: Destination is international
- **Steps**:
  1. System detects international address
  2. Checks country restrictions
  3. Calculates customs/duties estimate
  4. Queries international carriers
  5. Adds international surcharges
  6. Shows extended delivery times
  7. Includes customs disclaimer
  8. May require additional documentation

### Alternative Flow 4: Oversized/Heavy Items
- **Condition**: Items require freight shipping
- **Steps**:
  1. System detects freight items
  2. Separates from standard shipping
  3. Calculates LTL/freight rates
  4. May require:
     - Lift gate service
     - Inside delivery
     - White glove service
  5. Shows freight options separately
  6. Longer delivery timeframes
  7. Special scheduling required

### Alternative Flow 5: Local Delivery/Pickup
- **Condition**: Customer near physical location
- **Steps**:
  1. System detects proximity to store
  2. Offers local options:
     - Store pickup (free)
     - Local delivery
     - Curbside pickup
  3. Shows available time slots
  4. No shipping calculation needed
  5. May require appointment
  6. Instant availability for pickup

### Alternative Flow 6: Subscription Shipping
- **Condition**: Subscription order shipping
- **Steps**:
  1. System identifies subscription
  2. Applies subscription shipping rules
  3. May include free shipping benefit
  4. Recurring shipping calculation
  5. Consistent delivery schedule
  6. Bundled shipment options
  7. Special subscription rates

### Alternative Flow 7: Perishable Items
- **Condition**: Temperature-controlled shipping needed
- **Steps**:
  1. System identifies perishable items
  2. Requires expedited shipping only
  3. Adds cold chain surcharges
  4. Limited to specific carriers
  5. Restricted delivery days
  6. No weekend delivery
  7. Additional packaging costs

## Exception Flows

### Exception 1: Invalid Address
- **Condition**: Address cannot be validated
- **Steps**:
  1. System cannot validate address
  2. Shows address error
  3. Suggests corrections
  4. May allow override
  5. Shows disclaimer for invalid
  6. Higher shipping rates may apply
  7. Customer assumes risk

### Exception 2: No Shipping Available
- **Condition**: Cannot ship to location
- **Steps**:
  1. System finds no carriers
  2. Shows "Cannot ship to location"
  3. Explains restrictions:
     - Geographic limitations
     - Product restrictions
     - Regulatory issues
  4. Suggests alternatives:
     - Different address
     - Remove restricted items

### Exception 3: Carrier API Failure
- **Condition**: External service unavailable
- **Steps**:
  1. API call times out
  2. System uses fallback:
     - Cached rates
     - Default rate tables
     - Flat rate shipping
  3. Shows estimated rates
  4. Disclaimer about accuracy
  5. Final rate at fulfillment

### Exception 4: Mixed Restrictions
- **Condition**: Cart has conflicting shipping needs
- **Steps**:
  1. System detects conflicts:
     - Hazmat and regular items
     - Different temperature needs
     - Size restrictions
  2. May require separate orders
  3. Shows split shipment requirement
  4. Additional costs explained

### Exception 5: Rate Calculation Error
- **Condition**: Cannot calculate accurate rate
- **Steps**:
  1. System encounters calculation error
  2. Shows "Contact for shipping quote"
  3. Allows order with pending rate
  4. Customer service follow-up
  5. Manual rate calculation
  6. Customer approval required

## Business Rules
- BR-CO-003: Delivery/fulfillment option selection
- Free shipping threshold: $50
- Maximum package weight: 150 lbs
- Dimensional weight factor: 139
- International shipping available to select countries
- Hazmat shipping restrictions apply
- Shipping promotions stackable with cart promotions
- Business days only for calculation
- Cut-off time for same-day: 12 PM

## Data Requirements
- Input Data:
  - Origin ZIP/postal code
  - Destination address
  - Item weights
  - Item dimensions
  - Quantities
  - Shipping classes
  - Cart value
  - Customer segment
- Output Data:
  - Shipping methods
  - Rates per method
  - Delivery timeframes
  - Carrier names
  - Service levels
  - Tracking availability
  - Insurance options
- Data Validation:
  - Address format
  - ZIP code validity
  - Weight limits
  - Dimension limits

## UI/UX Considerations
- Real-time calculation display
- Loading indicator during calculation
- Clear delivery timeframes
- Price comparison easy
- Free shipping indicator
- Delivery date estimation
- Mobile-responsive display
- Shipping calculator tool
- Map integration for local
- Progress bar to free shipping

## Security Considerations
- API key security
- Rate limiting on calculations
- Cache tampering prevention
- No PII in logs
- Secure API communications
- Input validation
- DoS attack prevention

## Performance Requirements
- Calculation time: <3 seconds
- Address validation: <1 second
- API response: <2 seconds
- Cache retrieval: <100ms
- Support 500 concurrent calculations
- 99.9% availability
- Fallback mechanism active

## Related Use Cases
- UC-005: Manage Shopping Cart
- UC-007: Guest Checkout
- UC-008: Registered User Checkout
- UC-042: Validate Address
- UC-070: Track Shipment
- UC-071: Generate Shipping Label

## Notes
- Consider shipping insurance options
- Real-time tracking integration
- Carbon-neutral shipping options
- Delivery appointment scheduling
- White glove service for premium
- Consolidated shipping for multiple orders
- Smart packaging optimization

## Acceptance Criteria
- [ ] Shipping calculates for valid addresses
- [ ] Multiple shipping options display
- [ ] Free shipping threshold works
- [ ] International shipping calculates
- [ ] Freight shipping handles correctly
- [ ] Local pickup option shows
- [ ] Invalid addresses handled
- [ ] API failures have fallback
- [ ] Caching improves performance
- [ ] Mixed restrictions detected
- [ ] Delivery timeframes accurate
- [ ] Promotional shipping applies
- [ ] Split shipments calculated
- [ ] Performance requirements met
- [ ] Mobile display responsive