# Use Case: B2B Purchase Order Creation

## Use Case ID
UC-013

## Use Case Name
B2B Purchase Order Creation

## Actor(s)
- Primary Actor: B2B Buyer (Authorized Purchaser)
- Secondary Actors: System, Approval Manager, Inventory Service, Credit Service

## Preconditions
- B2B account is active and in good standing
- Buyer is authorized to create purchase orders
- Products are available in B2B catalog
- Credit limit is established and not exceeded
- System has current contract pricing

## Postconditions
- Success: Purchase order created and submitted for processing/approval
- Failure: PO not created, buyer informed of issues

## Triggers
- B2B buyer initiates purchase order creation
- Buyer converts quote to purchase order
- Recurring order triggers PO generation
- Buyer uploads PO from external system

## Basic Flow (Happy Path)
1. B2B buyer logs into business account
2. System verifies buyer authorization level
3. System displays B2B dashboard with:
   - Contract catalog access
   - Credit limit status
   - Recent PO history
   - Quick order tools
4. Buyer selects "Create Purchase Order"
5. System displays PO creation interface
6. **PO Header Information:**
   - System auto-generates PO number
   - Buyer enters internal PO reference (optional)
   - System shows account information
   - Buyer selects billing address
   - Buyer selects shipping address(es)
   - Buyer enters requested delivery date
7. **Add Items to PO:**
   - Buyer browses contract catalog
   - System shows contract pricing (BR-PM-005)
   - System displays volume tiers (BR-PM-004)
   - Buyer adds items with quantities
   - System validates minimum order quantities
   - System calculates line item totals
8. **Bulk Item Entry Option:**
   - Buyer uses quick order form
   - Enters SKUs and quantities
   - Or uploads CSV/Excel file
   - System validates all SKUs
   - System applies contract pricing
9. System calculates PO totals:
   - Subtotal with volume discounts
   - Applicable taxes (BR-TX-003)
   - Shipping estimates
   - Total PO value
10. System validates against credit limit:
    - Checks available credit
    - Includes pending POs
    - Shows credit utilization
11. Buyer adds PO notes/instructions:
    - Special delivery instructions
    - Internal reference numbers
    - Project codes
    - Cost center allocation
12. System checks approval requirements:
    - If under threshold: Direct submission
    - If over threshold: Requires approval
13. Buyer reviews complete PO
14. Buyer submits purchase order
15. System confirms PO submission:
    - Assigns PO status
    - Sends confirmation email
    - Routes for approval if needed
    - Reserves inventory (BR-IT-002)

## Alternative Flows

### Alternative Flow 1: PO Requires Approval
- **Condition**: PO exceeds buyer's approval limit
- **Steps**:
  1. System detects approval requirement
  2. System identifies required approvers
  3. PO status set to "Pending Approval"
  4. System notifies approvers via email
  5. Buyer receives acknowledgment
  6. PO enters approval workflow (UC-014)
  7. Buyer can track approval status
  8. System holds inventory reservation

### Alternative Flow 2: Quote to PO Conversion
- **Condition**: Converting existing quote to PO
- **Steps**:
  1. Buyer accesses saved quotes
  2. Selects quote to convert
  3. System loads quote details
  4. System validates current pricing
  5. System checks availability
  6. Buyer adjusts quantities if needed
  7. Buyer adds PO reference
  8. System creates PO from quote
  9. Original quote marked as converted

### Alternative Flow 3: Recurring PO Creation
- **Condition**: Setting up recurring purchase order
- **Steps**:
  1. Buyer selects "Make Recurring"
  2. Sets recurrence schedule:
     - Weekly/Monthly/Quarterly
     - Specific dates
     - Quantity patterns
  3. Sets duration/end date
  4. System creates PO template
  5. System schedules automatic generation
  6. Notifications configured
  7. Auto-approval rules set if applicable

### Alternative Flow 4: Multi-Ship Purchase Order
- **Condition**: PO ships to multiple locations
- **Steps**:
  1. Buyer selects "Multiple Ship-To"
  2. System enables location allocation
  3. Buyer assigns quantities per location
  4. Different delivery dates per location
  5. System calculates shipping per destination
  6. System shows consolidated view
  7. Single PO with multiple shipments

### Alternative Flow 5: Blanket Purchase Order
- **Condition**: Creating blanket PO for period
- **Steps**:
  1. Buyer selects "Blanket PO"
  2. Sets total value limit
  3. Sets time period
  4. Defines product categories covered
  5. Sets release authorization rules
  6. System creates blanket PO
  7. Enables release orders against blanket
  8. Tracks utilization against limit

### Alternative Flow 6: EDI Purchase Order
- **Condition**: PO received via EDI integration
- **Steps**:
  1. System receives EDI transmission
  2. Parses PO data (850 document)
  3. Validates customer and products
  4. Maps to internal format
  5. Applies business rules
  6. Creates PO automatically
  7. Sends acknowledgment (855)
  8. Processes per normal flow

### Alternative Flow 7: Credit Limit Warning
- **Condition**: PO approaches credit limit
- **Steps**:
  1. System calculates credit impact
  2. Shows warning: "80% of credit limit"
  3. Displays available credit
  4. Buyer can:
     - Reduce PO amount
     - Request credit increase
     - Split into multiple POs
     - Use alternate payment
  5. System provides options
  6. Buyer takes action

## Exception Flows

### Exception 1: Credit Limit Exceeded
- **Condition**: PO exceeds available credit
- **Steps**:
  1. System calculates total exceeds limit
  2. System prevents PO submission
  3. Shows credit limit details
  4. Options provided:
     - Request credit increase
     - Reduce PO value
     - Prepayment option
     - Contact sales team
  5. Buyer must resolve before proceeding

### Exception 2: Item Unavailable
- **Condition**: Product out of stock or discontinued
- **Steps**:
  1. System detects availability issue
  2. Highlights affected items
  3. Shows available alternatives
  4. Provides options:
     - Backorder with date
     - Substitute product
     - Remove from PO
  5. Buyer adjusts PO accordingly

### Exception 3: Contract Pricing Expired
- **Condition**: Contract terms have expired
- **Steps**:
  1. System detects expired contract
  2. Notifies buyer of expiration
  3. Shows standard pricing
  4. Offers to:
     - Request contract renewal
     - Proceed with standard pricing
     - Contact sales team
  5. May require new agreement

### Exception 4: Invalid PO Data
- **Condition**: Bulk upload contains errors
- **Steps**:
  1. System validates upload file
  2. Identifies errors:
     - Invalid SKUs
     - Bad quantities
     - Missing data
  3. Shows error report
  4. Allows partial processing
  5. Buyer corrects and re-uploads
  6. System revalidates

### Exception 5: Approval Chain Broken
- **Condition**: No valid approver available
- **Steps**:
  1. System cannot find approver
  2. Escalation rules trigger
  3. Notification to admin
  4. Alternative approver sought
  5. If unresolved:
     - PO held in pending
     - Manual intervention required
  6. Buyer notified of delay

## Business Rules
- BR-CA-002: B2B account requirements
- BR-CA-003: Account hierarchies
- BR-PM-004: Volume discounts
- BR-PM-005: Contract-based pricing
- BR-PY-003: NET payment terms
- BR-TX-003: Tax-exempt support
- BR-IT-002: Inventory reservation
- Minimum order values may apply
- Maximum PO value limits exist
- Approval thresholds by buyer role
- Credit limit enforcement
- Contract terms must be current
- PO numbers must be unique

## Data Requirements
- Input Data:
  - B2B account ID
  - Buyer credentials
  - PO reference number
  - Bill-to address
  - Ship-to address(es)
  - Product SKUs
  - Quantities
  - Requested delivery dates
  - Special instructions
  - Cost center codes
- Output Data:
  - PO number (system generated)
  - PO status
  - Total value
  - Credit impact
  - Approval requirements
  - Estimated delivery
  - Confirmation details
  - Tracking information
- Data Validation:
  - Valid B2B account
  - Authorized buyer
  - Valid SKUs
  - Quantity minimums
  - Credit availability
  - Address validation

## UI/UX Considerations
- Quick order entry forms
- Bulk upload capability
- Contract catalog filtering
- Volume tier indicators
- Credit limit visibility
- Real-time total calculation
- Save draft functionality
- Order history quick access
- Template/favorite orders
- Mobile-responsive design
- Print-friendly PO format
- Accessibility compliance:
  - Keyboard navigation
  - Screen reader support
  - Clear error messages
  - Focus management

## Security Considerations
- Buyer authorization verification
- Role-based access control
- PO value limits by role
- Audit trail of all changes
- Secure file upload for bulk
- Session management
- IP restrictions (optional)
- Digital signatures for approval
- Data encryption
- Segregation of duties

## Performance Requirements
- PO creation page: <2 seconds
- Product search: <1 second
- Price calculation: <500ms
- Credit check: <1 second
- Bulk upload: <30 seconds
- PO submission: <3 seconds
- Support 200 concurrent PO creations
- Real-time inventory checks

## Related Use Cases
- UC-012: B2B Account Creation
- UC-014: B2B Order Approval
- UC-015: Manage Credit Limits
- UC-016: Manage Sub-Accounts
- UC-057: Contract Pricing Management
- UC-058: Generate Invoice
- UC-059: Process NET Payment

## Notes
- EDI integration critical for large accounts
- Punchout catalog integration may be needed
- Mobile apps improve field ordering
- API access for system integration
- Approval workflows vary by industry
- Government accounts have special requirements
- International B2B needs currency handling

## Acceptance Criteria
- [ ] B2B buyers can create POs
- [ ] Contract pricing displays correctly
- [ ] Volume discounts calculate properly
- [ ] Credit limit validation works
- [ ] Bulk order entry functions
- [ ] CSV/Excel upload works
- [ ] Multiple ship-to addresses supported
- [ ] Approval routing triggers correctly
- [ ] PO number generation unique
- [ ] Inventory reserves properly
- [ ] Tax exemption applies
- [ ] Recurring POs can be configured
- [ ] Quote conversion works
- [ ] EDI integration functional
- [ ] Email confirmations send
- [ ] Draft save functionality works
- [ ] Performance requirements met
- [ ] Security controls in place