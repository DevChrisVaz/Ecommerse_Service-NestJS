# Checkout Payment Screen

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-CHK-005
- **Primary Use Case(s)**: UC-008 (Registered User Checkout), UC-014 (Process Payment)
- **Business Requirements**: BR-PY-001 to BR-PY-006
- **User Types**: Customer, B2B User
- **Access Level**: Authenticated

## Screen Purpose
Select or add payment methods during checkout. Support credit/debit cards, digital wallets, and alternative payment methods with PCI-compliant data collection.

## User Stories
- As a customer, I want to use saved payment methods so checkout is faster
- As a user, I want to use Apple Pay/Google Pay so I don't enter card details
- As a shopper, I want secure payment so my information is protected

## Screen Layout Structure

### Header
- Back Button
- Title: "Payment Method"

### Main Content

**Quick Payment Options**:
- Apple Pay button (iOS)
- Google Pay button (Android)
- PayPal button

**Saved Payment Methods** (if available):
- Card list with:
  - Card brand icon
  - Masked number (•••• 1234)
  - Expiration date
  - Default badge
  - Edit/Delete icons
  - Radio selection

**Add New Card Button**

**Card Entry Form** (when adding):
- Card Number input (with brand detection)
- Cardholder Name
- Expiration Date (MM/YY)
- CVV/CVC
- Save card checkbox
- Set as default checkbox

**Billing Address**:
- Same as shipping checkbox
- Different billing address option

**Gift Card/Store Credit**:
- Apply gift card section
- Apply store credit checkbox

### Footer
- Use This Payment button
- Security badge icons

## Components Hierarchy
```
CheckoutPaymentScreen
├── Header
├── Quick Payment Section
│   ├── Apple/Google Pay Button
│   └── PayPal Button
├── Saved Cards List
│   └── Card Item (repeated)
│       ├── Radio Selection
│       ├── Card Icon
│       ├── Masked Number
│       ├── Expiry
│       └── Edit/Delete Icons
├── Add Card Button
├── Card Form (conditional)
│   ├── Card Number Input (with icon)
│   ├── Name Input
│   ├── Expiry Input
│   ├── CVV Input
│   ├── Save Checkbox
│   └── Default Checkbox
├── Billing Address Section
└── Footer
    ├── Use Payment Button
    └── Security Badges
```

## Screen States

### Selection Mode
- Saved cards displayed
- Quick pay options visible
- One card selected
- Use Payment enabled

### Add Card Mode
- Card form displayed
- Real-time validation
- Brand detection (Visa, MC, Amex, etc.)
- Luhn algorithm validation

### Processing
- Payment verification
- 3D Secure authentication (if required)
- Processing spinner

### Error State
- Invalid card number
- Expired card
- CVV mismatch
- Payment declined

## Interactive Elements

| Element | Type | Action | Result |
|---------|------|--------|--------|
| Back Button | Icon Button | Tap | Return to checkout |
| Apple/Google Pay | Button | Tap | Launch native payment sheet |
| PayPal Button | Button | Tap | Launch PayPal auth flow |
| Card Item | Radio Card | Tap | Select payment method |
| Add Card Button | Button | Tap | Show card entry form |
| Card Number | Input | Type | Detect brand, validate format |
| Expiry | Input | Type | Auto-format MM/YY |
| CVV | Input | Type | Validate length by card type |
| Same as Shipping | Checkbox | Tap | Use shipping address for billing |
| Use Payment | Button | Tap | Return to checkout with payment method |

## Data Requirements

### Data to Display
- Saved payment methods (tokenized)
- Accepted card brands
- Security badges

### Data to Collect
- Card number (tokenized immediately)
- Cardholder name
- Expiration date
- CVV (not stored)
- Billing address
- Save preference

### Data Validation Rules
- Card number: Luhn algorithm, 13-19 digits
- Expiry: Future date, MM/YY format
- CVV: 3-4 digits based on card type
- Name: 2-50 characters
- PCI compliance: No plain-text card storage

## Navigation

### Entry Points
- Checkout Step 2 - Payment Selection
- Edit Payment from Review step

### Exit Points
- Use Payment → Return to Checkout
- Cancel → Return to Checkout
- 3D Secure → External auth, return on complete

## Platform-Specific Considerations

### Mobile App Specific
- Apple Pay integration (PassKit)
- Google Pay integration
- Biometric auth for stored cards
- Secure enclave for card tokenization
- Card scanner (camera OCR)
- PCI-compliant payment SDKs (Stripe, Braintree)

## Business Logic Required

### 3D Secure Requirement
- **Question**: When is 3D Secure authentication required?
  - All transactions?
  - Above certain amount threshold?
  - Based on card issuer?
  - High-risk transactions only?

## Accessibility Requirements
- Form labels on all payment inputs
- Secure entry announced
- Error messages clear and actionable
- CVV help accessible

## Performance Considerations
- Card tokenization: Immediate on entry
- Payment method validation: Real-time
- 3D Secure: Handle redirects efficiently
- Saved cards: Encrypted storage

## Related Screens
- [Checkout Screen](Screen-Checkout.md)
- [Payment Methods Management](Screen-Payment-Methods.md)

## Design Notes
- Quick pay options prioritized
- Card scanner for easier entry
- Real-time brand detection
- CVV help tooltip
- Saved cards for faster checkout
- PCI compliance mandatory
- Security badges for trust
- 3D Secure handled seamlessly

## Wireframe Reference
- Mobile App Wireframes, Section 6.3: Payment Selection
