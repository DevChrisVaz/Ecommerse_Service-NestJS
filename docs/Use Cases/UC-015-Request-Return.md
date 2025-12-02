# Use Case: Request Return

## Use Case ID
UC-015

## Use Case Name
Request Return

## Actor(s)
- Primary Actor: Customer (Guest or Registered)
- Secondary Actors: System, Customer Service, Return Service, Warehouse

## Preconditions
- Order has been delivered/completed
- Order is within return window
- Product is eligible for return
- Return policy is active
- Customer has order information

## Postconditions
- Success: Return request created, RMA issued, customer notified
- Failure: Return denied, reason provided, alternatives offered

## Triggers
- Customer initiates return from order history
- Customer contacts customer service
- Customer uses return portal
- Defective product reported

## Basic Flow (Happy Path)
1. Customer accesses return initiation:
   - From order history (registered)
   - Via return portal (guest)
   - Through customer service
2. Customer provides order information:
   - Order number
   - Email address
   - ZIP code (for verification)
3. System validates order:
   - Order exists and is verified
   - Customer authorized to return
   - Order status is delivered/completed
4. System retrieves order details:
   - Items purchased
   - Order date
   - Delivery date
   - Payment method
5. System checks return eligibility (BR-OL-005):
   - Within return window (30/60/90 days)
   - Items returnable (not final sale)
   - Condition acceptable
6. System displays returnable items:
   - Product name and image
   - Quantity purchased
   - Price paid
   - Return eligibility status
7. Customer selects items to return:
   - Chooses specific items
   - Indicates quantity to return
   - May keep some items
8. Customer provides return reason:
   - Defective/damaged
   - Wrong item received
   - Not as described
   - Changed mind
   - Better price found
   - No longer needed
9. Customer provides additional details:
   - Description of issue
   - Photos (if damaged)
   - Preferred resolution
10. System calculates return value:
    - Item prices
    - Applicable restocking fees
    - Shipping cost handling
    - Refund amount estimate
11. Customer selects return method:
    - Ship back (label provided)
    - Drop off at store
    - Schedule pickup
12. Customer chooses refund preference:
    - Original payment method
    - Store credit
    - Exchange for different item
13. System creates return request:
    - Generates RMA number
    - Creates return label
    - Sets return expectations
14. System sends confirmation:
    - Email with RMA details
    - Return shipping label
    - Instructions for return
    - Timeline expectations
15. System updates order status
16. System notifies warehouse of expected return

## Alternative Flows

### Alternative Flow 1: Defective Product Return
- **Condition**: Product is defective
- **Steps**:
  1. Customer reports defect
  2. System prioritizes return
  3. No restocking fee applied
  4. Prepaid label always provided
  5. Expedited processing offered
  6. Replacement option provided
  7. Quality team notified
  8. Vendor claim may be initiated

### Alternative Flow 2: Exchange Request
- **Condition**: Customer wants exchange
- **Steps**:
  1. Customer selects exchange option
  2. System shows available alternatives
  3. Customer selects replacement
  4. System checks availability
  5. If available: Exchange approved
  6. New item ships upon receipt
  7. Or advanced exchange (ship first)
  8. Price difference handled

### Alternative Flow 3: Partial Return
- **Condition**: Returning some items from order
- **Steps**:
  1. Customer selects specific items
  2. System calculates partial refund
  3. Shipping may not be refunded
  4. Promotional discounts adjusted
  5. Partial RMA generated
  6. Order partially reversed

### Alternative Flow 4: Digital Product Return
- **Condition**: Digital product refund request
- **Steps**:
  1. System checks digital return policy
  2. Usually more restrictive
  3. Checks usage/download status
  4. If unused: May allow refund
  5. Access revoked upon refund
  6. License deactivated
  7. Instant processing possible

### Alternative Flow 5: B2B Return Request
- **Condition**: Business account return
- **Steps**:
  1. B2B customer initiates return
  2. System checks contract terms
  3. May require approval
  4. Bulk return handling available
  5. Credit memo option offered
  6. NET terms adjustment
  7. Account credit applied

### Alternative Flow 6: Damaged in Shipping
- **Condition**: Item damaged during delivery
- **Steps**:
  1. Customer reports shipping damage
  2. Photos required for claim
  3. System initiates carrier claim
  4. Immediate replacement offered
  5. No return shipping required
  6. Full refund guaranteed
  7. Carrier follow-up handled

### Alternative Flow 7: Return Without Receipt
- **Condition**: Customer has no order info
- **Steps**:
  1. Customer provides details:
     - Email used
     - Approximate date
     - Payment method
  2. System searches for order
  3. If found: Proceeds normally
  4. If not: Store credit only
  5. ID verification required
  6. Return at current price

## Exception Flows

### Exception 1: Outside Return Window
- **Condition**: Return period expired
- **Steps**:
  1. System detects expired window
  2. Shows return period policy
  3. Offers alternatives:
     - Warranty claim (if applicable)
     - Store credit at reduced value
     - Donation option
  4. Manager override possible
  5. Exception logging

### Exception 2: Non-Returnable Item
- **Condition**: Item marked as final sale
- **Steps**:
  1. System identifies non-returnable
  2. Explains policy reason:
     - Hygiene product
     - Customized item
     - Clearance item
     - Digital product
  3. Checks for defect exception
  4. May offer store credit
  5. Customer service escalation

### Exception 3: Suspected Fraud
- **Condition**: Excessive returns detected
- **Steps**:
  1. System flags high return rate
  2. Manual review required
  3. Additional verification needed
  4. May require in-store return
  5. Account may be flagged
  6. Return may be denied
  7. Appeal process available

### Exception 4: Missing Items
- **Condition**: Not all items returned
- **Steps**:
  1. Warehouse reports missing items
  2. Partial refund calculated
  3. Customer notified
  4. Dispute process available
  5. Investigation initiated
  6. Resolution within 5 days

### Exception 5: Item Condition Unacceptable
- **Condition**: Returned item damaged/used
- **Steps**:
  1. Warehouse inspection fails
  2. Photos documented
  3. Refund adjusted or denied
  4. Customer notified with evidence
  5. Item returned to customer
  6. Or disposal with permission
  7. Dispute process available

### Exception 6: Lost Return Package
- **Condition**: Return shipment lost
- **Steps**:
  1. Tracking shows no delivery
  2. Carrier investigation initiated
  3. Customer not penalized
  4. Claim filed with carrier
  5. Refund processed after waiting period
  6. Insurance claim if applicable

## Business Rules
- BR-OL-005: Return and refund request management
- Standard return window: 30 days
- Extended return window for holidays
- Restocking fee may apply (15-25%)
- Original packaging preferred
- Proof of purchase required
- Some items non-returnable
- Shipping costs may not be refunded
- Refund method matches payment method
- Store credit never expires

## Data Requirements
- Input Data:
  - Order number
  - Customer email
  - Items to return
  - Quantities
  - Return reason
  - Condition description
  - Photos (if applicable)
  - Refund preference
- Output Data:
  - RMA number
  - Return label
  - Refund estimate
  - Return instructions
  - Timeline expectations
  - Tracking information
  - Status updates
- Data Validation:
  - Order verification
  - Email validation
  - Date validation
  - Item eligibility
  - Quantity limits

## UI/UX Considerations
- Simple return initiation
- Clear eligibility indicators
- Photo upload capability
- Mobile-responsive design
- Progress tracking
- Clear timeline display
- Print-friendly labels
- Status notifications
- Easy reason selection
- Help text available
- Accessibility features:
  - Screen reader support
  - Keyboard navigation
  - Clear labeling

## Security Considerations
- Order verification required
- Personal data protection
- Secure photo upload
- Return fraud detection
- Audit trail maintenance
- PII data masking
- Rate limiting on requests
- Authentication for registered users

## Performance Requirements
- Return portal load: <2 seconds
- Eligibility check: <1 second
- RMA generation: <3 seconds
- Label generation: <5 seconds
- Support 500 concurrent returns
- 99.9% availability
- Async notification sending

## Related Use Cases
- UC-011: Track Order
- UC-016: Process Refund
- UC-013: View Order History
- UC-063: Generate Return Label
- UC-064: Process Exchange
- UC-065: Customer Service Interaction

## Notes
- Consider automated return approval for trusted customers
- Instant refunds for prime customers
- Returnless refunds for low-value items
- Environmental impact of returns
- Donation options for returns
- Partner with return service providers
- Consider return insurance options

## Acceptance Criteria
- [ ] Return portal accessible
- [ ] Order verification works
- [ ] Eligibility checking accurate
- [ ] RMA number generates
- [ ] Return label creates
- [ ] Multiple return reasons available
- [ ] Photo upload functions
- [ ] Exchange option works
- [ ] Partial returns supported
- [ ] Defective returns prioritized
- [ ] B2B returns handled
- [ ] Email confirmations sent
- [ ] Refund estimates accurate
- [ ] Return window enforced
- [ ] Fraud detection active
- [ ] Performance requirements met
- [ ] Mobile experience optimized