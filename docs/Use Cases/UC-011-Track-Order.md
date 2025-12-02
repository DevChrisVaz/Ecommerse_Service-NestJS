# Use Case: Track Order

## Use Case ID
UC-011

## Use Case Name
Track Order

## Actor(s)
- Primary Actor: Customer (Guest or Registered)
- Secondary Actors: System, Order Service, Fulfillment Service, Notification Service

## Preconditions
- Order exists in the system
- Order has been confirmed and processed
- Tracking information is available
- Order tracking service is operational

## Postconditions
- Success: Customer views current order status and tracking information
- Failure: Error message displayed with support options

## Triggers
- Customer clicks tracking link in email
- Customer accesses order from account history
- Customer enters order number on tracking page
- Customer receives status update notification

## Basic Flow (Happy Path)
1. Customer accesses order tracking:
   - Via email link
   - Via account order history
   - Via order tracking page
2. For guest orders:
   - Customer enters order number
   - Customer enters email or zip code for verification
3. System validates order access:
   - Verifies order exists
   - Confirms customer authorization
   - Checks order status validity
4. System retrieves order information:
   - Order details and items
   - Current status (BR-OL-001)
   - Status history timeline
   - Fulfillment information
   - Tracking numbers
5. System displays order tracking page with:
   - Order number and date
   - Current status with visual indicator
   - Progress tracker showing stages:
     * Order Placed
     * Processing
     * Shipped/Ready
     * Out for Delivery
     * Delivered/Completed
   - Estimated delivery date
   - Tracking number(s) with carrier links
6. System shows order details:
   - Items ordered with quantities
   - Shipping address
   - Billing information (masked)
   - Payment status
   - Order total
7. System displays shipment tracking:
   - Package location updates
   - Delivery attempts
   - Signature confirmation
   - Proof of delivery
8. Customer can perform actions:
   - View detailed tracking on carrier site
   - Contact customer service
   - Report issues
   - Request updates
9. System logs tracking view for analytics

## Alternative Flows

### Alternative Flow 1: Multiple Shipments
- **Condition**: Order split into multiple packages
- **Steps**:
  1. System detects multiple shipments
  2. System displays each shipment separately
  3. Shows individual tracking for each package
  4. Indicates which items in which package
  5. Shows different delivery dates if applicable
  6. Provides status for each shipment
  7. Customer can track each individually

### Alternative Flow 2: Digital Product Order
- **Condition**: Order contains digital products
- **Steps**:
  1. System identifies digital items
  2. Shows "Delivered" immediately after payment
  3. Displays download/access links
  4. Shows license keys if applicable
  5. Indicates download expiration
  6. Provides re-download options
  7. No shipping tracking displayed

### Alternative Flow 3: Service Order Tracking
- **Condition**: Order is for services
- **Steps**:
  1. System shows service appointment details
  2. Displays appointment date/time
  3. Shows service provider information
  4. Provides appointment status:
     - Scheduled
     - Confirmed
     - In Progress
     - Completed
  5. Shows service location
  6. Allows appointment modifications
  7. Provides contact options

### Alternative Flow 4: Subscription Order
- **Condition**: Tracking subscription delivery
- **Steps**:
  1. System shows subscription details
  2. Displays current shipment status
  3. Shows next shipment date
  4. Provides shipment history
  5. Shows subscription schedule
  6. Allows schedule modifications
  7. Shows billing information

### Alternative Flow 5: B2B Order Tracking
- **Condition**: B2B customer tracks order
- **Steps**:
  1. B2B customer accesses order
  2. System shows purchase order number
  3. Displays approval status if applicable
  4. Shows invoice information
  5. Provides detailed line item status
  6. Shows partial shipment details
  7. Displays credit terms status
  8. Provides documentation downloads

### Alternative Flow 6: Order Delayed
- **Condition**: Order experiencing delays
- **Steps**:
  1. System detects delivery delay
  2. Updates estimated delivery date
  3. Shows delay notification prominently
  4. Explains reason if available
  5. Provides new timeline
  6. Offers customer options:
     - Wait for delivery
     - Cancel order
     - Contact support
  7. May offer compensation

### Alternative Flow 7: Live Tracking
- **Condition**: Real-time delivery tracking available
- **Steps**:
  1. Order out for delivery
  2. System shows live tracking option
  3. Customer enables location tracking
  4. Map displays with delivery vehicle
  5. Shows estimated arrival time
  6. Updates in real-time
  7. Sends arrival notification

## Exception Flows

### Exception 1: Order Not Found
- **Condition**: Invalid order number or email
- **Steps**:
  1. System cannot locate order
  2. Shows "Order not found" message
  3. Suggests checking:
     - Order number spelling
     - Email address used
     - Date range
  4. Provides customer service contact
  5. Offers order search options

### Exception 2: Tracking Unavailable
- **Condition**: Tracking information not yet available
- **Steps**:
  1. Order recently placed
  2. Tracking not yet generated
  3. System shows order confirmed status
  4. Displays "Tracking coming soon" message
  5. Shows estimated availability time
  6. Offers email notification option
  7. Customer can check back later

### Exception 3: Carrier System Down
- **Condition**: External tracking service unavailable
- **Steps**:
  1. System cannot retrieve carrier tracking
  2. Shows last known status
  3. Displays temporary unavailability message
  4. Provides carrier contact information
  5. Suggests trying again later
  6. Shows cached tracking if available

### Exception 4: Delivery Exception
- **Condition**: Package cannot be delivered
- **Steps**:
  1. Carrier reports delivery exception
  2. System updates order status
  3. Shows exception reason:
     - Address issue
     - Recipient not available
     - Weather delay
     - Damaged in transit
  4. Provides resolution options
  5. May trigger customer service case

### Exception 5: Lost Package
- **Condition**: Package marked as lost
- **Steps**:
  1. Tracking shows package lost
  2. System flags order
  3. Notifies customer immediately
  4. Provides options:
     - Replacement shipment
     - Refund
     - Investigation request
  5. Opens support ticket automatically
  6. Follows up with resolution

### Exception 6: Unauthorized Access Attempt
- **Condition**: Invalid verification details
- **Steps**:
  1. Customer fails verification
  2. System counts failed attempts
  3. After 3 attempts: Temporary block
  4. Shows security message
  5. Requires additional verification
  6. May require customer service contact

## Business Rules
- BR-OL-001: Support diverse order statuses
- BR-OL-002: Partial order fulfillment capabilities
- BR-OL-006: Order tracking and status visibility
- BR-CA-006: Order history for registered users
- Guest orders require email verification
- Tracking available for 90 days post-delivery
- Status updates trigger notifications
- B2B orders may have restricted visibility
- International orders show customs status
- Signature items show proof of delivery

## Data Requirements
- Input Data:
  - Order number
  - Email address (guest)
  - ZIP code (optional verification)
  - Customer ID (registered)
- Output Data:
  - Order status
  - Tracking numbers
  - Carrier information
  - Delivery estimates
  - Status history
  - Package location
  - Proof of delivery
  - Order details
- Data Validation:
  - Order number format
  - Email format validation
  - Authorization check
  - Date range validation

## UI/UX Considerations
- Visual progress tracker
- Clear status indicators
- Mobile-responsive design
- Real-time updates if available
- Map integration for live tracking
- Push notification options
- Email/SMS update preferences
- Print-friendly format
- Multiple language support
- Accessibility features:
  - Screen reader compatible
  - Keyboard navigation
  - Clear status descriptions
  - High contrast mode
- Prominent carrier links
- Easy customer service access
- Share tracking capability

## Security Considerations
- Order verification required
- No sensitive payment data shown
- Rate limiting on lookups
- Session timeout for security
- HTTPS required
- No tracking in URLs for guests
- IP logging for access attempts
- PII data masking
- Audit trail of access

## Performance Requirements
- Page load: <2 seconds
- Status refresh: <1 second
- Carrier API call: <3 seconds
- Live tracking update: <500ms
- Support 1000 concurrent tracking views
- Cache tracking data (5-minute TTL)
- CDN for static assets
- Async carrier updates

## Related Use Cases
- UC-013: View Order History
- UC-014: Create Order from Cart
- UC-015: Cancel Order
- UC-016: Request Return
- UC-017: Process Refund
- UC-053: Contact Customer Service
- UC-054: Receive Order Notifications

## Notes
- Consider mobile app push notifications
- QR codes for easy mobile tracking
- Integration with smart home devices
- Voice assistant integration
- Predictive delivery windows
- Weather impact notifications
- Delivery photo capture
- Sustainability tracking information

## Acceptance Criteria
- [ ] Order lookup works with order number
- [ ] Guest verification functions correctly
- [ ] Registered users see order history
- [ ] Current status displays accurately
- [ ] Progress tracker shows correct stage
- [ ] Tracking numbers link to carriers
- [ ] Multiple shipments display separately
- [ ] Digital orders show instant delivery
- [ ] Service orders show appointments
- [ ] Live tracking works when available
- [ ] Status updates reflect immediately
- [ ] Delivery exceptions shown clearly
- [ ] Email notifications can be requested
- [ ] Mobile experience optimized
- [ ] Security verification enforced
- [ ] Performance requirements met
- [ ] Accessibility standards met