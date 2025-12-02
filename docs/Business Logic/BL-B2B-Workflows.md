# Business Rules - B2B Workflows & Approvals

## Document Metadata
- **Document ID**: BR-DOC-009
- **Version**: 1.0
- **Date**: November 19, 2024
- **Related Screens**: MOB-B2B-001, MOB-B2B-002, MOB-B2B-003, MOB-B2B-004, WEB-B2B-001, WEB-B2B-002, WEB-B2B-003, ADMIN-CUST-003
- **Related Use Cases**: UC-012, UC-013
- **Related Requirements**: BR-CA-002, BR-CA-003, BR-PM-005, BR-PY-003

## Business Rules

### BR-B2B-001: Account Hierarchy and Permissions

**Description:**
B2B accounts are structured hierarchically with role-based permissions at each level.

**Trigger Condition:**
- B2B account creation
- User role assignment
- Permission check
- Hierarchy modification

**Rule Logic:**
```
Account Structure:
PARENT_ACCOUNT (Corporation)
├── DIVISION_ACCOUNT (Business Units)
│   ├── DEPARTMENT_ACCOUNT
│   │   ├── TEAM_ACCOUNT
│   │   │   └── USER (Buyer/Approver/Viewer)

Permission Inheritance:
- Parent account admins manage all children
- Division admins manage their division only
- Users inherit account settings
- Permissions cascade downward only

Role Definitions:
ADMIN: Full account management, user management, settings
APPROVER: Approve orders up to limit, view all orders
BUYER: Create orders up to limit, view own orders
VIEWER: Read-only access to orders and catalog
FINANCE: View invoices, manage payments, reports

Permission Matrix:
Action              | Admin | Approver | Buyer | Viewer | Finance
--------------------|-------|----------|-------|---------|--------
Create Order        | Yes   | Yes      | Yes   | No      | No
Approve Order       | Yes   | Yes*     | No    | No      | No
Manage Users        | Yes   | No       | No    | No      | No
View All Orders     | Yes   | Yes      | No    | No      | Yes
Manage Payment      | Yes   | No       | No    | No      | Yes
*Within approval limit
```

**Examples:**
- Example 1: Division admin adds buyer → Buyer inherits division settings
- Example 2: Buyer creates $5K order → Routes to approver if over limit
- Example 3: Finance role views all invoices across divisions

**Affected Screens:**
- B2B account management
- User role assignment
- Permission checking throughout

**Validation Requirements:**
- Validate role assignments
- Check permission inheritance
- Prevent orphaned accounts
- Maintain audit trail

**Error Handling:**
- Error condition: Insufficient permissions
- Error message: "You don't have permission to perform this action"

**Exceptions:**
- Super admin can override
- Emergency access procedures
- Cross-division collaboration scenarios

**Business Rationale:**
Maintains corporate governance, enables delegation, ensures accountability, supports complex organizations.

---

### BR-B2B-002: Purchase Order Approval Workflows

**Description:**
POs route through approval chains based on value, category, and organizational rules.

**Trigger Condition:**
- PO submitted for approval
- Approval limit exceeded
- Special approval required

**Rule Logic:**
```
Approval Thresholds:
Level 1: < $1,000 - Auto-approved or Buyer approval
Level 2: $1,000 - $5,000 - Manager approval
Level 3: $5,000 - $25,000 - Director approval
Level 4: $25,000 - $100,000 - VP approval
Level 5: > $100,000 - Executive approval

Approval Chain Logic:
IF po_value > buyer_limit THEN
  FOR each approval_level IN ascending order:
    IF po_value <= level_limit THEN
      Route to level approver
      BREAK
    END IF
  END FOR
END IF

Special Approvals:
- Capital equipment: Additional finance approval
- Software licenses: IT approval required
- Marketing materials: Brand approval required
- New vendors: Procurement approval required

Approval Actions:
APPROVE: PO proceeds to processing
REJECT: Return to buyer with comments
MODIFY: Approver can adjust before approving
DELEGATE: Forward to another approver
ESCALATE: Send to higher level
```

**Examples:**
- Example 1: $3K PO → Manager approval required
- Example 2: $3K software → Manager + IT approval required
- Example 3: $150K PO → VP → Executive approval chain

**Affected Screens:**
- PO submission page
- Approval queue dashboard
- Approval detail page
- Email notifications

**Validation Requirements:**
- Valid approver available
- Within approval authority
- Comments required for rejection
- Time limits enforced

**Error Handling:**
- Error condition: No approver available
- Error message: "Approval chain incomplete. Escalating to administrator."

**Exceptions:**
- Emergency orders bypass approval
- Repeat orders may auto-approve
- Blanket PO releases simplified

**Business Rationale:**
Ensures financial controls, prevents unauthorized spending, maintains audit trail, supports compliance.

---

### BR-B2B-003: Credit Limit Management

**Description:**
B2B accounts have credit limits that control purchasing ability on payment terms.

**Trigger Condition:**
- Order placed on NET terms
- Credit check required
- Credit limit modification
- Payment received

**Rule Logic:**
```
Credit Calculation:
Available Credit = Credit Limit - Outstanding Balance - Pending Orders

Credit Check:
IF payment_method = "NET_TERMS" THEN
  IF order_total > available_credit THEN
    Options:
    1. Partial payment required
    2. Request credit increase
    3. Split order
    4. Use alternate payment
  ELSE
    Proceed with order
  END IF
END IF

Credit Limit Tiers:
Startup: $5,000 - $25,000
Small Business: $25,000 - $100,000
Mid-Market: $100,000 - $500,000
Enterprise: $500,000 - $5,000,000
Strategic: > $5,000,000

Dynamic Adjustments:
- Increase after 6 months good standing
- Decrease after late payment
- Temporary increase for seasonal needs
- Freeze on significant late payment

Outstanding Balance =
  Unpaid Invoices +
  Undelivered Orders +
  Processing Orders -
  Pending Payments
```

**Examples:**
- Example 1: $100K limit, $60K outstanding, $50K order → Exceeds limit
- Example 2: Payment received → Credit immediately available
- Example 3: 90 days late → Credit limit frozen

**Affected Screens:**
- Checkout payment options
- Credit status dashboard
- PO creation screen
- Admin credit management

**Validation Requirements:**
- Real-time credit check
- Include all pending orders
- Account for payments in transit
- Show clear credit status

**Error Handling:**
- Error condition: Insufficient credit
- Error message: "Order exceeds available credit. Available: $X"

**Exceptions:**
- Prepaid orders bypass credit
- Strategic accounts may have overrides
- Seasonal adjustments allowed

**Business Rationale:**
Manages financial risk, enables sales growth, maintains cash flow, supports customer relationships.

---

### BR-B2B-004: Contract Pricing and Terms

**Description:**
B2B customers have negotiated contracts that define pricing, terms, and conditions.

**Trigger Condition:**
- B2B customer login
- Product price display
- Order placement
- Contract renewal

**Rule Logic:**
```
Contract Structure:
- Contract ID and version
- Effective date range
- Customer account(s) covered
- Product/category pricing
- Volume commitments
- Payment terms
- Shipping terms
- SLA requirements

Price Application:
IF customer_has_active_contract THEN
  FOR each product IN cart:
    IF product_has_contract_price THEN
      Use contract_price
    ELSE IF category_has_contract_discount THEN
      Apply category_discount
    ELSE IF blanket_discount_exists THEN
      Apply blanket_discount
    ELSE
      Use standard_B2B_price
    END IF
  END FOR
END IF

Contract Enforcement:
- Minimum order quantities
- Volume commit compliance
- Rebate calculations
- Penalty for under-ordering
- Automatic renewal options

Contract Types:
FIXED_PRICE: Specific SKU prices
PERCENTAGE_OFF: Discount from list
TIERED_VOLUME: Price by volume
BLANKET: Spending commitment
COST_PLUS: Cost plus margin
```

**Examples:**
- Example 1: Contract has SKU-123 at $45 → Always shows $45
- Example 2: 20% off electronics category → Applied to all electronics
- Example 3: Commit to $100K annual → Track against commitment

**Affected Screens:**
- Product catalog (B2B view)
- Shopping cart pricing
- Contract management admin
- Order history

**Validation Requirements:**
- Contract must be active
- Customer must be authorized
- Track against commitments
- Alert on expiration

**Error Handling:**
- Error condition: Contract expired
- Error message: "Contract pricing expired. Contact your account manager."

**Exceptions:**
- Spot purchases outside contract
- Emergency orders may override
- Contract amendments allowed

**Business Rationale:**
Secures long-term relationships, provides predictable pricing, enables volume planning, competitive advantage.

---

### BR-B2B-005: Quote Management

**Description:**
Formal quotes can be created, approved, and converted to orders.

**Trigger Condition:**
- Quote requested
- Quote created
- Quote approved
- Quote converted

**Rule Logic:**
```
Quote Lifecycle:
DRAFT → PENDING_REVIEW → SENT →
ACCEPTED/REJECTED/EXPIRED → CONVERTED

Quote Creation:
- Valid for 30 days (default)
- Includes all fees and taxes
- Locks pricing for validity period
- Can include payment terms
- Multiple versions allowed

Quote Rules:
- Requires approval if > $10,000
- Customer must accept formally
- Can be revised up to 3 times
- Expired quotes need refresh
- Accepted quotes lock pricing

Quote to Order:
IF quote_accepted AND not_expired THEN
  Create order with quote prices
  Link order to quote
  Honor all quote terms
  Cannot modify pricing
ELSE
  Require new quote
END IF

Quote Tracking:
- Win/loss ratios
- Average quote value
- Conversion rates
- Time to close
- Revision frequency
```

**Examples:**
- Example 1: $50K quote created → Sent to customer → Valid 30 days
- Example 2: Quote accepted day 29 → Order created with quote prices
- Example 3: Quote expires → Customer requests refresh → New quote created

**Affected Screens:**
- Quote creation tool
- Quote review/approval
- Customer quote portal
- Quote conversion screen

**Validation Requirements:**
- All required fields complete
- Pricing calculations accurate
- Approval chain verified
- Expiration tracking active

**Error Handling:**
- Error condition: Quote expired
- Error message: "This quote has expired. Request an updated quote."

**Exceptions:**
- Strategic deals longer validity
- Government quotes different rules
- Blanket quotes for period

**Business Rationale:**
Formalizes B2B sales process, provides price certainty, enables competitive bidding, supports sales tracking.

---

### BR-B2B-006: Invoice and Payment Terms

**Description:**
B2B orders can use various payment terms with corresponding invoice generation.

**Trigger Condition:**
- B2B order placement
- Invoice generation
- Payment due date
- Payment received

**Rule Logic:**
```
Payment Terms:
NET_0: Payment due immediately
NET_15: Payment due in 15 days
NET_30: Payment due in 30 days (most common)
NET_45: Payment due in 45 days
NET_60: Payment due in 60 days
NET_90: Payment due in 90 days
2/10_NET_30: 2% discount if paid within 10 days
EOM: End of month
COD: Cash on delivery
CIA: Cash in advance

Invoice Generation:
- On shipment (default)
- On order confirmation
- Consolidated monthly
- By PO number
- By department/cost center

Late Payment Handling:
Days Late   | Action
------------|------------------
1-15        | Reminder email
16-30       | Second notice + call
31-60       | Credit hold warning
61-90       | Credit frozen
91+         | Collections process

Early Payment Incentives:
- 2% discount for payment < 10 days
- Preferred customer status
- Credit limit increases
- Better payment terms
```

**Examples:**
- Example 1: NET 30 terms, ships today → Payment due in 30 days
- Example 2: 2/10 NET 30, pays day 8 → 2% discount applied
- Example 3: 45 days late → Account on credit hold

**Affected Screens:**
- Invoice display/download
- Payment terms selection
- Account statement page
- Admin collections dashboard

**Validation Requirements:**
- Terms match contract
- Invoice calculations correct
- Due dates properly calculated
- Aging reports accurate

**Error Handling:**
- Error condition: Payment terms not available
- Error message: "Please contact sales for payment terms setup"

**Exceptions:**
- First order may require prepayment
- High-risk industries different terms
- Government has specific requirements

**Business Rationale:**
Enables B2B sales without immediate payment, manages cash flow, competitive with industry, builds relationships.

---

### BR-B2B-007: Sub-Account Management

**Description:**
Parent B2B accounts can create and manage sub-accounts with inherited or custom settings.

**Trigger Condition:**
- Sub-account creation
- Settings modification
- Order placement by sub-account
- Reporting consolidation

**Rule Logic:**
```
Sub-Account Creation:
- Must have parent account admin permission
- Inherits parent contract by default
- Can have custom settings:
  - Shipping addresses
  - Cost centers
  - Approval workflows
  - User lists
  - Budgets

Inheritance Rules:
Setting         | Default  | Override Allowed
----------------|----------|------------------
Contract Pricing| Inherited| No
Credit Limit    | Shared   | Can subdivide
Payment Terms   | Inherited| No
Shipping Addresses| Custom | Yes
Users           | Separate | Yes
Approval Flows  | Custom   | Yes

Budget Controls:
- Monthly spending limits
- Category restrictions
- Approval requirements
- Roll-up to parent reporting
- Automatic enforcement

Consolidated Billing:
- All sub-accounts on one invoice
- Separated by cost center
- Individual or combined statements
- Single payment point
```

**Examples:**
- Example 1: Parent has 5 divisions → Each gets sub-account
- Example 2: Sub-account budget $10K/month → Orders blocked if exceeded
- Example 3: All sub-accounts billed to parent → Consolidated invoice

**Affected Screens:**
- Sub-account creation wizard
- Account hierarchy view
- Budget management
- Consolidated reporting

**Validation Requirements:**
- Parent account must be active
- Sub-account names unique
- Budget within parent limits
- Users properly assigned

**Error Handling:**
- Error condition: Parent account suspended
- Error message: "Parent account issue. Contact administrator."

**Exceptions:**
- Some sub-accounts may be independent
- Franchise models different rules
- Subsidiaries may have own contracts

**Business Rationale:**
Supports complex organizations, enables departmental control, simplifies billing, maintains corporate oversight.

---

### BR-B2B-008: Bulk Order Processing

**Description:**
B2B customers can place large orders through bulk entry methods.

**Trigger Condition:**
- Bulk order form accessed
- CSV/Excel upload
- Quick order pad used
- EDI order received

**Rule Logic:**
```
Bulk Entry Methods:
1. Quick Order Pad:
   - SKU + Quantity entry
   - Up to 100 lines
   - Real-time validation
   - Add all to cart

2. File Upload:
   - CSV/Excel formats
   - Up to 10,000 lines
   - Batch validation
   - Error report generated

3. Copy from Previous:
   - Select past order
   - Modify quantities
   - Update pricing
   - Quick reorder

Upload Validation:
FOR each row IN file:
  Validate SKU exists
  Check SKU active
  Verify quantity valid
  Confirm customer can purchase
  Apply contract pricing
  Check inventory availability
END FOR

Error Handling:
- Skip invalid rows option
- Fix and reupload
- Partial processing allowed
- Detailed error report

Performance Requirements:
- 100 items: < 2 seconds
- 1,000 items: < 10 seconds
- 10,000 items: < 60 seconds
```

**Examples:**
- Example 1: Upload 500 SKUs → 490 valid, 10 errors → Process 490
- Example 2: Quick order 20 items → All added in 1 second
- Example 3: Reorder last month's order → Copied with new prices

**Affected Screens:**
- Bulk order entry page
- File upload interface
- Validation results page
- Quick order pad

**Validation Requirements:**
- SKU format checking
- Quantity minimums/maximums
- Contract pricing applied
- Inventory verification

**Error Handling:**
- Error condition: Invalid file format
- Error message: "File format not recognized. Use template provided."

**Exceptions:**
- Special characters in SKUs
- Custom products need manual entry
- Kits expanded to components

**Business Rationale:**
Reduces order entry time, enables large orders, supports procurement systems, competitive necessity.

---

### BR-B2B-009: B2B Reporting and Analytics

**Description:**
Comprehensive reporting for B2B accounts covering spending, compliance, and trends.

**Trigger Condition:**
- Report requested
- Scheduled report generation
- Threshold alert triggered
- Period close

**Rule Logic:**
```
Standard Reports:
- Purchase history
- Spending by category
- Contract compliance
- User activity
- Invoice aging
- Budget vs actual
- Savings reports

Report Access:
Role        | Reports Available
------------|------------------
Admin       | All reports
Finance     | Financial reports only
Buyer       | Own orders only
Approver    | Department reports
Executive   | Summary dashboards

Automated Alerts:
- Budget 80% consumed
- Contract renewal 60 days
- Credit limit 90% used
- Unusual ordering pattern
- Payment overdue
- Compliance issues

Data Aggregation:
- Real-time dashboards
- Daily summaries
- Monthly statements
- Quarterly reviews
- Annual reports

Export Formats:
- PDF for statements
- Excel for analysis
- CSV for integration
- API for automation
```

**Examples:**
- Example 1: Monthly spending report → Shows trend vs budget
- Example 2: Contract compliance → 85% of commitment met
- Example 3: Alert triggered → Budget 80% used mid-month

**Affected Screens:**
- B2B reporting dashboard
- Report builder interface
- Alert configuration
- Report scheduler

**Validation Requirements:**
- Data accuracy verification
- Permission-based access
- Audit trail maintained
- Performance optimization

**Error Handling:**
- Error condition: Report generation fails
- Error message: "Report processing. Will email when complete."

**Exceptions:**
- Custom reports for enterprise
- Ad-hoc queries with approval
- Some data restricted by role

**Business Rationale:**
Enables spend management, demonstrates value, supports decision-making, ensures compliance.

---

### BR-B2B-010: EDI and Integration

**Description:**
Electronic Data Interchange and API integration for B2B transactions.

**Trigger Condition:**
- EDI message received
- API call made
- Batch process scheduled
- Integration event

**Rule Logic:**
```
EDI Document Support:
- 850: Purchase Order
- 855: PO Acknowledgment
- 856: Advance Ship Notice
- 810: Invoice
- 997: Functional Acknowledgment

Integration Methods:
1. EDI (Traditional):
   - AS2 protocol
   - FTP/SFTP transfer
   - VAN networks
   - Batch processing

2. API (Modern):
   - REST/SOAP
   - Real-time
   - Webhook events
   - OAuth authentication

3. Punchout Catalogs:
   - cXML protocol
   - OCI standard
   - Session-based
   - Return cart to procurement

Data Mapping:
- Customer item numbers → Internal SKUs
- Customer locations → Ship-to addresses
- Cost centers → GL codes
- Approval codes → Internal workflow

Error Recovery:
- Automatic retry with backoff
- Manual intervention queue
- Detailed error logging
- Partner notification
```

**Examples:**
- Example 1: EDI 850 received → Parsed → Order created automatically
- Example 2: API order call → Real-time validation → Response in 500ms
- Example 3: Punchout session → Customer shops → Returns to their system

**Affected Screens:**
- EDI configuration admin
- Integration monitoring
- Error queue management
- Mapping maintenance

**Validation Requirements:**
- Schema validation
- Business rule validation
- Partner authentication
- Data completeness

**Error Handling:**
- Error condition: Invalid EDI format
- Error message: EDI 997 negative acknowledgment sent

**Exceptions:**
- Custom formats for large customers
- Manual processing fallback
- Test vs production environments

**Business Rationale:**
Reduces manual effort, enables large customers, improves accuracy, industry requirement.

---

## Cross-Functional B2B Rules

### B2B Onboarding Process
1. Application/request
2. Credit check
3. Business verification
4. Contract negotiation
5. Account setup
6. User provisioning
7. Training/orientation
8. First order support

### B2B Security Requirements
- Two-factor authentication recommended
- IP whitelisting available
- SSO integration supported
- Session timeouts enforced
- Audit logging comprehensive
- Data encryption required

### B2B Compliance
- Business license verification
- Tax exemption certificates
- Industry certifications
- Export control compliance
- Data privacy agreements
- Terms of service acceptance

### Integration Requirements
- ERP system integration
- Procurement system compatibility
- Financial system connectivity
- Warehouse management sync
- CRM integration
- Reporting platforms

---

**Document Version**: 1.0
**Last Updated**: November 19, 2024
**Next Review**: Q1 2025
**Owner**: B2B Product Team