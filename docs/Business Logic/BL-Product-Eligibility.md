# Business Rules - Product Eligibility & Visibility

## Document Metadata
- **Document ID**: BR-DOC-002
- **Version**: 1.0
- **Date**: November 19, 2024
- **Related Screens**: MOB-HOME-001, MOB-CAT-001, MOB-PROD-001, WEB-HOME-001, WEB-CAT-001, WEB-PROD-001
- **Related Use Cases**: UC-001, UC-002, UC-003
- **Related Requirements**: BR-PC-001 through BR-PC-006, BR-CA-001, BR-CS-001

## Business Rules

### BR-ELIG-001: Product Visibility by Customer Segment

**Description:**
Products are shown or hidden based on customer segment, account type, and business rules.

**Trigger Condition:**
- Catalog browsing
- Search results display
- Product page access
- Category filtering

**Rule Logic:**
```
Visibility Determination:
IF product.visibility = "PUBLIC" THEN
  Show to all users
ELSE IF product.visibility = "MEMBERS_ONLY" THEN
  IF customer.is_registered THEN show
ELSE IF product.visibility = "B2B_ONLY" THEN
  IF customer.account_type = "B2B" THEN show
ELSE IF product.visibility = "VIP_ONLY" THEN
  IF customer.tier IN ["VIP", "PLATINUM"] THEN show
ELSE IF product.visibility = "SEGMENT_SPECIFIC" THEN
  IF customer.segment IN product.allowed_segments THEN show
ELSE IF product.visibility = "CONTRACT_ONLY" THEN
  IF customer.contract_includes_product THEN show
ELSE
  Hide product

Additional Visibility Rules:
- Hidden products not in search results
- Direct URL access shows "Product Not Available"
- Related products filtered by visibility
- Categories hide if all products hidden
```

**Examples:**
- Example 1: B2B-only product, B2C customer browsing → Not shown
- Example 2: VIP early access product, regular customer → Hidden
- Example 3: Contract item, customer has contract → Visible

**Affected Screens:**
- All product listing pages
- Search results
- Product detail pages
- Recommendation widgets

**Validation Requirements:**
- Customer segment identified
- Product visibility flags checked
- Real-time evaluation
- Consistent across channels

**Error Handling:**
- Error condition: Unauthorized product access
- Error message: "This product is not available for your account"

**Exceptions:**
- Admin users see all products
- Customer service can view for support
- Preview mode for testing

**Business Rationale:**
Enables targeted product offerings, supports B2B contracts, creates exclusivity for VIP customers, manages product launches.

---

### BR-ELIG-002: Geographic Restrictions

**Description:**
Products may be restricted based on customer location due to legal, shipping, or business constraints.

**Trigger Condition:**
- Customer location detected
- Shipping address entered
- Product page viewed
- Cart validation

**Rule Logic:**
```
Geographic Eligibility:
IF product.geographic_restrictions EXISTS THEN
  IF restriction_type = "WHITELIST" THEN
    IF customer.location NOT IN allowed_locations THEN restrict
  ELSE IF restriction_type = "BLACKLIST" THEN
    IF customer.location IN blocked_locations THEN restrict
  END IF
END IF

Restriction Levels:
- Country level (e.g., US only)
- State/Province level (e.g., not California)
- City level (e.g., NYC only)
- Postal code level (specific areas)
- Region level (e.g., EU, APAC)

Restriction Types:
- Legal (alcohol, tobacco, cannabis)
- Shipping (hazmat, batteries, aerosols)
- License (software, digital content)
- Business (market strategy)
- Regulatory (medical, pharmaceutical)

Location Detection:
Priority order:
1. Shipping address (most accurate)
2. Billing address
3. IP geolocation
4. User profile address
5. Default to restricted if unknown
```

**Examples:**
- Example 1: Alcohol product, ship to dry county → Restricted
- Example 2: Lithium batteries, ship to Alaska → Not available
- Example 3: EU-only product, US customer → Hidden from catalog

**Affected Screens:**
- Product listings (filtered)
- Product detail pages
- Cart validation
- Checkout address validation

**Validation Requirements:**
- Accurate location detection
- Clear restriction reasons
- Update with address changes
- Validate at checkout

**Error Handling:**
- Error condition: Restricted product in cart
- Error message: "This product cannot be shipped to your location due to [reason]"

**Exceptions:**
- Military bases special rules
- In-store pickup may bypass shipping restrictions
- B2B accounts may have exemptions

**Business Rationale:**
Ensures legal compliance, avoids shipping violations, manages market strategies, reduces return costs.

---

### BR-ELIG-003: Age Verification Requirements

**Description:**
Certain products require age verification before purchase.

**Trigger Condition:**
- Age-restricted product viewed
- Add to cart attempted
- Checkout initiated
- Account registration

**Rule Logic:**
```
Age Requirements by Category:
- Alcohol: 21+ (US), varies by country
- Tobacco/Vaping: 21+ (US)
- Cannabis: 21+ where legal
- Adult content: 18+
- Video games (M-rated): 17+
- Lottery/Gambling: 18+ or 21+ by jurisdiction
- Knives/Weapons: 18+
- Spray paint: 18+ in some areas

Verification Methods:
Level 1 (Self-declaration):
  - Checkbox confirmation
  - Birth date entry
  - Terms acceptance

Level 2 (Document verification):
  - ID upload required
  - Manual verification
  - Third-party service

Level 3 (In-person):
  - Delivery verification
  - Store pickup only
  - Signature required

Verification Persistence:
- Account level: Verified once, stored
- Session level: Per session verification
- Per purchase: Every transaction
- Annual reverification for some categories
```

**Examples:**
- Example 1: Wine purchase → Must verify 21+ before checkout
- Example 2: M-rated game → Verify 17+ at account creation
- Example 3: Tobacco products → ID verification required

**Affected Screens:**
- Age gate overlays
- Account registration
- Product detail pages
- Checkout verification

**Validation Requirements:**
- Age calculation from birth date
- Verification service integration
- Audit trail of verifications
- Clear messaging about requirements

**Error Handling:**
- Error condition: Under age requirement
- Error message: "You must be [age]+ to purchase this product"

**Exceptions:**
- Gift purchases may have different rules
- B2B accounts pre-verified
- Some jurisdictions stricter requirements

**Business Rationale:**
Legal compliance mandatory, avoids penalties and license loss, protects minors, maintains marketplace reputation.

---

### BR-ELIG-004: Bundle Component Eligibility

**Description:**
Bundle products require all components to be eligible for the customer to purchase.

**Trigger Condition:**
- Bundle product viewed
- Bundle added to cart
- Component availability change
- Customer segment change

**Rule Logic:**
```
Bundle Eligibility Check:
eligible = true
FOR each component IN bundle:
  IF NOT component.is_available THEN
    eligible = false
    reason = "Component unavailable"
  ELSE IF NOT customer.can_purchase(component) THEN
    eligible = false
    reason = "Component restricted"
  ELSE IF component.geographic_restricted THEN
    eligible = false
    reason = "Geographic restriction"
  END IF
END FOR

RETURN eligible

Bundle Types:
- Fixed bundles: All components required
- Flexible bundles: Choose X of Y components
- Progressive bundles: Base + optional add-ons
- Virtual bundles: System-created combinations

Component Rules:
- All components must be in stock
- All must be purchasable by customer
- Geographic restrictions apply to all
- Age restrictions apply to bundle
- Pricing locked at bundle level
```

**Examples:**
- Example 1: Computer bundle, monitor out of stock → Bundle unavailable
- Example 2: Game console bundle, controller restricted in region → Cannot purchase
- Example 3: All components available → Bundle can be purchased

**Affected Screens:**
- Bundle product pages
- Bundle configuration tools
- Cart bundle display
- Inventory management

**Validation Requirements:**
- Real-time component checking
- Clear unavailability reasons
- Cannot break apart fixed bundles
- Validate all components at checkout

**Error Handling:**
- Error condition: Bundle component unavailable
- Error message: "[Component] is unavailable, bundle cannot be purchased"

**Exceptions:**
- Pre-orders may allow future availability
- Substitutions allowed for some bundles
- B2B custom bundles different rules

**Business Rationale:**
Ensures complete bundle fulfillment, prevents partial shipments, maintains bundle value proposition, simplifies inventory management.

---

### BR-ELIG-005: Subscription Product Eligibility

**Description:**
Subscription products have specific eligibility requirements and restrictions.

**Trigger Condition:**
- Subscription product viewed
- Subscription added to cart
- Customer type checked
- Payment method selected

**Rule Logic:**
```
Subscription Requirements:
- Registered account required (no guest)
- Valid payment method on file
- Payment method must support recurring
- Billing address required
- Terms acceptance mandatory

Eligibility Checks:
IF NOT customer.is_registered THEN
  Show "Account required for subscriptions"
ELSE IF NOT customer.has_valid_payment THEN
  Show "Valid payment method required"
ELSE IF customer.has_active_subscription(same_product) THEN
  Show "Already subscribed to this product"
ELSE IF customer.subscription_limit_reached THEN
  Show "Maximum subscriptions reached"
ELSE IF geographic_restricted THEN
  Show "Not available in your region"
ELSE
  Allow subscription

Subscription Limits:
- Max active subscriptions: 10
- Max same category: 3
- Max total value: $1000/month
- Trial limit: 1 per product
- Family plan limits by household
```

**Examples:**
- Example 1: Guest user tries to subscribe → Prompted to create account
- Example 2: Customer has product subscription → Cannot duplicate
- Example 3: Customer at 10 subscriptions → Cannot add more

**Affected Screens:**
- Subscription product pages
- Subscription management
- Cart with subscriptions
- Checkout validation

**Validation Requirements:**
- Account status verification
- Payment method validation
- Duplicate subscription check
- Terms acceptance tracking

**Error Handling:**
- Error condition: Cannot add subscription
- Error message: Specific reason for ineligibility

**Exceptions:**
- B2B subscriptions different rules
- Gift subscriptions special handling
- Corporate/family plans higher limits

**Business Rationale:**
Ensures payment reliability, prevents subscription abuse, maintains service quality, reduces payment failures.

---

### BR-ELIG-006: Digital Product Licensing

**Description:**
Digital products have license-based eligibility and restrictions.

**Trigger Condition:**
- Digital product purchase
- License validation
- Download attempt
- License transfer

**Rule Logic:**
```
License Types:
- Single user: One device/user only
- Multi-user: Specific user count (e.g., 5 users)
- Site license: Unlimited for location
- Enterprise: Unlimited for organization
- Trial: Time or feature limited
- Educational: Verified education status

License Eligibility:
IF license_type = "EDUCATIONAL" THEN
  Require education verification
ELSE IF license_type = "ENTERPRISE" THEN
  Require business account
ELSE IF license_type = "UPGRADE" THEN
  Require base license ownership
ELSE IF license_count_exceeded THEN
  Block additional activation

License Restrictions:
- Geographic limitations by license
- Concurrent user limits
- Device activation limits
- Transfer restrictions
- Resale prohibitions
- Commercial use restrictions
```

**Examples:**
- Example 1: Educational software → Requires .edu email
- Example 2: 5-user license, 6th user tries → Blocked
- Example 3: Upgrade version → Must own base version

**Affected Screens:**
- Digital product pages
- License selection
- Download center
- License management

**Validation Requirements:**
- License availability check
- Existing license verification
- Activation counting
- Transfer validation

**Error Handling:**
- Error condition: License limit exceeded
- Error message: "Maximum activations reached for this license"

**Exceptions:**
- Volume licenses different rules
- Developer licenses special permissions
- Beta versions unrestricted

**Business Rationale:**
Protects intellectual property, ensures license compliance, enables different pricing models, prevents piracy.

---

### BR-ELIG-007: B2B Catalog Filtering

**Description:**
B2B customers see filtered catalogs based on contracts and negotiated terms.

**Trigger Condition:**
- B2B customer login
- Catalog access
- Search performed
- Category browsed

**Rule Logic:**
```
B2B Catalog Rules:
IF customer.has_contract THEN
  IF contract.catalog_type = "INCLUSIVE" THEN
    Show only products in contract
  ELSE IF contract.catalog_type = "EXCLUSIVE" THEN
    Hide products in exclusion list
  ELSE
    Show all with contract pricing
  END IF
ELSE
  Show standard B2B catalog
END IF

Catalog Customization:
- Custom categories for customer
- Department-specific catalogs
- Budget-approved items only
- Preferred vendor products
- Compliance-approved items

Filtering Hierarchy:
1. Contract catalog (highest priority)
2. Account-level catalog
3. Industry-specific catalog
4. Regional catalog
5. General B2B catalog
```

**Examples:**
- Example 1: Contract has 500 SKUs → Only these shown
- Example 2: Healthcare customer → Medical-safe products only
- Example 3: Government contract → GSA-approved items only

**Affected Screens:**
- B2B home page
- Category pages
- Search results
- Quick order forms

**Validation Requirements:**
- Contract validation
- Catalog assignment check
- Real-time filtering
- Accurate product counts

**Error Handling:**
- Error condition: No products available
- Error message: "No products match your contract. Contact your account manager."

**Exceptions:**
- Spot purchase allowances
- Emergency order overrides
- Cross-contract visibility for comparisons

**Business Rationale:**
Simplifies B2B purchasing, ensures contract compliance, reduces errors, improves buyer efficiency.

---

### BR-ELIG-008: Pre-Order and Backorder Eligibility

**Description:**
Products can be ordered before availability with specific rules and restrictions.

**Trigger Condition:**
- Out of stock product viewed
- Future product announced
- Backorder enabled
- Pre-order campaign

**Rule Logic:**
```
Pre-Order Rules:
- Must have announced release date
- Requires deposit or full payment
- Limited quantities may apply
- Cancellable until shipment
- Price may be guaranteed or TBD

Backorder Rules:
- Estimated restock date provided
- Customer can opt-in per product
- Automatic when stock arrives
- Can cancel anytime
- Price locked at order time

Eligibility:
IF product.pre_order_enabled THEN
  IF current_date < launch_date THEN
    IF pre_order_limit_reached THEN
      Show "Pre-order sold out"
    ELSE
      Allow pre-order
    END IF
  END IF
ELSE IF product.backorder_enabled THEN
  IF estimated_restock_date EXISTS THEN
    Allow backorder with date
  ELSE
    Show "Notify when available"
  END IF
END IF
```

**Examples:**
- Example 1: New iPhone announced → Pre-orders open with deposit
- Example 2: Popular toy out of stock → Backorder for next shipment
- Example 3: Limited edition reached limit → Pre-order closed

**Affected Screens:**
- Product detail pages
- Cart with pre-orders
- Order status tracking
- Inventory notifications

**Validation Requirements:**
- Date validation
- Quantity limit checking
- Payment authorization
- Communication preferences

**Error Handling:**
- Error condition: Pre-order limit exceeded
- Error message: "Pre-order quantity limit reached"

**Exceptions:**
- VIP customers priority pre-orders
- B2B different backorder terms
- Some products exclude pre-orders

**Business Rationale:**
Captures demand early, manages inventory investment, builds anticipation, competitive advantage.

---

### BR-ELIG-009: Product Substitution Rules

**Description:**
When products are unavailable, eligible substitutions may be offered.

**Trigger Condition:**
- Product out of stock
- Product discontinued
- Recall issued
- Better alternative available

**Rule Logic:**
```
Substitution Eligibility:
- Must be same category
- Equal or better specifications
- Equal or lower price
- Customer must opt-in
- Clear comparison provided

Automatic Substitution (if enabled):
IF original_unavailable THEN
  Find substitutes WHERE:
    category = original.category
    AND price <= original.price
    AND rating >= original.rating
    AND features >= original.features
  ORDER BY match_score DESC
  OFFER top 3 options
END IF

Substitution Types:
- Exact replacement (different brand)
- Upgrade (better product, same price)
- Alternative (similar function)
- Generic version
- Newer model
```

**Examples:**
- Example 1: Brand A soap out of stock → Offer Brand B equivalent
- Example 2: Old model discontinued → Offer new model at same price
- Example 3: Recalled product → Automatic safe replacement

**Affected Screens:**
- Out of stock notifications
- Product detail pages
- Cart substitution offers
- Customer communications

**Validation Requirements:**
- Match score calculation
- Price comparison
- Feature comparison
- Customer preference check

**Error Handling:**
- Error condition: No suitable substitute
- Error message: "No substitutions available. Would you like to be notified?"

**Exceptions:**
- Prescription items no substitution
- Custom products cannot substitute
- B2B contracts may specify alternatives

**Business Rationale:**
Reduces lost sales, improves customer satisfaction, manages discontinued products, handles supply issues.

---

### BR-ELIG-010: Exclusive Access Products

**Description:**
Certain products have exclusive access periods for specific customer groups.

**Trigger Condition:**
- Product launch
- Early access period
- Member exclusive
- Partner access

**Rule Logic:**
```
Exclusive Access Types:
- Early access (time-based)
- Member exclusive (permanent)
- Partner/employee only
- Invitation only
- Loyalty tier exclusive
- First purchaser priority

Access Control:
IF product.has_exclusive_access THEN
  IF exclusive_period_active THEN
    IF customer IN eligible_group THEN
      Allow access
    ELSE
      Show countdown to public access
    END IF
  ELSE
    Open to all eligible customers
  END IF
END IF

Exclusive Windows:
- VIP: 48 hours early
- Members: 24 hours early
- Email subscribers: 12 hours early
- General public: After exclusive period
```

**Examples:**
- Example 1: VIP early access to sale → 2 days before public
- Example 2: Employee-only product → Never public
- Example 3: Limited release → Invitation code required

**Affected Screens:**
- Product launches
- Member benefits
- Exclusive collections
- Access code entry

**Validation Requirements:**
- Customer group verification
- Time window checking
- Invitation code validation
- Access logging

**Error Handling:**
- Error condition: Not eligible for exclusive access
- Error message: "This product will be available to you on [date]"

**Exceptions:**
- Customer service can grant access
- Returns create new availability
- Cancelled orders return to pool

**Business Rationale:**
Rewards loyal customers, creates urgency and exclusivity, manages limited inventory, drives memberships.

---

## Cross-Functional Eligibility Rules

### Eligibility Check Priority
1. Geographic restrictions (highest)
2. Legal/Age requirements
3. Customer segment/contract
4. Product availability
5. Business rules
6. Customer preferences (lowest)

### Caching Strategy
- Customer segment: Session level
- Geographic data: Session level
- Contract terms: Daily refresh
- Product eligibility: Real-time
- Age verification: Account level

### Communication Rules
When products are ineligible:
- Clear reason provided
- Alternative suggestions offered
- Notification option for changes
- Contact support option

### Audit Requirements
Track all eligibility decisions:
- Product ID and customer ID
- Eligibility result
- Reason if restricted
- Timestamp
- Location/context

---

**Document Version**: 1.0
**Last Updated**: November 19, 2024
**Next Review**: Q1 2025
**Owner**: Product Management Team