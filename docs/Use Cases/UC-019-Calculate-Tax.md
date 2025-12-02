# Use Case: Calculate Tax

## Use Case ID
UC-019

## Use Case Name
Calculate Tax

## Actor(s)
- Primary Actor: System
- Secondary Actors: Tax Service, Customer, External Tax APIs

## Preconditions
- Tax configuration is set up
- Customer location identifiable
- Product tax classes defined
- Tax service operational

## Postconditions
- Success: Tax calculated accurately and applied to order
- Failure: Default tax or error handling applied

## Triggers
- Checkout process initiated
- Address information entered/changed
- Cart contents modified
- Order total recalculation needed

## Basic Flow (Happy Path)
1. System receives tax calculation request
2. System gathers required data:
   - Billing address
   - Shipping address (if different)
   - Product details with tax classes
   - Order subtotal
   - Shipping charges
   - Customer tax status
3. System determines tax jurisdiction:
   - Country
   - State/Province
   - County
   - City
   - Special tax districts
4. System validates customer tax status:
   - Standard taxable
   - Tax-exempt (BR-TX-003)
   - Reseller certificate
   - Government entity
5. System identifies applicable taxes:
   - State sales tax
   - County tax
   - City tax
   - Special district taxes
   - VAT (international)
6. For each line item:
   - Determines tax class (BR-TX-002)
   - Checks exemptions
   - Calculates item tax
   - Applies tax rules
7. System calculates tax components:
   - Product tax
   - Shipping tax (if applicable)
   - Service tax
   - Digital goods tax
8. System applies tax rules:
   - Origin-based vs destination-based
   - Tax holidays
   - Threshold rules
   - Nexus requirements
9. System sums all tax components
10. System returns tax breakdown:
    - Total tax amount
    - Tax rate applied
    - Jurisdiction breakdown
    - Line item tax details
11. System stores calculation for audit

## Alternative Flows

### Alternative Flow 1: Tax-Exempt Customer
- **Condition**: Customer has tax exemption (BR-TX-003)
- **Steps**:
  1. System identifies tax-exempt status
  2. Validates exemption certificate
  3. Checks certificate expiration
  4. Verifies applicable products
  5. Applies zero tax rate
  6. Documents exemption reason
  7. Stores for compliance

### Alternative Flow 2: International/VAT Calculation
- **Condition**: International transaction (BR-TX-004)
- **Steps**:
  1. System identifies international order
  2. Determines VAT requirements
  3. Checks VAT registration
  4. Calculates VAT rate by country
  5. May include:
     - Import duties
     - Customs fees
     - Processing charges
  6. Shows inclusive/exclusive pricing
  7. Provides tax invoice format

### Alternative Flow 3: Digital Goods Taxation
- **Condition**: Digital products in cart
- **Steps**:
  1. System identifies digital items
  2. Determines customer location
  3. Applies digital tax rules
  4. Source vs destination taxation
  5. Streaming tax if applicable
  6. Software tax rules
  7. Different rate than physical

### Alternative Flow 4: Tax-Included Pricing
- **Condition**: Prices include tax (B2C international)
- **Steps**:
  1. System shows tax-inclusive prices
  2. Calculates tax portion
  3. Reverse calculation from total
  4. Shows tax breakdown separately
  5. Adjusts for rounding
  6. Maintains price points
  7. Clear display of inclusion

### Alternative Flow 5: Multiple Tax Rates
- **Condition**: Mixed tax rates in single order
- **Steps**:
  1. System groups items by tax rate
  2. Calculates tax per group
  3. Different rates for:
     - Food vs non-food
     - Clothing vs electronics
     - Services vs products
  4. Applies appropriate rates
  5. Shows detailed breakdown
  6. Sums for total tax

### Alternative Flow 6: Tax Holiday
- **Condition**: Special tax-free period active
- **Steps**:
  1. System checks tax calendar
  2. Identifies tax holiday
  3. Validates qualifying items
  4. Applies exemptions:
     - School supplies
     - Clothing under threshold
     - Emergency supplies
  5. Non-qualifying items taxed
  6. Shows savings from holiday

### Alternative Flow 7: Marketplace Facilitator Tax
- **Condition**: Platform collecting tax for sellers
- **Steps**:
  1. System identifies marketplace sale
  2. Determines facilitator obligations
  3. Calculates tax as facilitator
  4. Handles multi-vendor orders
  5. Splits tax by seller
  6. Manages remittance
  7. Provides tax documentation

## Exception Flows

### Exception 1: Invalid Address for Tax
- **Condition**: Cannot determine tax jurisdiction
- **Steps**:
  1. System cannot resolve address
  2. Requests address clarification
  3. May use ZIP+4 validation
  4. Falls back to state rate
  5. Shows estimated tax
  6. Final tax at fulfillment
  7. Customer notified of estimate

### Exception 2: Tax Service Unavailable
- **Condition**: External tax API down
- **Steps**:
  1. API call fails
  2. System uses fallback:
     - Cached tax rates
     - Default rate tables
     - Conservative estimate
  3. Marks as estimated
  4. Recalculates when available
  5. Adjusts if needed

### Exception 3: Expired Tax Certificate
- **Condition**: Exemption certificate expired
- **Steps**:
  1. System detects expiration
  2. Notifies customer
  3. Applies standard tax
  4. Requests updated certificate
  5. Offers upload option
  6. Can retroactively adjust
  7. Compliance notification sent

### Exception 4: Tax Calculation Error
- **Condition**: Calculation fails or invalid
- **Steps**:
  1. System detects error
  2. Logs detailed error
  3. Uses default tax rate
  4. Flags for manual review
  5. Allows order continuation
  6. Customer service follow-up
  7. Manual adjustment possible

### Exception 5: Nexus Change
- **Condition**: New tax obligation detected
- **Steps**:
  1. System detects new nexus
  2. Updates tax configuration
  3. Begins collecting tax
  4. Notifies accounting
  5. Updates customer display
  6. Ensures compliance
  7. Backdating not applied

## Business Rules
- BR-TX-001: Location-based tax calculation
- BR-TX-002: Product-specific tax rates
- BR-TX-003: Tax-exempt customer support
- BR-TX-004: International tax and duty
- BR-TX-005: Tax reporting data capture
- Tax calculated on subtotal + shipping
- Tax certificates must be current
- Digital goods taxed at customer location
- Tax-inclusive pricing for EU customers
- Rounding to 2 decimal places

## Data Requirements
- Input Data:
  - Billing address
  - Shipping address
  - Product tax classes
  - Order subtotal
  - Shipping amount
  - Customer tax status
  - Exemption certificates
  - Discount amounts
- Output Data:
  - Total tax amount
  - Tax rate percentage
  - Jurisdiction breakdown
  - Line item taxes
  - Tax type (sales/VAT/GST)
  - Calculation timestamp
  - Audit trail data
- Data Validation:
  - Address completeness
  - Valid tax rates
  - Certificate validation
  - Numeric precision

## UI/UX Considerations
- Clear tax display
- Breakdown available on hover
- Tax-inclusive toggle (international)
- Estimated vs final indicator
- Tax savings highlighted
- Exemption status clear
- Updates in real-time
- Mobile-friendly display
- Accessibility compliant

## Security Considerations
- Tax certificate encryption
- Secure API communications
- Audit trail integrity
- No tax evasion enabling
- Compliance monitoring
- Data retention policies
- Access controls on exemptions

## Performance Requirements
- Calculation time: <1 second
- API response: <2 seconds
- Cache retrieval: <100ms
- Bulk calculation: <5 seconds
- Support 1000 concurrent calculations
- 99.9% availability
- Graceful degradation

## Related Use Cases
- UC-007: Guest Checkout
- UC-008: Registered User Checkout
- UC-012: B2B Account Creation
- UC-018: Calculate Shipping
- UC-072: Generate Tax Report
- UC-073: Manage Tax Settings

## Notes
- Consider automated tax filing services
- Regular tax rate updates critical
- Audit preparation features needed
- Multi-jurisdictional complexity
- Economic nexus tracking
- Cryptocurrency tax implications
- Carbon tax considerations

## Acceptance Criteria
- [ ] Tax calculates for all jurisdictions
- [ ] Multi-rate taxes work correctly
- [ ] Tax exemptions apply properly
- [ ] International VAT calculates
- [ ] Digital goods tax works
- [ ] Tax holidays recognized
- [ ] Marketplace tax handled
- [ ] Tax-inclusive pricing works
- [ ] Invalid addresses handled
- [ ] Service failures have fallback
- [ ] Audit trail complete
- [ ] Rounding works correctly
- [ ] Performance requirements met
- [ ] Compliance requirements met