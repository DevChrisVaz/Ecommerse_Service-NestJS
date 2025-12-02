# Order Tracking Screen

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-CHK-003
- **Primary Use Case(s)**: UC-011 (Track Order)
- **Business Requirements**: BR-OL-001, BR-OL-006
- **User Types**: Customer, B2B User, Guest (with tracking link)
- **Access Level**: Authenticated or Anonymous (with tracking number)

## Screen Purpose
Display real-time order status, shipment tracking, and delivery progress. Provide delivery updates and estimated arrival information.

## User Stories
- As a customer, I want to track my order so I know when it will arrive
- As a user, I want delivery updates so I'm not surprised by delivery timing
- As a shopper, I want to contact support if there are issues with my order

## Screen Layout Structure

### Header
- Back Button
- Title: "Track Order"
- Order Number
- Share Tracking button

### Main Content

**Delivery Status** (prominent):
- Current status headline
  - Order Placed
  - Processing
  - Shipped
  - Out for Delivery
  - Delivered
- Estimated delivery date/time
- Visual progress bar/stepper

**Tracking Timeline**:
- Chronological event list
- Each event:
  - Status icon
  - Status description
  - Location (if applicable)
  - Date and time
  - Details expandable

**Package Information**:
- Tracking number (copyable)
- Carrier name and logo
- Shipping method
- Package weight/dimensions (if available)
- "Track with [Carrier]" link

**Delivery Address**:
- Shipping address
- Delivery instructions
- Map view option

**Order Summary** (collapsible):
- Product list
- Order total
- View Full Order Details link

**Action Buttons**:
- View in Maps
- Contact Carrier
- Contact Support
- Cancel Order (if eligible)
- Return/Exchange (post-delivery)

**Delivery Instructions**:
- Special instructions
- Safe place
- Signature required indicator

## Components Hierarchy
```
OrderTrackingScreen
├── Header
│   ├── Back Button
│   ├── Order Number
│   └── Share Button
├── Scrollable Content
│   ├── Delivery Status Card
│   │   ├── Status Headline
│   │   ├── Delivery Estimate
│   │   └── Progress Indicator
│   ├── Tracking Timeline
│   │   └── Event Item (repeated)
│   │       ├── Status Icon
│   │       ├── Status Text
│   │       ├── Location
│   │       └── Timestamp
│   ├── Package Info Card
│   │   ├── Tracking Number
│   │   ├── Carrier Info
│   │   └── Track with Carrier Link
│   ├── Delivery Address Card
│   │   ├── Address
│   │   └── Map View Button
│   ├── Order Summary (collapsible)
│   │   ├── Product List
│   │   └── View Details Link
│   └── Action Buttons
│       ├── View in Maps
│       ├── Contact Carrier
│       ├── Contact Support
│       └── Cancel/Return Button
└── Delivery Instructions Section
```

## Screen States

### Order Placed
- Preparing your order
- Estimated processing time
- Edit order option (if within window)

### Processing
- Order being prepared
- Estimated ship date

### Shipped
- In transit
- Tracking updates from carrier
- Estimated delivery date

### Out for Delivery
- On the way
- Estimated delivery time window
- Driver location (if available)

### Delivered
- Delivery confirmation
- Delivery photo (if available)
- Received by indicator
- Rate order/product prompt

### Delayed/Issue
- Delay notification
- Updated estimate
- Support contact option

## Interactive Elements

| Element | Type | Action | Result |
|---------|------|--------|--------|
| Back Button | Icon Button | Tap | Return to previous screen |
| Share Button | Icon Button | Tap | Share tracking link |
| Tracking Number | Text | Long Press | Copy tracking number |
| Track with Carrier | Link | Tap | Open carrier tracking website/app |
| View in Maps | Button | Tap | Open maps app with delivery address |
| Contact Carrier | Button | Tap | Call/message carrier |
| Contact Support | Button | Tap | Open support chat/contact |
| Cancel Order | Button | Tap | Cancel order confirmation |
| Return/Exchange | Button | Tap | Navigate to Return Request |
| View Details | Link | Tap | Navigate to Order Detail |
| Map View | Button | Tap | Show delivery location on map |
| Pull Down | Gesture | Pull-to-refresh | Reload tracking info |

## Data Requirements

### Data to Display
- Order number
- Current status
- Tracking events with timestamps
- Tracking number
- Carrier information
- Delivery address
- Estimated delivery date/time
- Product list
- Delivery instructions

### Data to Collect
- Tracking page views
- Time spent tracking
- Support contact triggers
- Carrier tracking link clicks
- Delivery confirmation

## Navigation

### Entry Points
- Order Confirmation Screen
- Order History Screen
- Order Detail Screen
- Push notification (delivery update)
- Email tracking link (guest)
- Deep link with tracking number

### Exit Points
- Back → Previous screen
- View Details → Order Detail Screen
- Return/Exchange → Return Request Screen
- Maps → Maps app
- Carrier → External carrier app/website
- Support → Support chat/contact

## Responsive Behavior

### Mobile (<576px)
- Full-width cards
- Vertical timeline
- Stacked action buttons

### Tablet (576px-992px)
- Map and timeline side-by-side
- Wider content area
- More visible order summary

## Platform-Specific Considerations

### Mobile App Specific
- Push notifications for status updates
- Real-time tracking updates
- Deep linking from notifications
- Maps integration
- Share tracking via messaging apps
- Add delivery to calendar
- Background tracking updates

## Accessibility Requirements
- Status changes announced
- Timeline events readable
- Buttons clearly labeled
- Tracking number copyable

## Performance Considerations
- Real-time updates via WebSocket or polling
- Cache tracking data
- Background refresh
- Optimize map loading

## Related Screens
- [Order Confirmation Screen](Screen-Order-Confirmation.md)
- [Order History Screen](Screen-Order-History.md)
- [Order Detail Screen](Screen-Order-Detail.md)
- [Return Request Screen](Screen-Return-Request.md)

## Design Notes
- Visual progress indicator
- Real-time updates
- Push notifications for major events
- Carrier integration when available
- Map view for delivery location
- Delivery photo when available
- Estimated time windows
- Proactive communication for delays
- Easy support access
- Post-delivery actions (review, return)

## Wireframe Reference
- Mobile App Wireframes, Section 7: Order Tracking
