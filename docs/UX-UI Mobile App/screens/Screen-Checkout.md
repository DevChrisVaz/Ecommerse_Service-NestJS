# Checkout Screen

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-CHK-001
- **Primary Use Case(s)**: UC-007 (Guest Checkout), UC-008 (Registered User Checkout)
- **Business Requirements**: BR-CO-001 to BR-CO-006, BR-TX-001 to BR-TX-005, BR-PY-001 to BR-PY-006
- **User Types**: Guest, Customer, B2B User
- **Access Level**: Public (guest allowed), Enhanced for authenticated

## Screen Purpose
Multi-step checkout process for completing purchases. Collect shipping, payment, and order confirmation information while providing order summary and total calculations.

## User Stories
- As a customer, I want a simple checkout so that I can complete my purchase quickly
- As a shopper, I want to see shipping options so that I can choose delivery speed
- As a user, I want secure payment entry so that my information is protected
- As a customer, I want to review my order before purchasing so that I can catch mistakes

## Screen Layout Structure

### Header
- Step Indicator (1 of 3, 2 of 3, 3 of 3)
- Progress Bar
- Close button (confirms exit)

### Multi-Step Content

**Step 1 - Shipping Information**:
- Delivery Address Card
  - Saved addresses (if logged in)
  - Add new address form
  - Address validation
- Contact Information
  - Email (for order confirmation)
  - Phone (for delivery)
- Delivery Instructions (optional)

**Step 2 - Delivery & Payment**:
- Shipping Method Selection
  - Standard (free or cost)
  - Express
  - Same-day (if available)
  - Estimated delivery dates
- Payment Method Selection
  - Saved cards (if logged in)
  - Add new card
  - Alternative payments (PayPal, Apple Pay, Google Pay)
  - Gift cards/store credit
- Billing Address
  - Same as shipping checkbox
  - Different billing address option

**Step 3 - Review & Place Order**:
- Order Summary
  - Product list (thumbnails, names, quantities, prices)
  - Subtotal
  - Shipping cost
  - Tax
  - Discounts/promo codes
  - Total
- Shipping address summary
- Delivery method summary
- Payment method summary (masked card)
- Terms and conditions checkbox
- Place Order button (primary CTA)

### Sticky Bottom Bar (All Steps)
- Order Total
- Next/Continue button
- Back button (steps 2-3)

## Components Hierarchy
```
CheckoutScreen
├── Header
│   ├── Step Indicator
│   ├── Progress Bar
│   └── Close Button
├── Scrollable Content (Step-specific)
│   ├── Step 1 - Shipping
│   │   ├── Address Selection
│   │   ├── Contact Info
│   │   └── Delivery Instructions
│   ├── Step 2 - Delivery & Payment
│   │   ├── Shipping Method Cards
│   │   ├── Payment Method Selection
│   │   └── Billing Address
│   └── Step 3 - Review
│       ├── Order Summary
│       ├── Shipping Summary
│       ├── Delivery Summary
│       ├── Payment Summary
│       └── Terms Checkbox
└── Sticky Bottom Bar
    ├── Order Total
    ├── Back Button
    └── Continue/Place Order Button
```

## Screen States

### Step 1 - Shipping
- Address selection or entry
- Email/phone validation
- Continue enabled when valid

### Step 2 - Delivery & Payment
- Shipping method selected
- Payment method selection
- Card entry and validation
- Continue enabled when payment valid

### Step 3 - Review
- All information summarized
- Edit links for each section
- Place Order enabled when terms accepted

### Loading State
- Address validation loading
- Shipping calculation loading
- Payment processing (after Place Order)
- "Processing your order..." overlay

### Success State
- Order placed successfully
- Redirect to Order Confirmation screen

### Error States
- Invalid address
- Payment declined
- Inventory unavailable
- Network error
- All with retry options

## Interactive Elements

| Element | Type | Action | Result |
|---------|------|--------|--------|
| Close Button | Icon Button | Tap | Confirm exit, save cart |
| Saved Address | Radio Card | Tap | Select address |
| Add Address | Button | Tap | Show address form |
| Edit Address | Link | Tap | Navigate to address edit |
| Shipping Method | Radio Card | Tap | Select method, update total |
| Payment Method | Radio Card | Tap | Select payment |
| Add Card | Button | Tap | Show card entry form |
| Promo Code Link | Link | Tap | Show promo code input |
| Edit Section | Link | Tap | Return to that step |
| Terms Checkbox | Checkbox | Tap | Accept terms, enable Place Order |
| Back Button | Button | Tap | Previous step |
| Continue | Button | Tap | Validate and next step |
| Place Order | Button | Tap | Submit order, process payment |

## Data Requirements

### Data to Display
- Saved addresses (authenticated users)
- Shipping methods and costs
- Saved payment methods (masked)
- Tax calculation
- Order summary
- Estimated delivery dates

### Data to Collect
- Shipping address (validated)
- Contact email and phone
- Selected shipping method
- Payment method details
- Billing address
- Terms acceptance
- Promo code (if applied)

### Data Validation Rules
- Address: Valid format, deliverable
- Email: Valid format
- Phone: Valid format for country
- Card: Valid number, CVV, expiry
- Billing zip: Matches card if required
- Terms: Must be accepted
- Inventory: Available at checkout time

## Navigation

### Entry Points
- Cart → Checkout
- Buy Now from Product Detail
- Saved cart resumption

### Exit Points
- Success → Order Confirmation Screen
- Close → Return to Cart (save progress)
- Error → Stay on checkout with message

## Responsive Behavior

### Mobile (<576px)
- Single column layout
- Full-width cards
- Stacked form fields

### Tablet (576px-992px)
- Two-column layout (order summary sidebar)
- Wider form fields
- More visible order summary

## Platform-Specific Considerations

### Mobile App Specific
- Apple Pay integration (iOS)
- Google Pay integration (Android)
- Auto-fill addresses from system
- Auto-fill payment from wallet
- Biometric auth for payment confirmation
- Keyboard optimization for address entry
- Location services for address suggestions
- Haptic feedback on order placement

## Business Logic Required

### Guest Checkout Email
- **Question**: After guest checkout, create account automatically?
  - Require password to convert to account?
  - Auto-create with email link?
  - Prompt after order placement?

### Inventory Hold
- **Question**: When is inventory reserved during checkout?
  - On cart addition?
  - On checkout start?
  - On payment authorization?
  - Hold duration?

### Failed Payment Recovery
- **Question**: If payment fails, how to recover?
  - Allow retry with same payment?
  - Offer alternative payment methods?
  - Hold order for how long?
  - Send recovery email?

## Accessibility Requirements
- Screen reader: Step and progress announced
- Form labels on all inputs
- Error messages announced
- Payment security assurance announced
- Terms of service accessible

## Performance Considerations
- Address autocomplete: Debounced API
- Tax calculation: Real-time on address change
- Shipping cost: Calculated on method selection
- Payment tokenization: Secure, PCI compliant
- Order submission: Prevent double-submit
- Save progress: Auto-save step data

## Related Screens
- [Shopping Cart Screen](Screen-Shopping-Cart.md)
- [Order Confirmation Screen](Screen-Order-Confirmation.md)
- [Address Management Screen](Screen-Addresses.md)
- [Payment Methods Screen](Screen-Payment-Methods.md)

## Design Notes
- Multi-step reduces cognitive load
- Progress indicator shows completion
- Order summary visible at all steps
- Edit links prevent having to restart
- Guest checkout doesn't require account
- Save progress if user exits
- Clear error messages with solutions
- Security badges for trust
- Mobile payment options prioritized
- One-page checkout option for power users (future)

## Wireframe Reference
- Mobile App Wireframes, Section 6: Checkout Flow
- Component Library: Step Indicator, Address Card, Payment Card
- Checkout Flows: Guest, Registered, B2B
