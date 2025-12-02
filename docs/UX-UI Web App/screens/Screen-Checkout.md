# Screen: Checkout

## Screen Metadata

| Attribute | Value |
|-----------|-------|
| **Platform** | Web App (Responsive) |
| **Screen ID** | WEB-CHECKOUT-001 |
| **Screen Name** | Checkout / Order Placement |
| **Related Use Cases** | UC-007 (Guest Checkout), UC-008 (Registered User Checkout), UC-010 (Apply Promo Code), UC-014 (Process Payment), UC-018 (Calculate Shipping), UC-019 (Calculate Tax) |
| **Related Business Requirements** | BR-CO-001 to BR-CO-006, BR-PY-001 to BR-PY-006, BR-TX-001 to BR-TX-005, BR-CA-001, BR-CA-004, BR-CA-005 |
| **User Types** | Guest, Registered Customer, B2B Customer |
| **Access Level** | Public (guest) / Authenticated (registered/B2B) |
| **Priority** | Critical - Final conversion point |

---

## 1. Screen Purpose

The Checkout screen is the final step before order completion where customers:
- **Provide shipping information** (address, contact details)
- **Select shipping method** (standard, express, next-day)
- **Enter payment information** (credit card, PayPal, other methods)
- **Review order details** before submission
- **Complete purchase** with confidence and security

This is the **most critical conversion screen** - poor UX here directly impacts cart abandonment rates. The design must minimize friction, build trust, and guide users smoothly through the process.

---

## 2. User Stories

**As a guest user, I want to:**
- Complete my purchase without creating an account
- Enter my shipping and billing information quickly
- See all costs upfront (no surprises)
- Choose my preferred shipping method
- Pay securely with my preferred payment method
- Receive order confirmation immediately

**As a registered customer, I want to:**
- Use my saved addresses and payment methods
- Edit saved information if needed
- Complete checkout in minimal steps (express checkout)
- Apply my loyalty points or discounts
- See my order automatically in my history

**As a B2B customer, I want to:**
- Use my company's billing address
- Select NET payment terms if available
- Add purchase order number
- Submit for approval if required
- Split payment across multiple methods

**As any user, I want to:**
- Know my data is secure (trust signals)
- See exactly what I'm paying for
- Be able to go back and edit if needed
- Get real-time validation of my inputs
- Receive clear error messages if something's wrong

---

## 3. Screen Layout Structure

### Desktop Layout - Single Page Checkout (≥992px)

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER (Simplified)                                             │
│ [Logo]                                   🔒 Secure Checkout     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ┌─────────────────────────────────────┐                        │
│ │ ① Shipping  ② Payment  ③ Review    │ (Progress Steps)      │
│ └─────────────────────────────────────┘                        │
│                                                                 │
├────────────────────────────────────┬────────────────────────────┤
│ CHECKOUT FORM                      │ ORDER SUMMARY              │
│                                    │ ───────────────────────    │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │ (3 items)                  │
│ 1. SHIPPING INFORMATION            │ ┌────┐ Product 1  $159.98│
│                                    │ └────┘                     │
│ ○ Sign in for faster checkout     │ ┌────┐ Product 2   $89.99│
│                                    │ └────┘                     │
│ Contact Information                │ ┌────┐ Product 3   $80.00│
│ ┌────────────────────────────────┐ │ └────┘                     │
│ │ Email *                        │ │                            │
│ └────────────────────────────────┘ │ [Edit Cart]                │
│ ┌────────────────────────────────┐ │                            │
│ │ Phone Number *                 │ │ ───────────────────────    │
│ └────────────────────────────────┘ │ Subtotal         $329.97  │
│                                    │ Shipping (Standard) $9.99  │
│ Shipping Address                   │ Tax                $27.20  │
│ ☐ Same as billing address          │ Discount (SAVE20) -$65.99 │
│                                    │ ───────────────────────    │
│ ┌────────────────────────────────┐ │ Total              $301.17│
│ │ First Name *      Last Name *  │ │                            │
│ └────────────────────────────────┘ │ [Promo Code] [Apply]       │
│ ┌────────────────────────────────┐ │                            │
│ │ Address Line 1 *               │ │ ┌────────────────────────┐│
│ └────────────────────────────────┘ │ │ Place Order            ││
│ ┌────────────────────────────────┐ │ └────────────────────────┘│
│ │ Address Line 2 (Optional)      │ │                            │
│ └────────────────────────────────┘ │ • Secure checkout          │
│ ┌──────────┐┌──────────┐┌───────┐ │ • 30-day returns           │
│ │ City *   ││ State *  ││ Zip * │ │ • Free shipping over $50   │
│ └──────────┘└──────────┘└───────┘ │                            │
│ ┌────────────────────────────────┐ │ Need help?                 │
│ │ Country * [USA ▼]              │ │ Call: 1-800-XXX-XXXX      │
│ └────────────────────────────────┘ │ Chat with us               │
│                                    │                            │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  └────────────────────────────┘
│ 2. SHIPPING METHOD                 │
│                                    │
│ ○ Standard (5-7 business days)     │
│   FREE                             │
│                                    │
│ ○ Express (2-3 business days)      │
│   $19.99                           │
│                                    │
│ ○ Next Day (1 business day)        │
│   $29.99                           │
│                                    │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│ 3. PAYMENT INFORMATION             │
│                                    │
│ ○ Credit / Debit Card              │
│ ○ PayPal                           │
│ ○ Apple Pay                        │
│ ○ NET 30 (B2B only)                │
│                                    │
│ [Card Payment Form]                │
│ ┌────────────────────────────────┐ │
│ │ Card Number *                  │ │
│ │ [Visa/MC/Amex icons]           │ │
│ └────────────────────────────────┘ │
│ ┌────────────────────────────────┐ │
│ │ Name on Card *                 │ │
│ └────────────────────────────────┘ │
│ ┌──────────┐┌──────────┐          │
│ │ MM/YY *  ││ CVV *    │          │
│ └──────────┘└──────────┘          │
│                                    │
│ Billing Address                    │
│ ☑ Same as shipping address         │
│                                    │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│ 4. ORDER REVIEW                    │
│                                    │
│ ☑ I agree to Terms & Conditions    │
│ ☐ Sign up for newsletter (10% off)│
│                                    │
│ ┌────────────────────────────────┐ │
│ │ Place Order  →                 │ │
│ └────────────────────────────────┘ │
│                                    │
└────────────────────────────────────┴────────────────────────────┘
```

### Mobile Layout - Multi-Step Checkout (<768px)

```
┌─────────────────────────┐
│ HEADER                  │
│ ← [Logo] 🔒 Secure      │
├─────────────────────────┤
│ ━━━━━━━━━━━━━━━━━━━━━ │
│ Step 1 of 4: Shipping   │
│ ━━━━━━━━━━━━━━━━━━━━━ │
│ Progress: ████░░░░░░░░  │
├─────────────────────────┤
│                         │
│ Contact Information     │
│ ┌─────────────────────┐ │
│ │ Email *             │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ Phone *             │ │
│ └─────────────────────┘ │
│                         │
│ Shipping Address        │
│ ┌─────────────────────┐ │
│ │ First Name *        │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ Last Name *         │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ Address Line 1 *    │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ Address Line 2      │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ City *              │ │
│ └─────────────────────┘ │
│ ┌──────────┐┌─────────┐│
│ │ State *  ││ Zip *   ││
│ └──────────┘└─────────┘│
│ ┌─────────────────────┐ │
│ │ Country * [USA ▼]   │ │
│ └─────────────────────┘ │
│                         │
│ ┌─────────────────────┐ │
│ │ Continue to Ship... │ │
│ └─────────────────────┘ │
│ (Sticky bottom button)  │
│                         │
│ Order Summary (3 items) │
│ Subtotal      $329.97   │
│ ▼ Show details          │
│                         │
└─────────────────────────┘
```

---

## 4. Components Hierarchy

### Header (Simplified Checkout Header)
1. **Logo** (left)
   - Clickable (returns to cart with confirmation)
2. **Security Badge** (right)
   - 🔒 Secure Checkout
   - SSL certificate indicator
3. **Help Link** (optional)
   - Phone, chat, email support

### Progress Indicator
1. **Desktop: Horizontal Steps**
   - Step 1: Shipping (active/completed)
   - Step 2: Payment (pending)
   - Step 3: Review (pending)
   - Visual: Numbers + labels + connecting lines

2. **Mobile: Progress Bar**
   - Text: "Step 1 of 4: Shipping"
   - Visual progress bar (25% filled)
   - Back button (to previous step)

### Main Content (Left Column - Desktop / Full Width - Mobile)

#### Section 1: Shipping Information
1. **Guest/Registered Toggle** (if guest)
   - "Sign in for faster checkout" link
   - Opens login modal/page

2. **Saved Addresses** (if registered)
   - Radio buttons for saved addresses
   - "Use this address" (default selected)
   - "Add new address" option
   - Edit address inline

3. **Contact Information**
   - **Email** (required)
     - Format validation
     - Autocomplete: email
     - Duplicate check (suggest sign in)

   - **Phone Number** (required)
     - Format validation (based on country)
     - Autocomplete: tel
     - For delivery updates

4. **Shipping Address**
   - **Checkbox**: "Same as billing address" (default checked)

   - **First Name** (required)
     - Autocomplete: given-name

   - **Last Name** (required)
     - Autocomplete: family-name

   - **Address Line 1** (required)
     - Autocomplete: address-line1
     - Google Places API integration (optional)

   - **Address Line 2** (optional)
     - Autocomplete: address-line2

   - **City** (required)
     - Autocomplete: address-level2

   - **State/Province** (required)
     - Dropdown or autocomplete
     - Autocomplete: address-level1

   - **Zip/Postal Code** (required)
     - Autocomplete: postal-code
     - Format validation

   - **Country** (required)
     - Dropdown
     - Default: User's location (GeoIP)
     - Autocomplete: country

#### Section 2: Shipping Method
1. **Radio Button Group**
   - Each option shows:
     - Method name (Standard, Express, Next Day)
     - Delivery timeframe (5-7 business days)
     - Price (FREE, $19.99, $29.99)
     - Estimated delivery date (e.g., "Arrives by Nov 25")

   - Visual: Radio button + details card
   - Default: Lowest cost or user preference

#### Section 3: Payment Information
1. **Payment Method Selector**
   - Radio buttons or tabs
   - Options:
     - Credit/Debit Card
     - PayPal
     - Apple Pay (if available)
     - Google Pay (if available)
     - NET 30 Terms (B2B only)
     - Buy Now, Pay Later (Affirm, Klarna)

2. **Credit Card Form** (if selected)
   - **Card Number** (required)
     - Format validation (Luhn algorithm)
     - Card type detection (Visa, MC, Amex, Discover)
     - Icons display detected card
     - Autocomplete: cc-number
     - Input masking: XXXX XXXX XXXX XXXX

   - **Name on Card** (required)
     - Autocomplete: cc-name

   - **Expiration Date** (required)
     - Format: MM/YY
     - Validation: Future date
     - Autocomplete: cc-exp

   - **CVV/CVC** (required)
     - 3-4 digits based on card type
     - Tooltip: "3 digits on back of card"
     - Autocomplete: cc-csc

   - **Billing Address**
     - Checkbox: "Same as shipping address" (default)
     - If unchecked: Full address form
     - Autocomplete attributes for all fields

3. **Alternative Payment Methods**
   - **PayPal**: Button redirects to PayPal
   - **Apple Pay**: Apple Pay button (native integration)
   - **NET 30**: PO number input + credit check
   - **BNPL**: Integration with Affirm/Klarna widget

#### Section 4: Order Review
1. **Order Items Summary** (Collapsible on mobile)
   - Product name, quantity, price
   - Thumbnail images
   - "Edit cart" link

2. **Terms & Conditions**
   - Checkbox (required): "I agree to Terms & Conditions"
   - Link to terms modal/page
   - Validation: Must be checked

3. **Marketing Opt-in** (optional)
   - Checkbox: "Sign up for newsletter (get 10% off next order)"
   - Not required for order completion

4. **Place Order Button**
   - Full-width, prominent
   - Primary color, large size
   - Text: "Place Order" or "Complete Purchase"
   - Disabled until form valid
   - Loading state during submission

### Order Summary Sidebar (Right Column - Desktop)
1. **Cart Items Preview**
   - Thumbnail + name + quantity + price
   - Collapsed by default (show count)
   - Expand to show all items
   - "Edit cart" link → return to cart

2. **Price Breakdown**
   - Subtotal (with item count)
   - Shipping (updates when method selected)
   - Tax (updates based on address)
   - Discount (if promo applied)
   - **Total** (large, bold)

3. **Promo Code Section**
   - Input field
   - "Apply" button
   - Shows applied codes with remove option

4. **Trust Signals**
   - 🔒 Secure checkout (SSL)
   - 30-day return policy
   - Free shipping threshold
   - Money-back guarantee

5. **Help Section**
   - Phone number
   - Live chat link
   - Email support

---

## 5. Screen States

### 5.1 Default State - Guest User (Single Page)
**Characteristics:**
- All sections visible (shipping, payment, review)
- No saved data pre-filled
- "Sign in for faster checkout" banner visible
- Email field triggers duplicate check
- Form validation on blur

**Layout:**
- Single scrolling page
- Order summary sticky on desktop
- Progress indicator at top

### 5.2 Default State - Registered User
**Characteristics:**
- Contact info pre-filled from account
- Saved addresses shown as radio options
- Saved payment methods shown (masked)
- Default selections applied
- Faster path to completion

**Pre-filled Data:**
- Email, phone from account
- Default shipping address selected
- Default payment method selected
- Billing address = shipping (if same)

**Additional Features:**
- "Express Checkout" button (if eligible)
- Loyalty points display/redemption
- Order history quick reference

### 5.3 Multi-Step State (Mobile)
**Step 1: Shipping**
- Contact info + shipping address
- "Continue to Shipping Method" CTA
- Order summary collapsed (expandable)

**Step 2: Shipping Method**
- Radio buttons for shipping options
- "Continue to Payment" CTA
- Back button to edit shipping

**Step 3: Payment**
- Payment method selection
- Payment form
- "Continue to Review" CTA
- Back button to edit shipping method

**Step 4: Review & Place Order**
- Review all entered information
- Edit links for each section
- Terms checkbox
- "Place Order" CTA
- Back button to edit payment

### 5.4 Loading States

**Initial Page Load:**
- Skeleton form fields
- Skeleton order summary
- Progress indicator visible immediately

**Address Validation:**
- Spinner on City/State/Zip fields
- Auto-populate city/state from zip
- Suggest corrected address if invalid

**Shipping Method Selection:**
- Update delivery dates
- Recalculate total
- Brief loading indicator

**Payment Processing:**
- "Place Order" button shows spinner
- Disable all form fields
- Show "Processing payment..." message
- Full-page overlay (prevent navigation)
- Estimated time: "This may take a few seconds"

**Performance Target:**
- Form load: <1s
- Validation response: <200ms
- Payment processing: 2-5s average

### 5.5 Error States

**Validation Errors (Inline):**
- Red border on invalid field
- Error icon (exclamation mark)
- Error message below field
- Examples:
  - "Email format is invalid"
  - "This field is required"
  - "Card number is invalid"
  - "CVV must be 3 digits"

**Payment Declined:**
```
┌─────────────────────────────────┐
│ ❌ Payment Declined             │
│                                 │
│ Your card was declined by your  │
│ bank. Please try a different   │
│ payment method.                 │
│                                 │
│ Reason: Insufficient funds      │
│                                 │
│ [Try Different Card]            │
│ [Contact Support]               │
└─────────────────────────────────┘
```

**Address Validation Failed:**
```
┌─────────────────────────────────┐
│ ⚠️ Address Verification         │
│                                 │
│ We couldn't verify this address.│
│                                 │
│ You entered:                    │
│ 123 Main St, Anytown, CA 12345 │
│                                 │
│ Suggested:                      │
│ 123 Main Street, Anytown, CA    │
│ 12345-6789                      │
│                                 │
│ [Use Suggested]                 │
│ [Use As Entered]                │
└─────────────────────────────────┘
```

**Out of Stock Error:**
```
┌─────────────────────────────────┐
│ ⚠️ Item Out of Stock            │
│                                 │
│ "Wireless Mouse MX Master" is   │
│ no longer available.            │
│                                 │
│ Would you like to:              │
│ • Remove from order             │
│ • Find similar products         │
│                                 │
│ [Update Cart]                   │
└─────────────────────────────────┘
```

**Network Error:**
```
┌─────────────────────────────────┐
│ ❌ Connection Error             │
│                                 │
│ Unable to process your order.   │
│ Please check your connection    │
│ and try again.                  │
│                                 │
│ [Retry]                         │
└─────────────────────────────────┘
```

**Session Timeout:**
```
┌─────────────────────────────────┐
│ ⏱️ Session Expired              │
│                                 │
│ Your session has timed out for  │
│ security. Please review your    │
│ information and try again.      │
│                                 │
│ Your cart is still saved.       │
│                                 │
│ [Continue]                      │
└─────────────────────────────────┘
```

### 5.6 Success States

**Field Validated:**
- Green border on field
- Green checkmark icon
- Subtle animation

**Address Verified:**
- Green checkmark: "✓ Address verified"
- Build confidence

**Payment Authorized:**
- Show success briefly before redirect
- "Payment successful! Creating your order..."
- Redirect to Order Confirmation

---

## 6. Interactive Elements

| Element | Interaction Type | Behavior | Feedback |
|---------|------------------|----------|----------|
| **Sign In Link** | Click | Open login modal or navigate to login | Modal appears or page navigation |
| **Saved Address** | Radio Select | Select saved address, populate form | Radio fills, form updates |
| **Add New Address** | Radio Select | Show empty address form | Form fields appear |
| **Same as Billing** | Checkbox Toggle | Hide/show billing address form | Form section collapses/expands |
| **Address Fields** | Type, Blur | Validate on blur, suggest corrections | Inline validation, error/success states |
| **Zip Code** | Type, Blur | Auto-populate city/state, validate | City/state fields populate, validate |
| **Shipping Method** | Radio Select | Select method, update totals | Radio fills, shipping cost updates, delivery date shows |
| **Payment Method** | Radio/Tab Click | Switch payment form | Show relevant payment form (card, PayPal, etc.) |
| **Card Number** | Type | Validate format, detect card type | Show card logo, validate Luhn |
| **Expiry Date** | Type | Format MM/YY, validate future date | Auto-format, validate |
| **CVV** | Type | Validate 3-4 digits | Show tooltip on focus |
| **Promo Code** | Type, Apply | Validate code, apply discount | Success/error message, totals update |
| **Terms Checkbox** | Check | Enable/disable Place Order button | Button enabled when checked |
| **Edit Cart** | Click | Return to cart page (with confirmation) | Navigate to cart |
| **Show Order Details** | Click (mobile) | Expand/collapse order summary | Summary expands/collapses |
| **Place Order** | Click | Submit order, process payment | Button shows spinner, full-page loading |
| **Back Button** | Click (mobile multi-step) | Return to previous step | Navigate back, preserve data |
| **Continue Button** | Click (mobile multi-step) | Validate section, go to next step | Validation, navigate forward |
| **Help Links** | Click | Open chat, call, or email | Open respective interface |

---

## 7. Data Requirements

### 7.1 Data to Fetch (API Calls)

**Get Cart for Checkout:**
```
GET /api/v1/checkout/init

Response:
{
  "cart": {
    "items": [...],
    "summary": {
      "subtotal": 329.97,
      "shipping": null,
      "tax": null,
      "discount": 0,
      "total": null
    }
  },
  "user": {
    "email": "user@example.com",
    "phone": "+1234567890",
    "addresses": [
      {
        "id": "addr-001",
        "isDefault": true,
        "firstName": "John",
        "lastName": "Doe",
        "addressLine1": "123 Main St",
        "city": "Anytown",
        "state": "CA",
        "zip": "12345",
        "country": "US"
      }
    ],
    "paymentMethods": [
      {
        "id": "pm-001",
        "type": "credit_card",
        "last4": "4242",
        "brand": "visa",
        "expiryMonth": "12",
        "expiryYear": "2025",
        "isDefault": true
      }
    ]
  },
  "shippingMethods": [
    {
      "id": "ship-standard",
      "name": "Standard",
      "description": "5-7 business days",
      "price": 0,
      "estimatedDelivery": "2025-11-25"
    },
    {
      "id": "ship-express",
      "name": "Express",
      "description": "2-3 business days",
      "price": 19.99,
      "estimatedDelivery": "2025-11-22"
    }
  ]
}
```

**Calculate Shipping & Tax:**
```
POST /api/v1/checkout/calculate
{
  "shippingAddress": {...},
  "shippingMethodId": "ship-standard"
}

Response:
{
  "shipping": 9.99,
  "tax": 27.20,
  "total": 301.17,
  "estimatedDelivery": "2025-11-25"
}
```

**Validate Address:**
```
POST /api/v1/checkout/validate-address
{
  "address": {
    "addressLine1": "123 Main St",
    "city": "Anytown",
    "state": "CA",
    "zip": "12345",
    "country": "US"
  }
}

Response:
{
  "valid": true,
  "suggestedAddress": null | {...}
}
```

**Apply Promo Code:**
```
POST /api/v1/checkout/apply-promo
{
  "code": "SAVE20"
}

Response:
{
  "success": true,
  "discount": 65.99,
  "total": 301.17,
  "promotion": {
    "code": "SAVE20",
    "description": "20% off your order"
  }
}
```

### 7.2 Data to Send (Order Placement)

**Submit Order:**
```
POST /api/v1/orders
{
  "cartId": "cart-abc123",
  "customer": {
    "email": "user@example.com",
    "phone": "+1234567890",
    "firstName": "John",
    "lastName": "Doe"
  },
  "shippingAddress": {
    "addressLine1": "123 Main St",
    "addressLine2": "",
    "city": "Anytown",
    "state": "CA",
    "zip": "12345",
    "country": "US"
  },
  "billingAddress": {
    "sameAsShipping": true
  },
  "shippingMethodId": "ship-standard",
  "payment": {
    "method": "credit_card",
    "token": "tok_abc123xyz", // Payment token from Stripe/payment processor
    "saveCard": true
  },
  "promoCode": "SAVE20",
  "agreeToTerms": true,
  "marketingOptIn": false,
  "metadata": {
    "userAgent": "...",
    "ipAddress": "...",
    "sessionId": "..."
  }
}

Response (Success):
{
  "success": true,
  "orderId": "order-001",
  "orderNumber": "ORD-20251119-001",
  "status": "confirmed",
  "total": 301.17,
  "estimatedDelivery": "2025-11-25",
  "confirmationEmail": "user@example.com",
  "redirectUrl": "/order-confirmation/order-001"
}

Response (Error):
{
  "success": false,
  "error": "PAYMENT_DECLINED",
  "message": "Your payment was declined. Please try a different payment method.",
  "details": {
    "code": "insufficient_funds",
    "declineCode": "card_declined"
  }
}
```

### 7.3 Local Storage/State Management

**Checkout State (Auto-save):**
```javascript
{
  "checkoutDraft": {
    "email": "user@example.com",
    "phone": "+1234567890",
    "shippingAddress": {...},
    "billingAddress": {...},
    "shippingMethodId": "ship-standard",
    "lastUpdated": "2025-11-19T12:00:00Z"
  }
}
```

**Session Data:**
- Cart token/session ID
- Authentication token (if logged in)
- Payment processor session

---

## 8. Navigation

### 8.1 Entry Points
- **Shopping Cart** → "Proceed to Checkout" button
- **Mini Cart Dropdown** → "Checkout" link
- **Direct URL** → `/checkout` (redirects if no cart)

### 8.2 Exit Points
- **Logo Click** → Homepage (with confirmation dialog)
- **Place Order Success** → Order Confirmation Page
- **Edit Cart** → Shopping Cart Page
- **Sign In** → Login Page (modal or redirect back)
- **Cancel/Back** → Shopping Cart

### 8.3 Navigation Patterns

**Primary Flow (Guest):**
```
Cart → Checkout (All Sections) → Place Order → Confirmation
```

**Primary Flow (Registered):**
```
Cart → Checkout (Pre-filled) → Review → Place Order → Confirmation
```

**Multi-Step Flow (Mobile):**
```
Cart → Step 1 (Shipping) → Step 2 (Shipping Method) → Step 3 (Payment) → Step 4 (Review) → Place Order → Confirmation
```

**Alternative Flows:**
```
Checkout → Sign In → Checkout (Pre-filled)
Checkout → Edit Cart → Cart → Checkout
Checkout → Payment Declined → Retry Payment
```

---

## 9. Responsive Behavior

### 9.1 Mobile (<768px)

**Layout Strategy: Multi-Step**
- Break into 4 clear steps
- One step visible at a time
- Progress bar at top
- "Continue" button at bottom (sticky)
- Back button in header

**Step Breakdown:**
1. Shipping Info (contact + address)
2. Shipping Method (radio options)
3. Payment (method + form)
4. Review & Place Order

**Optimizations:**
- Larger input fields (16px font minimum)
- Touch-friendly buttons (48px height)
- Inline validation (immediate feedback)
- Auto-advance after valid input (optional)
- Sticky CTA button
- Collapsed order summary (expandable)

### 9.2 Tablet (768px - 991px)

**Layout: Hybrid**
- Single page with sections
- Narrower sidebar (300px)
- Condensed form fields
- 2-column address inputs
- Sticky summary sidebar

**Interaction:**
- Touch-optimized (44px targets)
- Supports mouse hover
- Modal for address validation

### 9.3 Desktop (≥992px)

**Layout: Single Page**
- 2-column layout (form 60% | summary 40%)
- All sections visible
- Sticky order summary
- Inline editing
- Rich hover effects

**Optimizations:**
- Keyboard shortcuts (Tab, Enter)
- Auto-complete extensively
- Real-time validation
- Predictive address entry

---

## 10. Platform-Specific Considerations

### 10.1 SEO Optimization

**Meta Tags:**
```html
<title>Secure Checkout | ShopApp</title>
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="https://example.com/checkout">
```

**Note:** Checkout pages are `noindex, nofollow` - user-specific, no SEO value.

### 10.2 Security & Compliance

**PCI DSS Compliance:**
- Never store full credit card numbers
- Use tokenization (Stripe, Braintree)
- HTTPS required (TLS 1.2+)
- No logging of sensitive payment data

**Security Headers:**
- Content-Security-Policy
- X-Frame-Options: DENY
- Strict-Transport-Security

**Trust Signals:**
- SSL certificate badge
- PCI compliance logo
- Security icons (lock, shield)
- Trust seals (Norton, McAfee)

### 10.3 Payment Integration

**Supported Gateways:**
- Stripe
- PayPal
- Braintree
- Square
- Authorize.net

**Implementation:**
- Client-side tokenization
- 3D Secure / SCA compliance (EU)
- Address Verification Service (AVS)
- CVV verification

**Alternative Payments:**
- Apple Pay (Safari only)
- Google Pay (Chrome)
- PayPal Express
- Buy Now, Pay Later (Affirm, Klarna)

### 10.4 Performance Optimization

**Critical Path:**
1. Checkout page shell (<50KB)
2. Form JavaScript
3. Payment processor SDK
4. Address validation
5. Order summary

**Optimization:**
- Lazy load payment SDKs
- Preload payment processor
- Defer non-critical scripts
- Compress form data

**Performance Targets:**
- Page load: <2s
- Time to Interactive: <3s
- Form validation: <200ms
- Order submission: <5s

---

## 11. Accessibility Requirements (WCAG 2.1 AA)

### 11.1 Semantic HTML

```html
<main role="main" id="main-content">
  <h1>Checkout</h1>

  <nav aria-label="Checkout progress">
    <ol>
      <li aria-current="step">Shipping</li>
      <li>Payment</li>
      <li>Review</li>
    </ol>
  </nav>

  <form aria-labelledby="checkout-form-heading">
    <h2 id="checkout-form-heading" class="sr-only">Checkout Form</h2>

    <fieldset>
      <legend>Shipping Information</legend>
      <!-- Form fields -->
    </fieldset>

    <fieldset>
      <legend>Payment Information</legend>
      <!-- Payment fields -->
    </fieldset>
  </form>

  <aside role="complementary" aria-labelledby="order-summary-heading">
    <h2 id="order-summary-heading">Order Summary</h2>
    <!-- Summary content -->
  </aside>
</main>
```

### 11.2 Keyboard Navigation

**Requirements:**
- Tab through all form fields in logical order
- Enter to submit form sections
- Space to toggle checkboxes
- Arrow keys for radio buttons
- Escape to close modals

**Focus Management:**
- Focus on first invalid field after submission attempt
- Focus on error message when error occurs
- Logical tab order throughout
- Visible focus indicators (2px outline)

### 11.3 Screen Reader Support

**ARIA Labels:**
```html
<input type="email"
  id="email"
  aria-required="true"
  aria-invalid="false"
  aria-describedby="email-error email-help">

<span id="email-help">We'll send your order confirmation here</span>
<span id="email-error" role="alert" style="display:none;">
  Please enter a valid email address
</span>

<input type="text"
  id="card-number"
  aria-label="Credit card number"
  aria-required="true"
  autocomplete="cc-number">
```

**Live Regions:**
```html
<div aria-live="polite" aria-atomic="true" role="status">
  Shipping calculated: $9.99
</div>

<div role="alert" aria-live="assertive">
  Payment declined. Please try a different card.
</div>
```

**Form Validation Announcements:**
- Announce errors clearly
- Provide corrective guidance
- Announce success states

---

## 12. Performance Considerations

### 12.1 Auto-Save & Recovery

**Auto-Save Strategy:**
- Save form data to localStorage every 5 seconds
- Restore on page reload
- Clear on successful order

**Session Timeout:**
- Warn user at 25 minutes
- Extend session option
- Preserve cart on timeout

### 12.2 Payment Processing

**Processing Time:**
- Average: 2-5 seconds
- Show progress indicator
- Disable back button during processing
- Prevent double submission

**Retry Logic:**
- Allow 3 payment attempts
- Lock account after 5 failed attempts (fraud prevention)
- Clear and helpful error messages

---

## 13. Related Screens

- ← Shopping Cart (back button, edit cart)
- → Order Confirmation (successful order)
- → Login Page (sign in for faster checkout)
- → Account Dashboard (after successful order, if registered)
- → Product Detail (if stock issues, find alternatives)

---

## 14. Design Notes

### 14.1 Trust & Security
- Prominent security badges
- Clear return policy
- Customer support visibility
- Progress indication (build confidence)

### 14.2 Error Prevention
- Real-time validation
- Clear labels and instructions
- Helpful error messages
- Address suggestions
- Card type detection

### 14.3 Conversion Optimization
- Minimize form fields
- Pre-fill when possible
- Guest checkout option
- Clear pricing breakdown
- No surprise costs

---

## 15. Acceptance Criteria

**Functional:**
- ✓ Guest checkout works end-to-end
- ✓ Registered user checkout pre-fills data
- ✓ Address validation functions correctly
- ✓ Shipping methods update totals
- ✓ Payment processing works (test mode)
- ✓ Promo codes apply correctly
- ✓ Order creates successfully
- ✓ Errors display clearly
- ✓ Form auto-saves and recovers

**Performance:**
- ✓ Page load <2s
- ✓ Form validation <200ms
- ✓ Payment processing <5s

**Security:**
- ✓ PCI DSS compliant
- ✓ HTTPS enforced
- ✓ No sensitive data logged
- ✓ Payment tokenization implemented

**Accessibility:**
- ✓ WCAG 2.1 AA compliant
- ✓ Keyboard navigation works
- ✓ Screen reader tested
- ✓ Form validation announces correctly

**Business:**
- ✓ Checkout abandonment tracked
- ✓ Conversion funnel analytics
- ✓ Payment decline tracking

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial checkout specification |

---

**Document Status**: ✅ Complete and Ready for Implementation
