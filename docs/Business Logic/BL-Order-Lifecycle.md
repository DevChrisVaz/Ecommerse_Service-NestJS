# Business Rules - Order Lifecycle Management

## Document Metadata
- **Document ID**: BR-DOC-006
- **Version**: 1.0
- **Date**: November 19, 2024
- **Related Screens**: MOB-CHK-002, MOB-CHK-003, MOB-ACC-002, WEB-CHK-002, WEB-CHK-003, WEB-ACC-002, ADMIN-ORD-001, ADMIN-ORD-002
- **Related Use Cases**: UC-008, UC-011, UC-014, UC-015
- **Related Requirements**: BR-OL-001 through BR-OL-006, BR-SM-001 through BR-SM-005

## Business Rules

### BR-ORDER-001: Order Status Transitions

**Description:**
Orders follow defined status paths based on order type and fulfillment method.

**Trigger Condition:**
- Order placed
- Status update triggered
- Manual status change
- System event occurs

**Rule Logic:**
```
Standard Physical Product Flow:
PENDING_PAYMENT → PAYMENT_CONFIRMED → PROCESSING →
PARTIALLY_SHIPPED/SHIPPED → DELIVERED → COMPLETED

Digital Product Flow:
PENDING_PAYMENT → PAYMENT_CONFIRMED → DELIVERED → COMPLETED

Service Order Flow:
PENDING_PAYMENT → PAYMENT_CONFIRMED → SCHEDULED →
IN_PROGRESS → COMPLETED

Subscription Flow:
PENDING_PAYMENT → ACTIVE → RENEWED/PAUSED/CANCELLED

B2B with Approval:
DRAFT → PENDING_APPROVAL → APPROVED → PENDING_PAYMENT →
[follows standard flow]

Valid Transitions:
- Cannot skip states except with override
- Some states are reversible (before shipping)
- Cancelled state reachable from most states
- Failed state for payment/fulfillment issues
```

**Examples:**
- Example 1: Physical order ships partially → PROCESSING → PARTIALLY_SHIPPED
- Example 2: Digital purchase → Instantly to DELIVERED after payment
- Example 3: B2B needs approval → DRAFT → PENDING_APPROVAL first

**Affected Screens:**
- Order tracking pages
- Order history displays
- Admin order management
- Email notifications

**Validation Requirements:**
- Validate transition is allowed
- Check prerequisites met
- Log all status changes
- Trigger appropriate notifications

**Error Handling:**
- Error condition: Invalid status transition
- Error message: "Cannot change from [current] to [requested] status"

**Exceptions:**
- Admin can force status changes
- System recovery may skip states
- Bulk updates have different rules

**Business Rationale:**
Provides clear order tracking, ensures proper workflow, enables automation, supports reporting accuracy.

---

### BR-ORDER-002: Order Modification Rules

**Description:**
Defines when and how orders can be modified after placement.

**Trigger Condition:**
- Customer requests change
- Admin modifies order
- System detects need for change

**Rule Logic:**
```
Modification Eligibility by Status:
- PENDING_PAYMENT: All modifications allowed
- PAYMENT_CONFIRMED: Address, delivery method allowed
- PROCESSING: Only delivery speed upgrade
- SHIPPED: No modifications (cancel and reorder)
- DELIVERED: No modifications

Allowed Modifications:
IF status in [PENDING_PAYMENT, PAYMENT_CONFIRMED] THEN
  - Add/remove items (recalculate total)
  - Change quantities
  - Update addresses
  - Change delivery method
  - Apply/remove promotions
ELSE IF status = PROCESSING THEN
  - Upgrade shipping only
  - Add delivery instructions
ELSE
  No modifications allowed

B2B Modifications:
- Approved POs cannot be modified
- Draft POs fully editable
- Pending approval can be recalled and edited
```

**Examples:**
- Example 1: Order confirmed 5 minutes ago → Can change address
- Example 2: Order in warehouse processing → Only shipping upgrade allowed
- Example 3: Order shipped → No changes, must create return

**Affected Screens:**
- Order detail pages
- Order modification forms
- Admin order editor
- Customer service tools

**Validation Requirements:**
- Check current status
- Validate modification type
- Recalculate pricing
- Update inventory reservations

**Error Handling:**
- Error condition: Modification not allowed
- Error message: "This order cannot be modified in its current status"

**Exceptions:**
- Customer service overrides with reason
- High-value customers extended windows
- Replacement orders special handling

**Business Rationale:**
Balances customer flexibility with operational efficiency, reduces costly returns, prevents fulfillment errors.

---

### BR-ORDER-003: Order Cancellation Policy

**Description:**
Rules governing when and how orders can be cancelled.

**Trigger Condition:**
- Customer requests cancellation
- Payment failure
- Fraud detection
- Inventory unavailable

**Rule Logic:**
```
Customer Cancellation:
IF status = PENDING_PAYMENT THEN
  Allow immediate cancellation
ELSE IF status = PAYMENT_CONFIRMED THEN
  Allow cancellation within 30 minutes
ELSE IF status = PROCESSING AND time < 2 hours THEN
  Allow with confirmation
ELSE IF status = PROCESSING AND time > 2 hours THEN
  Check with warehouse, may be too late
ELSE IF status IN [SHIPPED, DELIVERED] THEN
  Cannot cancel, must return

System Cancellation:
- Payment failed after 3 attempts
- Fraud score exceeds threshold
- Inventory unavailable and no backorder
- Customer request through service
- Address undeliverable

Cancellation Effects:
- Release inventory reservations
- Process refund if paid
- Send cancellation email
- Log cancellation reason
- Update analytics
```

**Examples:**
- Example 1: Order placed 10 minutes ago → Customer can self-cancel
- Example 2: Order being packed → Requires warehouse check
- Example 3: Payment declined 3 times → Auto-cancelled

**Affected Screens:**
- Order detail - Cancel button
- Cancellation confirmation
- Admin cancellation tool
- Refund processing

**Validation Requirements:**
- Verify cancellation allowed
- Check fulfillment status
- Confirm refund amount
- Document reason

**Error Handling:**
- Error condition: Cannot cancel
- Error message: "This order has already shipped and cannot be cancelled"

**Exceptions:**
- Force cancel with override reason
- Subscription cancellations different rules
- B2B may have penalties

**Business Rationale:**
Reduces unnecessary fulfillment costs, provides customer flexibility, prevents fraudulent orders, maintains inventory accuracy.

---

### BR-ORDER-004: Partial Fulfillment Rules

**Description:**
Handling orders when only some items can be fulfilled immediately.

**Trigger Condition:**
- Inventory shortage detected
- Multiple warehouses involved
- Customer preference set
- Item becomes unavailable

**Rule Logic:**
```
Partial Fulfillment Decision:
IF customer_preference = "ship_available" THEN
  Ship available items immediately
  Backorder remaining items
ELSE IF customer_preference = "hold_entire" THEN
  Wait for all items available
ELSE IF mixed_availability THEN
  Ask customer preference
  Default to ship available

Partial Shipment Rules:
- Minimum shipment value: $10
- Maximum splits: 3 shipments
- Shipping charged once (first shipment)
- Each shipment gets tracking
- Status shows PARTIALLY_SHIPPED

Backorder Handling:
- Expected date communicated
- Option to cancel backordered items
- Auto-cancel if > 30 days
- Price honored from original order
- Customer notified of delays
```

**Examples:**
- Example 1: 3 items ordered, 2 available → Ship 2, backorder 1
- Example 2: Customer chose "hold all" → Wait for all 3 items
- Example 3: Backorder exceeds 30 days → Auto-cancel that item

**Affected Screens:**
- Order status display
- Shipment tracking
- Backorder management
- Customer preferences

**Validation Requirements:**
- Check customer preference
- Validate minimum shipment
- Track partial quantities
- Monitor backorder timeframes

**Error Handling:**
- Error condition: Cannot partial ship
- Error message: "All items must ship together for this order type"

**Exceptions:**
- Hazmat must ship complete
- International orders avoid splits
- Gift orders ship together

**Business Rationale:**
Improves customer satisfaction with faster delivery, reduces holding costs, manages inventory efficiently, provides flexibility.

---

### BR-ORDER-005: Order Return Windows

**Description:**
Time limits and conditions for accepting returns based on product type.

**Trigger Condition:**
- Return request initiated
- Order delivered
- Return window check

**Rule Logic:**
```
Standard Return Windows:
- Electronics: 30 days from delivery
- Clothing/Shoes: 60 days
- Consumables: No returns (unless defective)
- Digital products: No returns after download
- Custom/Personalized: No returns
- Sale/Clearance: 14 days
- Regular items: 30 days

Extended Windows:
- Holiday purchases: Until January 31
- VIP customers: +30 days
- Defective items: 1 year warranty
- B2B accounts: Per contract

Return Eligibility:
IF current_date > delivery_date + return_window THEN
  Reject return
ELSE IF item_used AND not_defective THEN
  May apply restocking fee
ELSE IF original_packaging_missing THEN
  May reduce refund amount
ELSE
  Full return accepted
```

**Examples:**
- Example 1: Laptop delivered 35 days ago → Outside 30-day window
- Example 2: Holiday gift bought Nov 15 → Returnable until Jan 31
- Example 3: Downloaded software → No return available

**Affected Screens:**
- Return request forms
- Order detail pages
- Return policy display
- Admin return processing

**Validation Requirements:**
- Calculate return deadline
- Check product category
- Verify purchase date
- Validate condition requirements

**Error Handling:**
- Error condition: Outside return window
- Error message: "This item's return window expired on [date]"

**Exceptions:**
- Warranty claims different process
- Damaged in shipping always accepted
- Wrong item sent always accepted

**Business Rationale:**
Balances customer satisfaction with return costs, prevents abuse, aligns with industry standards, protects margins.

---

### BR-ORDER-006: Recurring Order Management

**Description:**
Rules for handling subscription and recurring orders.

**Trigger Condition:**
- Subscription schedule triggered
- Customer modifies subscription
- Payment for recurring order

**Rule Logic:**
```
Recurring Order Creation:
- Generate 3 days before due date
- Use saved payment method
- Apply current pricing (unless locked)
- Same shipping address required
- Email reminder 2 days prior

Subscription Status Flow:
TRIAL → ACTIVE → PAUSED/CANCELLED/EXPIRED

Modification Rules:
- Frequency: Change anytime, effective next cycle
- Quantity: Update before next processing
- Skip: Allow up to 3 skips per year
- Pause: Maximum 3 months
- Cancel: Immediate or end of period

Payment Failures:
- Retry after 1 day
- Retry after 3 days
- Retry after 5 days
- Suspend after 3 failures
- Cancel after 30 days suspended
```

**Examples:**
- Example 1: Monthly subscription due 15th → Order created 12th
- Example 2: Payment fails → Retry schedule activated
- Example 3: Customer skips month → Next order in 2 months

**Affected Screens:**
- Subscription management
- Recurring order preview
- Payment update forms
- Cancellation flow

**Validation Requirements:**
- Valid payment method
- Active subscription status
- Delivery address valid
- Product still available

**Error Handling:**
- Error condition: Cannot process recurring order
- Error message: "Please update your payment method to continue subscription"

**Exceptions:**
- Trial periods have different rules
- Annual subscriptions non-refundable
- B2B subscriptions may have contracts

**Business Rationale:**
Predictable revenue stream, customer convenience, reduced acquisition costs, higher lifetime value.

---

### BR-ORDER-007: Split Order Processing

**Description:**
Orders may be split for various operational reasons.

**Trigger Condition:**
- Multiple fulfillment centers
- Mixed product types
- Capacity constraints
- Express items included

**Rule Logic:**
```
Automatic Split Triggers:
- Different warehouses required
- Physical + digital products
- Regular + hazmat items
- Different delivery speeds
- Vendor drop-ship items

Split Constraints:
- Maximum 5 splits per order
- Minimum value per split: $10
- Customer charged shipping once
- Single invoice maintained
- Parent order tracks all splits

Split Order Creation:
FOR each fulfillment group:
  Create child order
  Assign items and quantities
  Calculate proportional tax
  Assign fulfillment center
  Generate tracking
  Link to parent order
```

**Examples:**
- Example 1: Items from 2 warehouses → 2 shipments created
- Example 2: Book + software → Physical ships, digital delivers instantly
- Example 3: Regular + express items → Split by delivery speed

**Affected Screens:**
- Order tracking page
- Shipment notifications
- Admin order view
- Warehouse systems

**Validation Requirements:**
- Maintain order integrity
- Track all splits
- Aggregate for reporting
- Coordinate communications

**Error Handling:**
- Error condition: Too many splits required
- Error message: "This order requires special handling"

**Exceptions:**
- Gift orders avoid splits
- International orders minimize splits
- Some items must ship together

**Business Rationale:**
Optimizes fulfillment costs, enables faster delivery, supports complex operations, improves efficiency.

---

### BR-ORDER-008: Order Priority and Routing

**Description:**
Orders are prioritized and routed based on various factors.

**Trigger Condition:**
- Order placement
- Fulfillment assignment
- Capacity planning

**Rule Logic:**
```
Priority Scoring:
Base Priority = 100
IF express_shipping THEN priority += 50
IF VIP_customer THEN priority += 30
IF perishable_items THEN priority += 40
IF backorder_recovery THEN priority += 20
IF high_value (>$500) THEN priority += 25
IF B2B_urgent THEN priority += 35
IF same_day_delivery THEN priority = 200 (highest)

Routing Rules:
1. Check inventory availability by location
2. Calculate shipping cost/time per location
3. Consider warehouse capacity
4. Apply business rules (region locks, etc.)
5. Select optimal fulfillment center
6. Queue by priority score

Load Balancing:
- Monitor warehouse queues
- Redistribute if capacity exceeded
- Consider carrier capacity
- Balance cost vs speed
```

**Examples:**
- Example 1: VIP with express shipping → Priority 180, processed first
- Example 2: Regular ground shipping → Priority 100, standard queue
- Example 3: Same-day delivery → Priority 200, immediate processing

**Affected Screens:**
- Warehouse management systems
- Admin order queues
- Delivery promise display
- Capacity dashboards

**Validation Requirements:**
- Calculate priority correctly
- Route to capable warehouse
- Monitor queue times
- Alert on delays

**Error Handling:**
- Error condition: No warehouse can fulfill
- Error message: Internal routing to resolve

**Exceptions:**
- Manual routing overrides
- Test orders lowest priority
- Emergency orders bypass queue

**Business Rationale:**
Meets delivery promises, optimizes operations, rewards valuable customers, manages costs effectively.

---

### BR-ORDER-009: Order Archival and Retention

**Description:**
Rules for long-term order storage and data retention.

**Trigger Condition:**
- Order completed
- Retention period check
- Archive request
- Compliance requirement

**Rule Logic:**
```
Retention Periods:
- Active orders: Immediate access
- Completed < 2 years: Online access
- Completed 2-7 years: Archive storage
- Completed > 7 years: Purge (except required)

Archived Data Includes:
- Order details and items
- Customer information (anonymized)
- Payment records (tokenized)
- Shipping information
- Communications log
- Status history

Compliance Requirements:
- Financial records: 7 years
- Tax documents: 7 years
- B2B contracts: 10 years
- Warranty orders: Warranty period + 1 year
- GDPR requests: Honor deletion

Access Rules:
- Customer: 2 years direct access
- Customer service: 5 years
- Finance: 7 years
- Legal: As required
```

**Examples:**
- Example 1: 3-year-old order → In archive, retrievable on request
- Example 2: 8-year-old order → Purged except tax records
- Example 3: GDPR deletion request → Remove PII, keep anonymous records

**Affected Screens:**
- Order history pages
- Archive search tools
- Compliance dashboards
- Data retention settings

**Validation Requirements:**
- Track retention dates
- Automate archival process
- Ensure compliance
- Enable retrieval when needed

**Error Handling:**
- Error condition: Cannot retrieve archived order
- Error message: "Historical order requires special retrieval"

**Exceptions:**
- Legal holds prevent deletion
- Dispute orders retained longer
- Some regions have different requirements

**Business Rationale:**
Manages storage costs, ensures compliance, enables customer service, protects business records.

---

### BR-ORDER-010: Order Analytics and Reporting

**Description:**
Order data collection and aggregation rules for business intelligence.

**Trigger Condition:**
- Order state change
- Report generation
- Analytics query
- KPI calculation

**Rule Logic:**
```
Tracked Metrics:
- Order value and items
- Customer segment
- Acquisition channel
- Payment method
- Fulfillment metrics
- Return rate
- Profit margin

Aggregation Rules:
- Real-time: Key metrics
- Hourly: Transaction summaries
- Daily: Full aggregation
- Weekly: Trend analysis
- Monthly: Executive reports

Attribution:
- First touch: Original source
- Last touch: Final source
- Multi-touch: Weighted
- Time decay: Recent weighted higher

Cohort Analysis:
- Group by order date
- Group by customer join date
- Track retention
- Calculate LTV
```

**Examples:**
- Example 1: Order placed → Updates real-time dashboard
- Example 2: Daily aggregation → Calculates conversion rate
- Example 3: Monthly report → Shows trends and comparisons

**Affected Screens:**
- Analytics dashboards
- Report builders
- KPI displays
- Executive summaries

**Validation Requirements:**
- Accurate data capture
- Consistent categorization
- Timely processing
- Data quality checks

**Error Handling:**
- Error condition: Analytics processing fails
- Error message: System logs error, continues order

**Exceptions:**
- Test orders excluded
- Cancelled orders tracked separately
- Returns affect net metrics

**Business Rationale:**
Enables data-driven decisions, measures performance, identifies opportunities, supports strategic planning.

---

## Cross-Functional Order Rules

### Order Number Generation
- Format: [YYYY][MM][DD][SEQUENCE]
- Example: 202411190001
- Unique across system
- Sequential within day
- B2B may use PO numbers

### Order Communication Rules
Notifications sent at:
- Order confirmation
- Payment processed
- Shipment dispatched
- Delivery completed
- Status changes
- Issues detected

### Order Integration Points
- Payment gateway
- Inventory management
- Warehouse management
- Shipping carriers
- Tax services
- Customer service tools
- Analytics platforms
- ERP systems

### Compliance and Audit
- All changes logged with user/timestamp
- Financial records retained per regulations
- Customer data handled per privacy laws
- Regular audit trails generated

---

**Document Version**: 1.0
**Last Updated**: November 19, 2024
**Next Review**: Q1 2025
**Owner**: Order Management Team