# Business Rules - Tax Calculation

## Document Metadata
- **Document ID**: BR-DOC-013
- **Version**: 1.0
- **Date**: November 19, 2024
- **Related Screens**: MOB-CHK-001, WEB-CHK-001, ADMIN-SET-002
- **Related Use Cases**: UC-019, UC-007, UC-008
- **Related Requirements**: BR-TX-001 through BR-TX-005

## Business Rules

### BR-TAX-001: Tax Jurisdiction Determination

**Description:**
Tax jurisdiction is determined based on nexus rules and customer location for accurate tax calculation.

**Trigger Condition:**
- Address entered/changed
- Cart viewed with address
- Checkout tax calculation
- Order placement

**Rule Logic:**
```
Jurisdiction Hierarchy:
1. Destination-based (ship-to address)
2. Origin-based (if applicable)
3. Customer location (digital goods)
4. Billing address (fallback)

Nexus Determination:
IF physical_presence IN state THEN
  Collect state tax
ELSE IF economic_nexus_met THEN
  Collect state tax
ELSE IF marketplace_facilitator THEN
  Platform collects tax
ELSE
  No tax collection required

Tax Components:
- State tax
- County tax
- City tax
- Special district tax
- Total = Sum of all applicable

Digital Goods Rules:
- Tax based on customer location
- IP address validation
- Billing address confirmation
- Two-of-three rule for EU
```

**Examples:**
- Example 1: Ship to California, nexus exists → Collect CA tax
- Example 2: Digital product, customer in Texas → Tax based on TX
- Example 3: No nexus in Montana, no sales tax → No tax collected

**Affected Screens:**
- Cart tax estimate
- Checkout tax display
- Order confirmation
- Tax reports

**Validation Requirements:**
- Valid address required
- Nexus rules current
- Rate accuracy maintained
- Jurisdiction confirmed

**Error Handling:**
- Error condition: Cannot determine jurisdiction
- Error message: "Unable to calculate tax. Please verify address."

**Exceptions:**
- Tax-exempt customers
- Resale certificates
- International orders different

**Business Rationale:**
Legal compliance mandatory, accurate tax collection, audit protection, competitive pricing display.

---

### BR-TAX-002: Product Tax Classification

**Description:**
Products are classified for tax purposes with different rates applying to different categories.

**Trigger Condition:**
- Product added to cart
- Tax calculation requested
- Product category assigned
- Tax audit

**Rule Logic:**
```
Tax Categories:
- General merchandise: Standard rate
- Groceries: Reduced/exempt in many states
- Clothing: Exempt under threshold in some states
- Medicine: Often exempt
- Digital goods: Special rules
- Services: Varies by type
- Luxury items: May have additional tax

Classification Rules:
IF product.category = "GROCERY" THEN
  Apply grocery rate (often 0%)
ELSE IF product.category = "CLOTHING" AND price < $110 THEN
  Exempt in NY, NJ, PA, etc.
ELSE IF product.category = "PRESCRIPTION" THEN
  Tax exempt in most states
ELSE IF product.is_digital THEN
  Apply digital goods rate
ELSE
  Apply standard rate

Special Cases:
- Bundled products: Highest rate applies
- Gift cards: Not taxed at purchase
- Shipping: Taxable in some states
- Handling fees: Usually taxable
```

**Examples:**
- Example 1: Food items in CA → 0% state tax
- Example 2: Clothing $50 in NY → Tax exempt
- Example 3: Electronics everywhere → Standard rate

**Affected Screens:**
- Product management (tax category)
- Cart tax breakdown
- Order details
- Tax configuration admin

**Validation Requirements:**
- Product categorized correctly
- Tax matrix maintained
- Exemptions configured
- Bundle rules applied

**Error Handling:**
- Error condition: Product not classified
- Error message: Apply highest rate as default

**Exceptions:**
- B2B may have exemptions
- Non-profit purchases
- Government purchases

**Business Rationale:**
Ensures correct tax collection, reduces audit risk, optimizes customer price, maintains compliance.

---

### BR-TAX-003: Tax-Exempt Customer Handling

**Description:**
Certain customers are exempt from sales tax with proper documentation.

**Trigger Condition:**
- Tax-exempt customer identified
- Exemption certificate provided
- B2B checkout
- Order review

**Rule Logic:**
```
Exemption Types:
- Resale certificate
- Non-profit 501(c)(3)
- Government entity
- Educational institution
- Agricultural exemption
- Manufacturing exemption

Validation Process:
1. Certificate uploaded
2. Certificate validated
3. Expiration checked
4. State coverage verified
5. Applied to order
6. Audit trail created

Exemption Rules:
IF customer.has_valid_certificate THEN
  IF certificate.states INCLUDES ship_state THEN
    IF certificate.not_expired THEN
      Apply 0% tax
    ELSE
      Request updated certificate
    END IF
  ELSE
    Apply normal tax
  END IF
END IF

Certificate Management:
- Store securely
- Track expiration
- Annual renewal required
- Multi-state certificates supported
```

**Examples:**
- Example 1: Non-profit with certificate → 0% tax applied
- Example 2: Reseller buying for resale → Tax exempt
- Example 3: Certificate expired → Tax charged, renewal requested

**Affected Screens:**
- B2B registration
- Tax exemption upload
- Checkout tax display
- Account settings

**Validation Requirements:**
- Certificate authenticity
- Expiration tracking
- State validation
- Audit documentation

**Error Handling:**
- Error condition: Invalid certificate
- Error message: "Tax exemption certificate invalid or expired"

**Exceptions:**
- Some products never exempt
- Partial exemptions possible
- Emergency orders may proceed

**Business Rationale:**
Legal requirement for exemptions, B2B sales enablement, audit trail maintenance, competitive necessity.

---

### BR-TAX-004: International Tax and Duties

**Description:**
International orders require special tax handling including VAT, GST, and duties.

**Trigger Condition:**
- International address entered
- Cross-border shipment
- Import calculation
- Checkout completion

**Rule Logic:**
```
International Tax Types:
- VAT (Value Added Tax) - Europe
- GST (Goods & Services Tax) - Australia, Canada, India
- Consumption tax - Japan
- Import duties - Varies
- Customs fees - Fixed or percentage

Calculation Methods:
DAP (Delivered at Place):
  Customer pays duties on delivery
  Show estimate at checkout

DDP (Delivered Duty Paid):
  Merchant pays duties
  Include in checkout price

VAT Rules (Europe):
- B2C: Charge destination VAT
- B2B with VAT ID: 0% (reverse charge)
- Digital goods: Always charge VAT

Thresholds:
- De minimis: No duties below threshold
- Varies by country ($20-$800)
```

**Examples:**
- Example 1: Ship to UK → Add 20% VAT
- Example 2: B2B to Germany with VAT ID → 0% VAT
- Example 3: Canada order → Add appropriate GST/PST/HST

**Affected Screens:**
- International checkout
- Duty/tax calculator
- Shipping options
- Order confirmation

**Validation Requirements:**
- Country tax rules
- VAT ID validation
- Threshold checking
- Currency handling

**Error Handling:**
- Error condition: Cannot calculate international tax
- Error message: "International taxes will be calculated at customs"

**Exceptions:**
- Some countries restricted
- Military addresses different
- Small packets may be exempt

**Business Rationale:**
Legal compliance, customer transparency, competitive international sales, reduces abandonment.

---

### BR-TAX-005: Tax Calculation Timing

**Description:**
Tax calculations occur at specific points with rules for when rates are locked.

**Trigger Condition:**
- Cart display
- Address change
- Checkout step
- Order finalization

**Rule Logic:**
```
Calculation Points:
1. Cart Page:
   - Estimate based on default/saved address
   - Not final
   - Updates with address change

2. Checkout Address:
   - Calculate based on entered address
   - Show breakdown
   - Still adjustable

3. Order Review:
   - Final calculation
   - Lock rates
   - No further changes

4. Order Completion:
   - Rates locked at order time
   - Future rate changes don't affect
   - Store calculation details

Rate Locking:
- Use rates effective at order date/time
- Store rate details with order
- Include jurisdiction info
- Maintain for audit
```

**Examples:**
- Example 1: Cart shows estimate → Checkout recalculates → Final at order
- Example 2: Rate changes after order → Original rate honored
- Example 3: Address corrected at checkout → Tax recalculated

**Affected Screens:**
- Cart (estimated)
- Checkout (calculated)
- Order review (final)
- Order history (locked)

**Validation Requirements:**
- Rate service availability
- Calculation accuracy
- Rate storage
- Audit trail

**Error Handling:**
- Error condition: Tax service unavailable
- Error message: "Tax will be calculated before payment"

**Exceptions:**
- Quote orders lock rate for period
- Subscription renewals use current rate
- B2B may have negotiated rates

**Business Rationale:**
Provides transparency, ensures accuracy, maintains compliance, supports audit requirements.

---

### BR-TAX-006: Tax Reporting and Remittance

**Description:**
Tax collected must be properly reported and remitted to authorities.

**Trigger Condition:**
- Period close
- Report generation
- Audit request
- Filing deadline

**Rule Logic:**
```
Reporting Requirements:
- Monthly/Quarterly filing by state
- Transaction-level detail required
- Jurisdiction breakdown needed
- Exemption documentation

Report Contents:
- Gross sales
- Taxable sales
- Exempt sales
- Tax collected by rate
- Refunds issued
- Net tax due

Data Requirements:
FOR each transaction:
  - Order number
  - Date
  - Customer location
  - Taxable amount
  - Tax rate applied
  - Tax collected
  - Exemption reason (if any)

Filing Schedule:
- Monthly: If tax > $1000/month
- Quarterly: Standard filing
- Annual: Small sellers
- Varies by state
```

**Examples:**
- Example 1: California monthly filing → Due on last day of following month
- Example 2: Quarterly report → All jurisdictions included
- Example 3: Audit request → Detailed transaction report provided

**Affected Screens:**
- Tax reporting dashboard
- Report generation tools
- Audit trail viewer
- Admin tax settings

**Validation Requirements:**
- Complete data capture
- Accurate calculations
- Timely filing
- Documentation retained

**Error Handling:**
- Error condition: Missing tax data
- Error message: Alert to finance team for resolution

**Exceptions:**
- Marketplace facilitator states
- International different requirements
- Some states have special rules

**Business Rationale:**
Legal compliance requirement, avoids penalties, maintains business licenses, enables growth.

---

### BR-TAX-007: Marketplace Facilitator Tax

**Description:**
When acting as a marketplace, platform may be responsible for tax collection.

**Trigger Condition:**
- Marketplace sale
- Third-party seller transaction
- State requirement check
- Tax calculation

**Rule Logic:**
```
Marketplace States:
- Most states now require
- Platform collects and remits
- Threshold varies by state
- Retroactive in some cases

Facilitator Rules:
IF state_requires_facilitator_tax THEN
  IF sales_exceed_threshold THEN
    Platform collects tax
    Platform remits tax
    Seller not responsible
  ELSE
    Seller responsible
  END IF
END IF

Thresholds (examples):
- California: $500K annual
- Texas: $500K annual
- New York: $500K and 100 transactions
- Washington: $100K annual

Seller Requirements:
- Provide tax information
- Maintain exemption certificates
- Report platform sales
- Exclude from own filing
```

**Examples:**
- Example 1: Marketplace sale to CA → Platform collects/remits tax
- Example 2: Below threshold in state → Seller handles tax
- Example 3: Mix of direct and marketplace → Separate reporting

**Affected Screens:**
- Marketplace seller onboarding
- Tax settings for sellers
- Transaction reporting
- Tax remittance dashboard

**Validation Requirements:**
- Track sales by state
- Monitor thresholds
- Separate marketplace sales
- Clear reporting

**Error Handling:**
- Error condition: Cannot determine responsibility
- Error message: Default to platform collection

**Exceptions:**
- Some products exempt
- B2B sales different
- International not covered

**Business Rationale:**
Legal compliance, simplifies seller experience, reduces platform risk, competitive requirement.

---

### BR-TAX-008: Tax on Shipping and Handling

**Description:**
Shipping and handling charges may be taxable depending on jurisdiction and circumstances.

**Trigger Condition:**
- Shipping added to order
- Handling fee applied
- Tax calculation
- State rules check

**Rule Logic:**
```
Shipping Taxability:
Taxable States (examples):
- California: Handling taxable, shipping varies
- Texas: Taxable if items taxable
- New York: Taxable if items taxable
- Florida: Generally taxable

Non-Taxable States (examples):
- Illinois: Not taxable if separately stated
- Michigan: Not taxable if optional
- Pennsylvania: Not taxable

Rules:
IF state_taxes_shipping THEN
  IF all_items_taxable THEN
    Tax shipping at same rate
  ELSE IF mixed_taxability THEN
    Prorate shipping tax
  END IF
ELSE
  No tax on shipping
END IF

Handling Fees:
- Usually taxable if product taxable
- Considered part of sale price
- Must be clearly disclosed
```

**Examples:**
- Example 1: CA order, $10 handling → Handling taxed
- Example 2: TX order, all taxable items → Shipping taxed
- Example 3: PA order → No tax on shipping

**Affected Screens:**
- Checkout tax breakdown
- Shipping selection
- Order review
- Invoice display

**Validation Requirements:**
- State rules current
- Clear breakdown shown
- Properly calculated
- Audit trail maintained

**Error Handling:**
- Error condition: Shipping tax unclear
- Error message: Apply conservative approach (tax it)

**Exceptions:**
- Free shipping promotions
- International shipping
- Freight shipments different

**Business Rationale:**
Ensures compliance, accurate tax collection, transparent pricing, audit protection.

---

### BR-TAX-009: Tax Holidays and Special Periods

**Description:**
Certain periods have special tax rules such as tax-free weekends.

**Trigger Condition:**
- Order during tax holiday
- Qualifying products in cart
- State tax holiday active
- Special period check

**Rule Logic:**
```
Tax Holiday Types:
- Back-to-school: Clothing, supplies
- Emergency preparedness: Safety items
- Energy efficient: Appliances
- Second Amendment: Firearms, hunting

Common Rules:
- Specific date ranges
- Product categories defined
- Price thresholds ($100 clothing, etc.)
- Online sales included (usually)
- Local taxes may still apply

Implementation:
IF tax_holiday_active THEN
  IF product IN eligible_categories THEN
    IF price <= threshold THEN
      Apply 0% state tax
      May still apply local tax
    END IF
  END IF
END IF

States with Holidays:
- Texas: Back-to-school, emergency prep
- Florida: Back-to-school, hurricane prep
- Alabama: Back-to-school, severe weather
```

**Examples:**
- Example 1: TX back-to-school, clothing $75 → 0% state tax
- Example 2: Same item $150 → Full tax applies
- Example 3: FL hurricane prep, generator → Tax free

**Affected Screens:**
- Tax holiday banners
- Product pages (holiday eligible)
- Cart tax calculation
- Checkout display

**Validation Requirements:**
- Date range checking
- Product eligibility
- Threshold validation
- Clear messaging

**Error Handling:**
- Error condition: Holiday rules unclear
- Error message: Apply normal tax (conservative)

**Exceptions:**
- Business purchases may not qualify
- Some local taxes still apply
- Online orders must be placed during period

**Business Rationale:**
Legal compliance, competitive advantage, customer attraction, proper tax collection.

---

### BR-TAX-010: Cryptocurrency and Digital Asset Tax

**Description:**
Special tax considerations for cryptocurrency payments and digital asset sales.

**Trigger Condition:**
- Crypto payment selected
- NFT/digital asset sold
- Tax calculation for crypto
- Reporting requirements

**Rule Logic:**
```
Crypto Payment Tax:
- Calculate tax in fiat currency
- Apply at time of transaction
- Lock exchange rate
- Report in USD equivalent

Digital Asset Sales:
- NFTs may be taxable
- Digital collectibles included
- Virtual goods in games
- Depends on jurisdiction

Tax Calculation:
1. Convert crypto to USD at transaction time
2. Calculate tax on USD amount
3. Show tax in both crypto and fiat
4. Collect appropriate amount

Reporting Requirements:
- 1099-K for high volume
- Track cost basis
- Report gains/losses
- International considerations

Special Rules:
- Some states haven't clarified
- International varies widely
- May be considered barter
```

**Examples:**
- Example 1: $100 purchase with Bitcoin → Tax on $100 USD value
- Example 2: NFT sold for ETH → Sales tax may apply
- Example 3: Crypto payment from international → Complex rules

**Affected Screens:**
- Crypto payment option
- Tax calculation display
- Digital asset listings
- Tax reports

**Validation Requirements:**
- Exchange rate accuracy
- Proper conversion
- Clear display
- Audit trail

**Error Handling:**
- Error condition: Cannot determine crypto tax
- Error message: "Tax calculated on USD equivalent"

**Exceptions:**
- Some jurisdictions exempt
- B2B may be different
- Small amounts may have de minimis

**Business Rationale:**
Emerging payment method, regulatory compliance, competitive differentiation, future-proofing.

---

## Cross-Functional Tax Rules

### Tax Integration Requirements
- Real-time tax calculation service
- Address validation service
- Tax reporting system
- Exemption certificate management
- Audit trail system
- Rate update service

### Tax Data Storage
Must store for each transaction:
- All tax rates applied
- Jurisdiction breakdown
- Calculation date/time
- Address used
- Exemption applied
- Tax amounts by component

### Compliance Calendar
- Monthly: Large seller filing
- Quarterly: Standard filing
- Annually: Information returns
- Ongoing: Rate updates
- Periodic: Nexus review

### Audit Requirements
- 7-year retention minimum
- Transaction-level detail
- Supporting documentation
- Calculation methodology
- System change log

---

**Document Version**: 1.0
**Last Updated**: November 19, 2024
**Next Review**: Q1 2025
**Owner**: Tax Compliance Team