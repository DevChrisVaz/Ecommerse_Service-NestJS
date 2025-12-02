# Order Confirmation Screen

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-CHK-002
- **Primary Use Case(s)**: UC-008 (Registered User Checkout)
- **Business Requirements**: BR-OL-001, BR-OL-006
- **User Types**: Customer, B2B User
- **Access Level**: Authenticated (or Guest with order ID)

## Screen Purpose
Confirm successful order placement, provide order details, tracking information, and next steps. Reassure customer and set delivery expectations.

## User Stories
- As a customer, I want order confirmation so I know my purchase was successful
- As a user, I want to see delivery estimate so I know when to expect my order
- As a shopper, I want to track my order so I can monitor its progress

## Screen Layout Structure

### Header
- Success Icon (checkmark animation)
- "Order Confirmed!" headline
- Order Number (large, copyable)

### Main Content

**Order Status Card**:
- Estimated delivery date
- Delivery method
- Tracking available indicator

**Order Summary**:
- Product list (thumbnails, names, quantities)
- Subtotal
- Shipping
- Tax
- Discount
- **Total Amount** (bold)

**Delivery Address**:
- Shipping address
- Contact phone

**Payment Method**:
- Masked card/payment method
- Billing address (if different)

**Order Details**:
- Order placed date/time
- Expected delivery date
- Confirmation email sent notice

**Action Buttons**:
- Track Order (primary)
- Continue Shopping
- View Order Details
- Download Invoice/Receipt (B2B)

**Account Creation Prompt** (if guest):
- "Save your order details"
- Create Account button
- Benefits: Track orders, faster checkout, exclusive deals

**Recommended Products**:
- "Frequently bought together"
- "Complete your purchase"

## Components Hierarchy
```
OrderConfirmationScreen
├── Header
│   ├── Success Animation
│   ├── Confirmation Headline
│   └── Order Number
├── Scrollable Content
│   ├── Order Status Card
│   │   ├── Delivery Estimate
│   │   ├── Delivery Method
│   │   └── Tracking Status
│   ├── Order Summary Section
│   │   ├── Product List
│   │   └── Price Breakdown
│   ├── Delivery Address Card
│   ├── Payment Method Card
│   ├── Order Details Section
│   ├── Action Buttons
│   │   ├── Track Order Button
│   │   ├── Continue Shopping Button
│   │   ├── View Details Button
│   │   └── Download Invoice Button
│   ├── Guest Account Prompt (conditional)
│   └── Recommended Products Carousel
└── Footer (optional)
```

## Screen States

### Default State
- Success animation plays
- All order info displayed
- Confirmation email sent
- Track Order enabled (if tracking available)

### Guest User
- Account creation prompt shown
- Limited order tracking (email link)
- Save order details option

### Registered User
- Full order history access
- Track Order immediately available
- No account prompt

### B2B User
- Download Invoice option
- PO number displayed
- Approval status (if applicable)

## Interactive Elements

| Element | Type | Action | Result |
|---------|------|--------|--------|
| Order Number | Text (copyable) | Long Press | Copy order number |
| Track Order | Button | Tap | Navigate to Order Tracking |
| Continue Shopping | Button | Tap | Navigate to Home Screen |
| View Order Details | Button | Tap | Navigate to Order Detail Screen |
| Download Invoice | Button | Tap | Download/share PDF invoice |
| Create Account | Button | Tap | Pre-filled registration |
| Product Card | Card | Tap | Navigate to Product Detail |
| Delivery Address | Card | Tap | View in maps (optional) |

## Data Requirements

### Data to Display
- Order ID, order number
- Order date/time
- Products ordered
- Prices and totals
- Delivery address
- Payment method (masked)
- Delivery estimate
- Tracking information (if available)

### Data to Collect
- Screen view analytics
- Time spent on confirmation
- Action button clicks
- Account creation conversion (guests)
- Recommended product interactions

## Navigation

### Entry Points
- Successful payment processing from Checkout
- Order placed confirmation

### Exit Points
- Track Order → Order Tracking Screen
- Continue Shopping → Home Screen
- View Details → Order Detail Screen
- Product tap → Product Detail Screen
- Create Account → Registration (pre-filled)

## Responsive Behavior

### Mobile (<576px)
- Single column
- Stacked sections
- Full-width buttons

### Tablet (576px-992px)
- Two-column layout option
- Order summary sidebar
- Larger success icon

## Platform-Specific Considerations

### Mobile App Specific
- Success haptic feedback
- Confirmation animation
- Add to Wallet (shipping updates)
- Calendar event for delivery
- Share order confirmation
- Screenshot order details

## Accessibility Requirements
- Success announced immediately
- Order number readable
- All sections clearly labeled
- Action buttons accessible

## Performance Considerations
- Load immediately after payment
- Order details from checkout context
- Background email sending
- Cache order info locally

## Related Screens
- [Checkout Screen](Screen-Checkout.md)
- [Order Tracking Screen](Screen-Order-Tracking.md)
- [Order Detail Screen](Screen-Order-Detail.md)
- [Order History Screen](Screen-Order-History.md)
- [Registration Screen](Screen-Registration.md)

## Design Notes
- Clear success indicator
- Prominent order number
- Delivery estimate sets expectations
- Guest account conversion opportunity
- Email confirmation sent immediately
- Order saved to account (if logged in)
- Social sharing option
- Add shipping updates to calendar
- Recommended products increase AOV
- Clear next steps

## Wireframe Reference
- Mobile App Wireframes, Section 6.4: Order Confirmation
