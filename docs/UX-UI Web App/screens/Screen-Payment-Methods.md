# Screen: Payment Methods Management

## Screen Metadata

| Attribute | Value |
|-----------|-------|
| **Platform** | Web App (Responsive) |
| **Screen ID** | WEB-PAYMENT-001 |
| **Screen Name** | Payment Methods / Saved Cards & Wallets |
| **Related Use Cases** | UC-007 (Place Order), UC-008 (Process Payment), UC-012 (Manage Account) |
| **Related Business Requirements** | BR-CA-006, BR-CO-006, BR-PY-001 to BR-PY-006 |
| **User Types** | Registered Customer, B2B Customer |
| **Access Level** | Authenticated users only |
| **Priority** | Critical - Essential for secure payment management and checkout optimization |

---

## 1. Screen Purpose

The Payment Methods screen allows users to securely manage their payment options:
- **View saved payment methods** (cards, digital wallets)
- **Add new payment methods** with PCI-compliant forms
- **Edit payment details** (billing address, expiration)
- **Delete payment methods** with confirmation
- **Set default payment method** for quick checkout
- **Verify cards** with micro-transactions (if required)
- **View transaction history** per card (optional)
- **B2B features** (company cards, purchase limits)

---

## 2. User Stories

**As a registered customer, I want to:**
- Save my credit/debit cards for faster checkout
- Set a default payment method
- Update expiration dates when cards are renewed
- Remove old or expired cards
- See which card is my default
- Add digital wallets (PayPal, Apple Pay, Google Pay)
- Manage payment nicknames (Personal Card, Business Card)
- Feel confident my payment data is secure

**As a B2B customer, I want to:**
- Save company credit cards
- Set spending limits per card
- View card usage and transactions
- Assign cards to specific departments
- Restrict card usage to approved users
- Export payment records for accounting

---

## 3. Screen Layout Structure

### Desktop Layout (≥992px)

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER                                                          │
│ [Logo] Categories Deals  [Search]  🛒(3) ♡(12) John ▼         │
├─────────────────────────────────────────────────────────────────┤
│ Home > My Account > Payment Methods                             │
├──────────────┬──────────────────────────────────────────────────┤
│ SIDEBAR NAV  │ PAYMENT METHODS                                  │
│              │                                                  │
│ Overview     │ [+ Add Payment Method]                           │
│ Orders       │                                                  │
│ Wishlist     │─────────────────────────────────────────────────│
│ Addresses    │ CREDIT & DEBIT CARDS                             │
│ Payment      │                                                  │
│ ────────     │ ┌─────────────────────┬─────────────────────┐  │
│ Subscription │ │ 💳 VISA             │ 💳 MASTERCARD       │  │
│              │ │ Personal Card       │ Business Card       │  │
│ Profile      │ │ (Default)           │                     │  │
│ Settings     │ │                     │                     │  │
│              │ │ •••• •••• •••• 4242 │ •••• •••• •••• 5555 │  │
│ Logout       │ │ Expires: 12/2026    │ Expires: 08/2025    │  │
│              │ │                     │                     │  │
│              │ │ John Doe            │ John Doe            │  │
│              │ │ 123 Main Street     │ 456 Business Blvd   │  │
│              │ │ Anytown, CA 12345   │ Commerce, CA 90001  │  │
│              │ │                     │                     │  │
│              │ │ ✓ Default Method    │ ⚠️ Expiring Soon    │  │
│              │ │                     │                     │  │
│              │ │ [Edit] [Remove]     │ [Edit] [Remove]     │  │
│              │ └─────────────────────┴─────────────────────┘  │
│              │                                                  │
│              │ DIGITAL WALLETS                                  │
│              │                                                  │
│              │ ┌─────────────────────┬─────────────────────┐  │
│              │ │  PAYPAL            │  APPLE PAY          │  │
│              │ │                     │                     │  │
│              │ │ Connected           │ Connected           │  │
│              │ │ user@example.com    │ iPhone 15 Pro       │  │
│              │ │                     │ •••• 1234           │  │
│              │ │                     │                     │  │
│              │ │ [Disconnect]        │ [Manage]            │  │
│              │ └─────────────────────┴─────────────────────┘  │
│              │                                                  │
│              │ ┌────────────────────────────────────────────┐  │
│              │ │ 🔒 Security Notice                         │  │
│              │ │ Your payment information is encrypted and  │  │
│              │ │ securely stored. We never share your data. │  │
│              │ │ PCI DSS Level 1 Compliant                  │  │
│              │ └────────────────────────────────────────────┘  │
└──────────────┴──────────────────────────────────────────────────┘
```

### Mobile Layout (<768px)

```
┌─────────────────────────┐
│ HEADER                  │
│ ← Payment      + Add    │
├─────────────────────────┤
│ Payment Methods         │
├─────────────────────────┤
│ CARDS                   │
│ ┌─────────────────────┐ │
│ │ 💳 VISA (Default)   │ │
│ │ Personal Card       │ │
│ │                     │ │
│ │ •••• 4242           │ │
│ │ Exp: 12/2026        │ │
│ │                     │ │
│ │ John Doe            │ │
│ │ 123 Main St         │ │
│ │ Anytown, CA 12345   │ │
│ │                     │ │
│ │ ✓ Default           │ │
│ │                     │ │
│ │ [Edit] [Remove]     │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ 💳 MASTERCARD       │ │
│ │ Business Card       │ │
│ │                     │ │
│ │ •••• 5555           │ │
│ │ Exp: 08/2025        │ │
│ │ ⚠️ Expiring Soon    │ │
│ │                     │ │
│ │ [Edit] [Remove]     │ │
│ └─────────────────────┘ │
│                         │
│ WALLETS                 │
│ ┌─────────────────────┐ │
│ │  PAYPAL            │ │
│ │ user@example.com    │ │
│ │ [Disconnect]        │ │
│ └─────────────────────┘ │
│                         │
│ 🔒 Secure & Encrypted   │
│ PCI DSS Compliant       │
│                         │
│ [+ Add Payment Method]  │
└─────────────────────────┘
```

### Add Card Modal/Form

```
┌─────────────────────────────────────────┐
│ Add Payment Method                 [✕] │
├─────────────────────────────────────────┤
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ Card Nickname (optional)          │  │
│ │ Personal Card, Business Card...   │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ Card Number *                     │  │
│ │ 1234 5678 9012 3456      [💳]     │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ┌───────────┬──────────┬────────────┐  │
│ │ Exp Date *│ CVV *    │            │  │
│ │ 12 / 26   │ •••      │   [?]      │  │
│ └───────────┴──────────┴────────────┘  │
│                                         │
│ ┌────────────────┬──────────────────┐  │
│ │ First Name *   │ Last Name *      │  │
│ │ John           │ Doe              │  │
│ └────────────────┴──────────────────┘  │
│                                         │
│ BILLING ADDRESS                         │
│ ○ Same as shipping address              │
│ ○ Use different billing address         │
│                                         │
│ [If different selected, show address    │
│  fields similar to Address Management]  │
│                                         │
│ ☐ Set as default payment method         │
│ ☐ Save for future purchases             │
│                                         │
│ 🔒 Your payment information is          │
│    encrypted and secure                 │
│                                         │
│ [Cancel]             [Save Card]        │
│                                         │
└─────────────────────────────────────────┘
```

---

## 4. Components Hierarchy

### Payment Methods List
1. **Header**
   - Title: "Payment Methods"
   - Add New button (primary)

2. **Sections**
   - Credit & Debit Cards
   - Digital Wallets
   - Bank Accounts (optional)

### Payment Card Component
1. **Card Visual**
   - Card brand icon/logo (Visa, Mastercard, Amex)
   - Nickname: "Personal Card"
   - Default badge: "(Default)" or "✓ Default"

2. **Card Details**
   - Masked number: •••• •••• •••• 4242
   - Expiration: "Expires: 12/2026"
   - Cardholder name
   - Billing address (preview)

3. **Status Indicators**
   - ✓ Default Method (green)
   - ⚠️ Expiring Soon (yellow, if < 3 months)
   - ⚠️ Expired (red)
   - ✓ Verified

4. **Actions**
   - Edit button
   - Remove button
   - Set as Default button

### Digital Wallet Component
1. **Wallet Type**
   - PayPal logo + name
   - Apple Pay logo + name
   - Google Pay logo + name

2. **Connection Status**
   - "Connected" badge
   - Associated email/device
   - Last 4 digits (if applicable)

3. **Actions**
   - Disconnect button
   - Manage button (opens provider)

### Add Payment Form
1. **Card Information**
   - Nickname (optional)
   - Card number (with brand detection)
   - Expiration date (MM/YY)
   - CVV/CVC (with tooltip)
   - Cardholder name

2. **Billing Address**
   - Radio: Same as shipping / Different
   - If different: Full address form
   - Address dropdown (from saved)

3. **Options**
   - Default payment checkbox
   - Save for future checkbox

4. **Security Notice**
   - PCI DSS badge
   - Encryption notice

5. **Actions**
   - Cancel button
   - Save Card button

### Delete Confirmation Modal
```
┌─────────────────────────────┐
│ Remove Payment Method?      │
├─────────────────────────────┤
│ Are you sure you want to    │
│ remove this payment method? │
│                             │
│ 💳 VISA •••• 4242           │
│ Expires: 12/2026            │
│                             │
│ This action cannot be       │
│ undone.                     │
│                             │
│ [Cancel]    [Remove]        │
└─────────────────────────────┘
```

### Empty State
```
┌─────────────────────────────┐
│ No Payment Methods Saved    │
│                             │
│ 💳                          │
│                             │
│ Add a payment method for    │
│ faster, secure checkout.    │
│                             │
│ [Add Payment Method]        │
└─────────────────────────────┘
```

---

## 5. Screen States

### 5.1 Default State (With Cards)
- Payment cards displayed
- Default card marked
- All actions available

### 5.2 Empty State (No Cards)
- Empty state message
- Add payment CTA

### 5.3 Loading State
- Skeleton payment cards
- Header loaded

### 5.4 Add Card Modal Open
- Form displayed
- Fields empty
- Save disabled until valid

### 5.5 Edit Card Modal Open
- Form pre-filled (except CVV)
- Masked card number
- Save enabled

### 5.6 Form Validation Error
```
⚠️ Please check the following:
   - Card number is invalid
   - CVV must be 3-4 digits
   - Expiration date has passed
```

### 5.7 Card Saved (Toast)
```
✓ Payment Method Added
  VISA •••• 4242 saved successfully
```

### 5.8 Card Removed (Toast)
```
✓ Payment Method Removed
  [Undo] [Dismiss]
```

### 5.9 Default Changed (Toast)
```
✓ Default Payment Updated
  VISA •••• 4242 is now your default
```

### 5.10 Expiring Soon Warning
```
⚠️ Card Expiring Soon
   Your Mastercard expires in 2 months.
   [Update Expiration]
```

---

## 6. Interactive Elements

| Element | Interaction | Behavior |
|---------|-------------|----------|
| **Add Payment Method** | Click | Open add card modal/form |
| **Edit** | Click | Open edit modal with masked data |
| **Remove** | Click | Show confirmation modal |
| **Set as Default** | Click | Set as default, update UI |
| **Save Card** | Click | Validate, tokenize, submit |
| **Cancel** | Click | Close modal, discard changes |
| **Remove Confirm** | Click | Delete card, update list |
| **Undo Remove** | Click | Restore deleted card (30s window) |
| **Connect Wallet** | Click | OAuth flow to payment provider |
| **Disconnect Wallet** | Click | Revoke connection |
| **Card Number Field** | Type | Auto-detect brand, format with spaces |
| **CVV Field** | Focus | Show tooltip with CVV location |
| **Expiration Field** | Type | Auto-format MM/YY |

---

## 7. Data Requirements

### 7.1 Data to Fetch

**Get Payment Methods:**
```
GET /api/v1/payment-methods

Response:
{
  "paymentMethods": [
    {
      "id": "pm-001",
      "type": "card",
      "nickname": "Personal Card",
      "card": {
        "brand": "visa",
        "last4": "4242",
        "expMonth": 12,
        "expYear": 2026,
        "cardholderName": "John Doe",
        "fingerprint": "abc123xyz",
        "funding": "credit"
      },
      "billingAddress": {
        "name": "John Doe",
        "street": "123 Main Street",
        "city": "Anytown",
        "state": "CA",
        "zipCode": "12345",
        "country": "US"
      },
      "isDefault": true,
      "isExpiringSoon": false,
      "isExpired": false,
      "createdAt": "2024-01-15T10:00:00Z"
    },
    {
      "id": "pm-002",
      "type": "paypal",
      "nickname": "PayPal",
      "email": "user@example.com",
      "isDefault": false
    }
  ],
  "totalCount": 2
}
```

### 7.2 Data to Send

**Add Payment Method (Tokenized):**
```
POST /api/v1/payment-methods
{
  "type": "card",
  "nickname": "Personal Card",
  "token": "tok_1A2B3C4D5E6F",  // From payment processor (Stripe, etc.)
  "billingAddress": {
    "name": "John Doe",
    "street": "123 Main Street",
    "city": "Anytown",
    "state": "CA",
    "zipCode": "12345",
    "country": "US"
  },
  "isDefault": true
}

Response:
{
  "success": true,
  "paymentMethod": {...},
  "message": "Payment method added successfully"
}
```

**Update Payment Method:**
```
PUT /api/v1/payment-methods/{paymentMethodId}
{
  "nickname": "Updated Nickname",
  "billingAddress": {...},
  "expMonth": 12,
  "expYear": 2027
}
```

**Delete Payment Method:**
```
DELETE /api/v1/payment-methods/{paymentMethodId}

Response:
{
  "success": true,
  "message": "Payment method removed"
}
```

**Set Default:**
```
PUT /api/v1/payment-methods/{paymentMethodId}/set-default

Response:
{
  "success": true,
  "message": "Default payment method updated"
}
```

**Connect Digital Wallet:**
```
POST /api/v1/payment-methods/connect-wallet
{
  "provider": "paypal",
  "authorizationCode": "auth_code_from_oauth"
}
```

---

## 8. Navigation

**Entry Points:**
- Account Dashboard → "Payment Methods" sidebar
- Checkout → "Manage Payment Methods"
- Header → "My Account" → "Payment Methods"
- Direct URL → `/account/payment-methods`

**Exit Points:**
- Sidebar → Other account pages
- During Checkout → Return to checkout
- Add/Edit Modal → Close to list view

---

## 9. Responsive Behavior

### Mobile (<768px)
- Single column layout
- Full-screen modal for add/edit
- Simplified card display
- Bottom sheet for confirmation
- Stack all form fields

### Tablet (768px-991px)
- 2-column grid
- Modal overlay
- Compact form

### Desktop (≥992px)
- Sidebar navigation
- 2-column payment grid
- Modal for add/edit
- Inline confirmation

---

## 10. Platform-Specific Considerations

### Security & PCI DSS Compliance
- **Never store** raw card numbers or CVV
- **Tokenization** via payment processor (Stripe, Braintree)
- **HTTPS only** for all requests
- **CSP headers** to prevent XSS
- **iframe embedding** for card input (if using hosted fields)
- **3D Secure** support for fraud prevention
- **End-to-end encryption** for sensitive data

### Payment Processor Integration
- Stripe Elements (recommended)
- Braintree Drop-in UI
- PayPal SDK
- Apple Pay JS
- Google Pay API

### Card Brand Detection
- Visa: starts with 4
- Mastercard: starts with 51-55 or 2221-2720
- Amex: starts with 34 or 37
- Discover: starts with 6011, 622126-622925, 644-649, 65

### CVV Validation
- Visa/MC/Discover: 3 digits
- Amex: 4 digits (front of card)

### Expiration Validation
- Month: 01-12
- Year: Current year or future
- Warn if expiring within 3 months

---

## 11. Accessibility Requirements (WCAG 2.1 AA)

### Semantic HTML
- `<form>` for payment forms
- Proper `<label>` associations
- `<button>` for actions
- Error messages in `<span role="alert">`

### Keyboard Navigation
- Tab through all fields
- Enter to submit
- Escape to close modal
- Arrow keys in dropdowns

### Screen Reader Support
- ARIA labels for card inputs
- Live regions for validation errors
- Card brand announced
- Security notices announced

### Visual Accessibility
- High contrast for form fields
- Clear focus indicators
- Error messages visible
- CVV tooltip accessible

---

## 12. Performance Considerations

### Loading Strategy
- Load payment methods on mount
- Lazy load payment processor SDK
- Prefetch on hover

### Caching Strategy
- Cache payment methods list (1 min TTL)
- No caching of sensitive data
- Optimistic UI updates

### Performance Targets
- LCP: <2.0s
- Payment SDK load: <1s
- Form submission: <500ms
- Tokenization: <1s

---

## 13. Related Screens

- ← Account Dashboard
- ↔ Checkout (payment selection)
- ← Billing History (future)
- → Transaction Details (future)

---

## 14. Design Notes

### Visual Hierarchy
- Default card: Most prominent
- Card details: Clear, scannable
- Security badges: Visible, trustworthy

### Color Usage
- Default badge: Green or brand color
- Expiring soon: Yellow/Orange
- Expired: Red
- Delete: Red (danger)
- Security: Blue/green (trust)

### Typography
- Card brand/nickname: 18px, bold
- Card number: 16px, monospace
- Labels: 12px, medium
- Security notice: 13px, regular

### Card Brand Icons
- Use official brand logos
- Consistent sizing (32x20px)
- High DPI support

### Security Badges
- PCI DSS Level 1 logo
- SSL/TLS lock icon
- Payment processor logos

### Animations
- Card hover: Subtle lift
- Modal: Fade in/slide up
- Delete: Fade out
- Success: Checkmark animation
- Form validation: Shake on error

---

## 15. Acceptance Criteria

**Functional:**
- ✓ Users can add credit/debit cards
- ✓ Users can edit card details (except number)
- ✓ Users can remove cards
- ✓ Users can set default payment
- ✓ Digital wallets connect/disconnect
- ✓ Card validation works
- ✓ Tokenization succeeds
- ✓ Delete requires confirmation
- ✓ Expiring cards flagged

**Security:**
- ✓ PCI DSS compliant
- ✓ No raw card data stored
- ✓ Tokens used for all transactions
- ✓ HTTPS enforced
- ✓ CVV never stored
- ✓ 3D Secure supported

**Performance:**
- ✓ Page load <2s
- ✓ SDK load <1s
- ✓ Form submission <500ms

**Accessibility:**
- ✓ WCAG 2.1 AA compliant
- ✓ Keyboard navigation functional
- ✓ Screen reader compatible

---

## 16. Form Validation Rules

| Field | Rules |
|-------|-------|
| **Card Number** | Required, 13-19 digits, valid Luhn check |
| **Expiration** | Required, MM/YY, future date |
| **CVV** | Required, 3-4 digits based on brand |
| **Cardholder Name** | Required, 2-50 chars, letters and spaces |
| **Nickname** | Optional, 2-30 chars |
| **Billing Address** | Same validation as Address Management |

---

## 17. Error Messages

| Error Type | Message |
|------------|---------|
| **Invalid Card** | This card number is invalid. Please check and try again. |
| **Expired Card** | This card has expired. Please use a different card. |
| **Invalid CVV** | CVV must be 3 digits (or 4 for Amex). |
| **Declined** | This card was declined. Please try another payment method. |
| **Duplicate Card** | This card is already saved to your account. |
| **Network Error** | Unable to save payment method. Please check your connection. |
| **Server Error** | Something went wrong. Please try again later. |

---

## 18. B2B Enhancements

### Additional Features
- Company credit cards
- Department-specific cards
- Spending limits per card
- Approval workflows
- Monthly spending reports
- Invoice payment (Net 30, etc.)
- Purchase order payments
- ACH/Wire transfer support

### Additional Fields
- Company name
- Department/cost center
- Cardholder role
- Spending limit
- Approval required

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial payment methods specification |

---

**Document Status**: ✅ Complete and Ready for Implementation
