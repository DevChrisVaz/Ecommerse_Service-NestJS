# Use Case: B2B Account Creation

## Use Case ID
UC-012

## Use Case Name
B2B Account Creation

## Actor(s)
- Primary Actor: Business Representative
- Secondary Actors: System, Credit Service, Sales Team, Approval Team

## Preconditions
- B2B registration form is accessible
- Business has valid tax identification
- Credit verification service is available
- Sales team notification system operational

## Postconditions
- Success: B2B account created and pending approval or activated
- Failure: Registration declined, business informed of requirements

## Triggers
- Business representative clicks "Register Business Account"
- Sales team initiates B2B account setup
- Business responds to invitation
- Existing customer requests B2B upgrade

## Basic Flow (Happy Path)
1. Business representative selects "Business Account Registration"
2. System displays B2B registration form with sections:
   - **Company Information:**
     * Legal business name (required)
     * DBA/Trade name (optional)
     * Tax ID/EIN (required)
     * Business type (LLC, Corp, etc.)
     * Year established
     * Annual revenue range
     * Number of employees
   - **Business Address:**
     * Headquarters address (required)
     * Billing address
     * Shipping addresses
     * Multiple location support
   - **Contact Information:**
     * Primary contact name (required)
     * Title/Position
     * Email address (required)
     * Phone number (required)
     * Accounts payable contact
   - **Account Requirements:**
     * Expected monthly volume
     * Product categories of interest
     * NET payment terms requested (BR-PY-003)
     * Credit limit requested
3. Business representative enters company information
4. System validates Tax ID format and structure
5. System checks Tax ID against existing accounts
6. Representative enters business address details
7. System validates address and suggests corrections
8. Representative provides primary contact information
9. Representative specifies account requirements:
   - Selects NET payment terms (NET 30/60/90)
   - Requests credit limit amount
   - Indicates purchase volume expectations
10. Representative uploads required documents:
    - Business license
    - Tax exemption certificate (if applicable)
    - Trade references (optional)
    - Bank reference (for credit)
11. System validates document formats and completeness
12. Representative designates additional authorized buyers:
    - Names and emails of sub-users
    - Spending limits per user
    - Approval hierarchies (BR-CA-003)
13. Representative accepts B2B terms and conditions
14. Representative submits application
15. System creates B2B account record with pending status
16. System initiates verification processes:
    - Tax ID verification with government database
    - Credit check initiation (BR-CS-005)
    - Document verification queue
17. System sends confirmation email to business
18. System notifies sales team of new application
19. System creates follow-up tasks for sales team

## Alternative Flows

### Alternative Flow 1: Pre-Approved Business
- **Condition**: Business is pre-qualified/invited
- **Steps**:
  1. Business uses invitation code/link
  2. System pre-fills known information
  3. System skips credit check
  4. Account activates immediately
  5. Pre-negotiated terms apply
  6. Welcome email sent with account details
  7. Sales team notified of activation

### Alternative Flow 2: Existing Customer Upgrade
- **Condition**: Current B2C customer requests B2B
- **Steps**:
  1. Customer requests business account upgrade
  2. System preserves existing account history
  3. Customer adds business information
  4. System links personal and business profiles
  5. System migrates applicable data
  6. Previous orders transfer to business account
  7. Dual account access enabled

### Alternative Flow 3: Multi-Division Registration
- **Condition**: Large corporation with divisions
- **Steps**:
  1. Parent company registers main account
  2. System enables division creation
  3. Each division gets sub-account (BR-CA-003)
  4. Divisions share parent credit limit
  5. Separate shipping/billing per division
  6. Consolidated invoicing option available
  7. Hierarchy approval workflows configured

### Alternative Flow 4: Government/Institution Account
- **Condition**: Government entity registration
- **Steps**:
  1. Entity selects government account type
  2. Different documentation required:
     - Agency identification
     - Procurement authorization
     - Tax-exempt documentation
  3. System applies special pricing rules
  4. Purchase order requirements enabled
  5. Specific compliance checks performed
  6. Extended payment terms available

### Alternative Flow 5: International B2B Registration
- **Condition**: Non-domestic business registration
- **Steps**:
  1. Business selects country of operation
  2. System adjusts requirements by country
  3. International tax ID formats accepted
  4. Currency selection available
  5. International credit check if available
  6. Import/export documentation required
  7. Customs and duties handling configured

### Alternative Flow 6: Quick Approval Path
- **Condition**: Low-risk business profile
- **Steps**:
  1. System scores application automatically
  2. Low-risk indicators present:
     - Established business (5+ years)
     - Good credit indicators
     - Reasonable credit request
  3. System auto-approves with limits
  4. Initial lower credit limit set
  5. Account activates immediately
  6. Gradual limit increases available

## Exception Flows

### Exception 1: Tax ID Already Registered
- **Condition**: Tax ID exists in system
- **Steps**:
  1. System finds duplicate Tax ID
  2. System checks if same business
  3. If same: Offers account recovery
  4. If different: Flags for investigation
  5. Manual review required
  6. Sales team contacted for resolution

### Exception 2: Credit Check Failure
- **Condition**: Business fails credit requirements
- **Steps**:
  1. Credit service returns poor score
  2. System denies credit terms
  3. Alternative options offered:
     - Prepayment terms only
     - Credit card payments
     - Deposit requirement
  4. Business can accept alternatives
  5. Account created with restrictions
  6. Can reapply for credit later

### Exception 3: Document Validation Failure
- **Condition**: Uploaded documents invalid
- **Steps**:
  1. System cannot validate documents
  2. Specific issues identified:
     - Expired license
     - Illegible documents
     - Missing required pages
  3. System requests resubmission
  4. Application held pending documents
  5. Email sent with requirements
  6. 30-day window to complete

### Exception 4: High-Risk Business Category
- **Condition**: Business in restricted category
- **Steps**:
  1. System identifies high-risk industry
  2. Additional verification required
  3. Manual review triggered
  4. Enhanced documentation needed
  5. Longer approval timeline
  6. May require prepayment only
  7. Special terms and conditions

### Exception 5: Incomplete Application
- **Condition**: Required fields missing
- **Steps**:
  1. Validation identifies missing data
  2. System highlights required fields
  3. Save draft option provided
  4. Email with application link sent
  5. 7-day window to complete
  6. Reminders sent at intervals
  7. Application expires if not completed

## Business Rules
- BR-CA-002: Distinguish between B2C and B2B accounts
- BR-CA-003: Support account hierarchies
- BR-CS-005: B2B customer classification
- BR-PY-003: Deferred payment options (NET terms)
- Business must have valid Tax ID
- Credit check required for NET terms
- Minimum annual revenue may apply
- Business verification mandatory
- Authorized buyers must be designated
- Credit limits based on creditworthiness
- Tax-exempt status requires certificate
- Terms and conditions acceptance required

## Data Requirements
- Input Data:
  - Business legal name
  - Tax ID/EIN
  - Business type and structure
  - Contact information
  - Business addresses
  - Credit references
  - Banking information
  - Document uploads
  - Authorized user list
  - Terms acceptance
- Output Data:
  - B2B Account ID
  - Credit limit assigned
  - Payment terms approved
  - Account status
  - Approval timeline
  - Sales team assignment
  - Document checklist
- Data Validation:
  - Tax ID format validation
  - Address verification
  - Email format validation
  - Phone number validation
  - Document type verification
  - Credit score thresholds

## UI/UX Considerations
- Multi-step form with progress indicator
- Save draft functionality
- Document upload with preview
- Auto-save during completion
- Clear section organization
- Help text for requirements
- Real-time Tax ID validation
- Address autocomplete
- Mobile-responsive design
- Print application option
- Status tracking page
- Accessibility features:
  - Form field labels
  - Error announcements
  - Keyboard navigation
  - Screen reader support

## Security Considerations
- Secure document upload
- Encryption of sensitive data
- Tax ID encryption at rest
- PCI compliance for payment data
- Role-based access control
- Audit trail of changes
- Document retention policies
- HTTPS required
- Session security
- Multi-factor authentication option

## Performance Requirements
- Form load: <2 seconds
- Tax ID validation: <1 second
- Document upload: <10 seconds per file
- Credit check: <30 seconds
- Application submission: <5 seconds
- Support 50 concurrent registrations
- Auto-save every 30 seconds
- Async credit verification

## Related Use Cases
- UC-009: Create Account
- UC-013: B2B Purchase Order Creation
- UC-014: B2B Order Approval
- UC-015: Manage Credit Limits
- UC-016: Manage Sub-Accounts
- UC-055: Configure Approval Workflows
- UC-056: View Business Analytics

## Notes
- Consider integration with business verification services
- Sales team involvement improves success rate
- Gradual credit limit increases build trust
- Industry-specific requirements may apply
- Seasonal businesses need special consideration
- Partner/reseller accounts may have different flow
- EDI integration might be required for large accounts

## Acceptance Criteria
- [ ] B2B registration form accessible
- [ ] All required fields validate correctly
- [ ] Tax ID verification works
- [ ] Document upload functions properly
- [ ] Credit check initiates successfully
- [ ] Multiple addresses can be added
- [ ] Authorized buyers can be designated
- [ ] Account hierarchy configurable
- [ ] NET payment terms selectable
- [ ] Credit limit request processed
- [ ] Sales team notified of application
- [ ] Confirmation email sent
- [ ] Status tracking available
- [ ] Pre-approved path works
- [ ] International registration supported
- [ ] Security requirements met
- [ ] Performance targets achieved
- [ ] Mobile experience functional