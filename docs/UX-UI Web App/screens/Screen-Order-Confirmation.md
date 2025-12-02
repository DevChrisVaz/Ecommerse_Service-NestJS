# Screen: Order Confirmation

## Screen Metadata

| Attribute | Value |
|-----------|-------|
| **Platform** | Web App (Responsive) |
| **Screen ID** | WEB-CONFIRM-001 |
| **Screen Name** | Order Confirmation / Thank You Page |
| **Related Use Cases** | UC-007 (Guest Checkout), UC-008 (Registered User Checkout), UC-011 (Track Order) |
| **Related Business Requirements** | BR-OL-001, BR-OL-006, BR-CA-006, BR-PY-005 |
| **User Types** | Guest, Registered Customer, B2B Customer |
| **Access Level** | Public (accessible via unique order confirmation URL) |
| **Priority** | Critical - Post-purchase experience, sets customer expectations |

---

## 1. Screen Purpose

The Order Confirmation screen serves as the success state after successful order placement, providing customers with:
- **Order confirmation** and acknowledgment
- **Order details** (order number, items, shipping address, payment)
- **Next steps** (what happens next, estimated delivery)
- **Order tracking** access and information
- **Customer support** options if needed
- **Cross-sell opportunities** (related products, newsletter signup)
- **Account creation** prompt (for guest users)

This screen is critical for:
- Building trust and confidence in the purchase
- Reducing post-purchase anxiety
- Providing clear communication about what's next
- Encouraging repeat purchases
- Setting proper expectations for delivery

---

## 2. User Stories

**As a customer who just placed an order, I want to:**
- See clear confirmation that my order was successful
- Have my order number immediately visible
- See all order details (items, shipping, payment)
- Know when my order will arrive
- Be able to track my order easily
- Have access to customer support if needed
- Print or save my order confirmation

**As a guest user, I want to:**
- Receive a confirmation email immediately
- Have a way to track my order without an account
- Be invited to create an account for future convenience
- Understand how to access my order status

**As a registered customer, I want to:**
- See my order automatically in my account history
- Access quick links to my account
- Easily reorder the same items in the future

**As a B2B customer, I want to:**
- Download invoice/receipt immediately
- See purchase order number if provided
- Have order details for expense reporting
- Know approval status (if applicable)

---

## 3. Screen Layout Structure

### Desktop Layout (≥992px)

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER                                                          │
│ [Logo] [My Account] [Help]                                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│             ┌─────────────────────────────────┐                │
│             │   ✓  Order Confirmed!           │                │
│             │                                 │                │
│             │   Thank you for your order      │                │
│             │                                 │                │
│             │   Order #: ORD-20251119-001     │                │
│             │   Confirmation sent to:         │                │
│             │   user@example.com              │                │
│             └─────────────────────────────────┘                │
│                                                                 │
├────────────────────────────────────┬────────────────────────────┤
│                                    │                            │
│ ORDER DETAILS                      │ WHAT'S NEXT?               │
│                                    │                            │
│ Order Number: ORD-20251119-001     │ 📦 Order Processing        │
│ Order Date: Nov 19, 2025           │ We're preparing your order │
│ Total: $301.17                     │ for shipment               │
│                                    │                            │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │ 🚚 Estimated Delivery     │
│ ITEMS ORDERED (3 items)            │ Nov 25 - Nov 27, 2025      │
│                                    │                            │
│ ┌────────────────────────────────┐ │ 📧 Email Confirmation     │
│ │[Image] Dell Gaming Laptop G15  │ │ Sent to: user@example.com │
│ │  80x   Brand: Dell              │ │                            │
│ │  80    Qty: 2                   │ │ ┌────────────────────────┐│
│ │        $159.98                  │ │ │ Track Your Order       ││
│ └────────────────────────────────┘ │ └────────────────────────┘│
│ ┌────────────────────────────────┐ │                            │
│ │[Image] Wireless Mouse           │ │ [Print Receipt]            │
│ │  80x   Brand: Logitech          │ │ [Download Invoice]         │
│ │  80    Qty: 1                   │ │                            │
│ │        $89.99                   │ │ Need Help?                 │
│ └────────────────────────────────┘ │ • Contact Support          │
│ ┌────────────────────────────────┐ │ • Chat with Us             │
│ │[Image] USB-C Hub                │ │ • Call: 1-800-XXX-XXXX    │
│ │  80x   Brand: Anker             │ │                            │
│ │  80    Qty: 1                   │ └────────────────────────────┘
│ │        $80.00                   │
│ └────────────────────────────────┘
│                                    │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│ SHIPPING ADDRESS                   │
│ John Doe                           │
│ 123 Main St                        │
│ Anytown, CA 12345                  │
│ United States                      │
│ Phone: +1 (234) 567-8900           │
│                                    │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│ SHIPPING METHOD                    │
│ Standard Shipping (5-7 days)       │
│ $9.99                              │
│                                    │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│ PAYMENT METHOD                     │
│ Visa ending in 4242                │
│ Charged: $301.17                   │
│                                    │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│ PRICING SUMMARY                    │
│ Subtotal             $329.97       │
│ Shipping              $9.99        │
│ Tax                  $27.20        │
│ Discount (SAVE20)   -$65.99        │
│ ─────────────────────────────      │
│ Total               $301.17        │
│                                    │
└────────────────────────────────────┴────────────────────────────┘
│                                                                 │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                                                 │
│ Guest User? Create an Account for:                             │
│ • Easy order tracking                                           │
│ • Faster future checkouts                                       │
│ • Exclusive member deals                                        │
│                                                                 │
│ [Create Account] [No Thanks]                                    │
│                                                                 │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│                                                                 │
│ You Might Also Like                                             │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐                          │
│ │[IMG] │ │[IMG] │ │[IMG] │ │[IMG] │                          │
│ │$29.99│ │$39.99│ │$19.99│ │$49.99│                          │
│ └──────┘ └──────┘ └──────┘ └──────┘                          │
│                                                                 │
│ [Continue Shopping]                                             │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Mobile Layout (<768px)

```
┌─────────────────────────┐
│ HEADER                  │
│ [Logo]         [Menu ≡] │
├─────────────────────────┤
│                         │
│   ✓ Order Confirmed!    │
│                         │
│   Thank you, John!      │
│                         │
│   Order #:              │
│   ORD-20251119-001      │
│                         │
│   Confirmation sent to: │
│   user@example.com      │
│                         │
├─────────────────────────┤
│                         │
│ WHAT'S NEXT?            │
│                         │
│ 📦 Order Processing     │
│ We're preparing your    │
│ order for shipment      │
│                         │
│ 🚚 Estimated Delivery   │
│ Nov 25 - Nov 27, 2025   │
│                         │
│ ┌─────────────────────┐ │
│ │ Track Your Order    │ │
│ └─────────────────────┘ │
│                         │
│ [Print Receipt]         │
│                         │
├─────────────────────────┤
│ ORDER DETAILS           │
│ ▼ (Expandable)          │
├─────────────────────────┤
│                         │
│ Items Ordered (3)       │
│                         │
│ ┌─────────────────────┐ │
│ │ [Img] Dell Gaming   │ │
│ │ Laptop G15          │ │
│ │ Qty: 2    $159.98   │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ [Img] Wireless      │ │
│ │ Mouse               │ │
│ │ Qty: 1     $89.99   │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ [Img] USB-C Hub     │ │
│ │ Qty: 1     $80.00   │ │
│ └─────────────────────┘ │
│                         │
│ Shipping Address        │
│ John Doe                │
│ 123 Main St             │
│ Anytown, CA 12345       │
│                         │
│ Shipping Method         │
│ Standard (5-7 days)     │
│ $9.99                   │
│                         │
│ Payment Method          │
│ Visa ****4242           │
│                         │
│ Order Summary           │
│ Subtotal      $329.97   │
│ Shipping        $9.99   │
│ Tax            $27.20   │
│ Discount      -$65.99   │
│ ─────────────────────   │
│ Total         $301.17   │
│                         │
├─────────────────────────┤
│ Create an Account?      │
│ Track orders, save      │
│ addresses, faster       │
│ checkout                │
│                         │
│ [Create Account]        │
│ [No Thanks]             │
│                         │
├─────────────────────────┤
│ You Might Also Like     │
│ [Product cards...]      │
│                         │
│ [Continue Shopping]     │
│                         │
│ Need Help?              │
│ Contact | Chat | Call   │
│                         │
└─────────────────────────┘
```

---

## 4. Components Hierarchy

### Success Banner (Top)
1. **Success Icon**
   - Large green checkmark
   - Animation: Scale in + check draw

2. **Confirmation Message**
   - Heading: "Order Confirmed!" or "Thank You for Your Order!"
   - Personalized: "Thank you, [First Name]!"
   - Subtext: "Your order has been received"

3. **Order Number** (Prominent)
   - Large, bold font
   - Format: ORD-YYYYMMDD-XXX
   - Copyable (click to copy)
   - Icon: Clipboard

4. **Email Confirmation Notice**
   - "Confirmation sent to: [email]"
   - Check email prompt
   - Spam folder notice

### What's Next Section (Right Sidebar - Desktop / Top - Mobile)
1. **Order Status Timeline**
   - Current: Order Processing (highlighted)
   - Next: Shipped
   - Final: Delivered

2. **Estimated Delivery**
   - Date range: Nov 25 - Nov 27, 2025
   - Delivery method: Standard Shipping
   - Icon: Truck

3. **Primary CTA**
   - "Track Your Order" button
   - Large, prominent
   - Links to order tracking page

4. **Secondary Actions**
   - Print Receipt link
   - Download Invoice (B2B)
   - Email Receipt (resend)

5. **Help Section**
   - Contact support
   - Live chat
   - Phone number

### Order Details Section (Left Column - Desktop / Full Width - Mobile)

#### Order Information
- **Order Number**: ORD-20251119-001
- **Order Date**: Nov 19, 2025
- **Order Total**: $301.17
- **Order Status**: Processing

#### Items Ordered
1. **Product Cards** (Compact)
   - Product image (80x80px)
   - Product name (clickable)
   - Brand name
   - Quantity
   - Line total price

#### Shipping Address
- Recipient name
- Full address
- Phone number
- "Edit" link (if order not shipped)

#### Shipping Method
- Method name (Standard, Express, etc.)
- Delivery timeframe
- Shipping cost
- Tracking info (once available)

#### Payment Method
- Payment type (Visa, PayPal, etc.)
- Last 4 digits (for cards)
- Amount charged
- "View Receipt" link

#### Pricing Summary
- Subtotal
- Shipping cost
- Tax amount
- Discount (if applied)
- **Total** (bold, large)

### Account Creation Prompt (Guest Users Only)
1. **Benefits List**
   - Easy order tracking
   - Faster future checkouts
   - Save addresses/payment methods
   - Exclusive member deals
   - Order history

2. **CTAs**
   - Primary: "Create Account" button
   - Secondary: "No Thanks" link

3. **Auto-fill Info**
   - Email pre-filled from order
   - Name pre-filled
   - Address saved as default

### Cross-Sell Section
1. **Section Title**
   - "You Might Also Like"
   - "Complete Your Setup"
   - "Customers Also Bought"

2. **Product Recommendations** (4 cards)
   - Related to purchased items
   - Horizontal scroll (mobile)
   - Standard product card format
   - Add to cart from here

3. **Continue Shopping CTA**
   - "Continue Shopping" button
   - Returns to homepage or last category

### Footer
- Simplified footer
- Key links: Help, Contact, Returns
- Social media links
- Copyright notice

---

## 5. Screen States

### 5.1 Default State (Successful Order)
**Characteristics:**
- Success banner prominent at top
- All order details displayed
- "Track Order" button active
- Email confirmation sent notice
- Recommendations loaded

**Display:**
- Full order summary
- Estimated delivery date
- Payment confirmation
- Next steps clearly outlined

### 5.2 Guest User State
**Additional Elements:**
- Account creation prompt (prominent)
- Benefits of creating account
- Pre-filled registration form
- "Track order without account" option

**Messaging:**
- "Create an account to track your order easily"
- "Get 10% off your next order when you sign up"

### 5.3 Registered User State
**Characteristics:**
- Welcome back message: "Thank you, John!"
- Order automatically in account history
- Quick links to account dashboard
- Loyalty points earned (if applicable)

**Additional Elements:**
- "View your orders" link
- Points earned banner (if loyalty program)
- Personalized recommendations

### 5.4 B2B User State
**Additional Elements:**
- Invoice download button (prominent)
- Purchase order number (if provided)
- Company billing info
- NET terms payment notice (if applicable)
- Approval status (if required)

**Messaging:**
- "Invoice will be sent to [company email]"
- "Payment due: [NET 30 date]"

### 5.5 Loading State (Initial Page Load)
**Behavior:**
- Success banner loads immediately
- Skeleton placeholders for order details
- Recommendations load last (deferred)

**Performance Target:**
- Success banner: Immediate
- Order details: <500ms
- Full page: <1s

### 5.6 Error State (Order Not Found)
**Triggers:**
- Invalid order ID in URL
- Expired confirmation link
- Technical error

**Display:**
```
┌─────────────────────────────┐
│ ⚠️ Order Not Found          │
│                             │
│ We couldn't find this order.│
│                             │
│ Possible reasons:           │
│ • Invalid order number      │
│ • Order was cancelled       │
│ • Technical issue           │
│                             │
│ [Go to Order Tracking]      │
│ [Contact Support]           │
└─────────────────────────────┘
```

### 5.7 Delayed Confirmation State
**If order processing takes longer:**
```
┌─────────────────────────────┐
│ ⏱️ Processing Your Order    │
│                             │
│ Your payment was successful │
│ We're finalizing your order │
│                             │
│ This may take a few moments │
│                             │
│ [Spinner animation]         │
│                             │
│ Order #: [Pending]          │
└─────────────────────────────┘
```

---

## 6. Interactive Elements

| Element | Interaction Type | Behavior | Feedback |
|---------|------------------|----------|----------|
| **Order Number** | Click | Copy order number to clipboard | Toast: "Order number copied!" |
| **Track Your Order** | Click | Navigate to order tracking page | Button darkens on hover |
| **Print Receipt** | Click | Open print dialog with formatted receipt | Print preview opens |
| **Download Invoice** | Click | Download PDF invoice | File downloads |
| **Email Receipt** | Click | Resend confirmation email | Toast: "Email sent to [email]" |
| **Product Image/Name** | Click | Navigate to product detail page | Underline on hover |
| **Edit Address** | Click | Open address edit modal (if order not shipped) | Modal appears |
| **View Receipt** | Click | Open detailed receipt modal/page | Modal/page opens |
| **Create Account** | Click | Navigate to registration (pre-filled) | Navigate to signup |
| **No Thanks** | Click | Dismiss account creation prompt | Prompt fades out |
| **Recommendation Card** | Click | Navigate to product detail | Card lifts on hover |
| **Continue Shopping** | Click | Navigate to homepage or last category | Navigate |
| **Contact Support** | Click | Open contact form or chat | Modal/chat opens |
| **Help Links** | Click | Navigate to respective help pages | Underline on hover |

---

## 7. Data Requirements

### 7.1 Data to Fetch (API Calls)

**Get Order Confirmation:**
```
GET /api/v1/orders/{orderId}/confirmation
or
GET /api/v1/order-confirmation/{confirmationToken}

Response:
{
  "order": {
    "id": "order-001",
    "orderNumber": "ORD-20251119-001",
    "status": "processing",
    "placedAt": "2025-11-19T12:30:00Z",
    "customer": {
      "firstName": "John",
      "lastName": "Doe",
      "email": "user@example.com",
      "phone": "+1234567890",
      "isGuest": false
    },
    "items": [
      {
        "id": "item-001",
        "product": {
          "id": "prod-001",
          "name": "Dell Gaming Laptop G15",
          "slug": "dell-gaming-laptop-g15",
          "brand": "Dell",
          "image": "https://cdn.example.com/products/dell-g15-thumb.webp"
        },
        "variant": {
          "attributes": [
            {"name": "Size", "value": "15\""},
            {"name": "RAM", "value": "16GB"}
          ]
        },
        "quantity": 2,
        "price": {
          "unit": 79.99,
          "total": 159.98
        }
      }
    ],
    "shippingAddress": {
      "firstName": "John",
      "lastName": "Doe",
      "addressLine1": "123 Main St",
      "addressLine2": "",
      "city": "Anytown",
      "state": "CA",
      "zip": "12345",
      "country": "US",
      "phone": "+1234567890"
    },
    "shippingMethod": {
      "id": "ship-standard",
      "name": "Standard Shipping",
      "description": "5-7 business days",
      "price": 9.99,
      "estimatedDelivery": {
        "min": "2025-11-25",
        "max": "2025-11-27"
      }
    },
    "payment": {
      "method": "credit_card",
      "last4": "4242",
      "brand": "visa",
      "amount": 301.17,
      "transactionId": "txn-abc123"
    },
    "pricing": {
      "subtotal": 329.97,
      "shipping": 9.99,
      "tax": 27.20,
      "discount": 65.99,
      "total": 301.17,
      "currency": "USD"
    },
    "promotions": [
      {
        "code": "SAVE20",
        "description": "20% off your order"
      }
    ],
    "tracking": {
      "available": false,
      "trackingNumber": null,
      "carrier": null,
      "url": null
    }
  },
  "emailConfirmation": {
    "sentTo": "user@example.com",
    "sentAt": "2025-11-19T12:30:05Z"
  },
  "recommendations": [
    {
      "id": "prod-105",
      "name": "Laptop Bag",
      "price": 29.99,
      "image": "...",
      "reason": "Customers also bought"
    }
  ]
}
```

**Get Recommendations:**
```
GET /api/v1/recommendations/post-purchase?orderId={orderId}

Response:
{
  "recommendations": [...]
}
```

### 7.2 Data to Send (User Actions)

**Resend Confirmation Email:**
```
POST /api/v1/orders/{orderId}/resend-confirmation

Response:
{
  "success": true,
  "sentTo": "user@example.com"
}
```

**Create Account from Order:**
```
POST /api/v1/auth/register-from-order
{
  "orderId": "order-001",
  "password": "SecurePassword123!",
  "marketingOptIn": true
}

Response:
{
  "success": true,
  "userId": "user-456",
  "token": "auth-token-xyz"
}
```

**Track Order (Navigate):**
- Navigate to: `/orders/{orderId}/track` or `/track-order?number={orderNumber}&email={email}`

### 7.3 Analytics Events

**Track Page View:**
```javascript
{
  event: "order_confirmation_viewed",
  order_id: "order-001",
  order_number: "ORD-20251119-001",
  total: 301.17,
  currency: "USD",
  items: [...]
}
```

**Track Conversion:**
```javascript
{
  event: "purchase",
  transaction_id: "order-001",
  value: 301.17,
  currency: "USD",
  tax: 27.20,
  shipping: 9.99,
  items: [...]
}
```

---

## 8. Navigation

### 8.1 Entry Points
- **Checkout** → Successful payment redirect
- **Direct URL** → `/order-confirmation/{orderId}` or `/orders/{orderId}/confirmation`
- **Confirmation Email** → Click "View Order" link

### 8.2 Exit Points
- **Logo** → Homepage
- **Track Your Order** → Order Tracking Page
- **Product Links** → Product Detail Page
- **Continue Shopping** → Homepage or last category
- **Create Account** → Registration Page
- **My Account** → Account Dashboard (if registered)
- **Help/Support** → Help pages, chat, contact

### 8.3 Navigation Patterns

**Primary Flow:**
```
Checkout → Place Order → Order Confirmation → Track Order
```

**Alternative Flows:**
```
Order Confirmation → Create Account → Account Dashboard
Order Confirmation → Continue Shopping → Homepage/Category
Order Confirmation → Product Recommendation → Product Detail
Order Confirmation → Contact Support → Help Page/Chat
```

---

## 9. Responsive Behavior

### 9.1 Mobile (<768px)

**Layout Changes:**
- Single column layout
- Success banner full-width at top
- "What's Next" section immediately below banner
- "Track Order" button sticky at bottom (optional)
- Order details collapsible/expandable
- Simplified product cards (smaller images)
- Account creation prompt below order details
- Recommendations horizontal scroll

**Optimizations:**
- Larger tap targets (48px)
- Sticky "Track Order" CTA
- Collapsed order details by default (with expand)
- Smaller images (80x80px)

### 9.2 Tablet (768px - 991px)

**Layout Changes:**
- 2-column layout (70% | 30%)
- Order details on left
- "What's Next" sidebar on right
- Medium-sized product images (100x100px)
- Full order details visible

### 9.3 Desktop (≥992px)

**Layout Changes:**
- 2-column layout (65% | 35%)
- Full order details on left
- Sticky "What's Next" sidebar on right
- Large success banner spanning full width
- Recommendations in 4-column grid
- All details visible without scrolling (above fold for key info)

---

## 10. Platform-Specific Considerations

### 10.1 SEO Optimization

**Meta Tags:**
```html
<title>Order Confirmation - Order #ORD-20251119-001 | ShopApp</title>
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="https://example.com/order-confirmation/order-001">
```

**Note:** Order confirmation pages are `noindex, nofollow` - user-specific, sensitive information.

### 10.2 Security Considerations

**URL Access Control:**
- Unique confirmation token in URL (not just order ID)
- Token expires after 30 days
- Rate limiting to prevent scraping
- HTTPS required

**Data Privacy:**
- Mask sensitive info (payment last 4 digits)
- No full credit card numbers
- Secure transmission of all data

### 10.3 Email Confirmation

**Confirmation Email Contents:**
- Same information as confirmation page
- Order summary
- Tracking link (when available)
- Customer support contact
- Branded HTML template

**Timing:**
- Send immediately after order placement (<30 seconds)
- Resend option available on confirmation page

### 10.4 Print Functionality

**Print Receipt:**
- Formatted print stylesheet
- Remove navigation and recommendations
- Focus on order details
- Include order barcode/QR code
- Company logo and contact info

---

## 11. Accessibility Requirements (WCAG 2.1 AA)

### 11.1 Semantic HTML

```html
<main role="main" id="main-content">
  <section aria-labelledby="confirmation-heading">
    <h1 id="confirmation-heading">Order Confirmed</h1>
    <p>Thank you for your order, John!</p>
    <p>Order Number: <strong>ORD-20251119-001</strong></p>
  </section>

  <section aria-labelledby="order-details-heading">
    <h2 id="order-details-heading">Order Details</h2>
    <!-- Order details -->
  </section>

  <section aria-labelledby="next-steps-heading">
    <h2 id="next-steps-heading">What's Next?</h2>
    <!-- Next steps -->
  </section>
</main>
```

### 11.2 Keyboard Navigation

**Requirements:**
- Tab through all interactive elements
- Enter/Space to activate buttons/links
- Focus indicators visible on all elements
- Skip link to main content

### 11.3 Screen Reader Support

**ARIA Labels:**
```html
<button aria-label="Copy order number ORD-20251119-001 to clipboard">
  <span aria-hidden="true">📋</span>
  Copy
</button>

<a href="/orders/order-001/track" aria-label="Track order ORD-20251119-001">
  Track Your Order
</a>
```

**Announcements:**
```html
<div role="status" aria-live="polite" aria-atomic="true">
  Order confirmation page loaded. Order number ORD-20251119-001.
</div>

<div role="alert" aria-live="assertive">
  Order number copied to clipboard
</div>
```

---

## 12. Performance Considerations

### 12.1 Loading Strategy

**Critical Path:**
1. Success banner (immediate)
2. Order summary
3. "Track Order" CTA
4. Full order details
5. Recommendations (deferred)

**Optimization:**
- Server-side render critical content
- Lazy load recommendations
- Defer analytics scripts
- Optimize images (WebP)

**Performance Targets:**
- Initial load: <1s
- Time to Interactive: <2s
- Largest Contentful Paint: <1.5s

### 12.2 Caching Strategy

**Page Caching:**
- Cache order confirmation for 30 days (user-specific)
- CDN caching for static assets
- Browser caching for images

**Data Refresh:**
- Order status: Poll every 30 seconds (if tracking available)
- No automatic refresh (static snapshot)

---

## 13. Related Screens

- ← Checkout (previous step)
- → Order Tracking (track order button)
- → Account Dashboard (if registered, view orders)
- → Registration (create account prompt)
- → Product Detail (product recommendations, order items)
- → Homepage (continue shopping)
- → Help/Support (contact links)

---

## 14. Design Notes

### 14.1 Trust & Reassurance
- Prominent success message
- Clear order number
- Email confirmation notice
- Estimated delivery date
- Easy access to support

### 14.2 Post-Purchase Engagement
- Account creation incentive (guest users)
- Product recommendations (cross-sell)
- Newsletter signup option
- Social sharing (optional)

### 14.3 Reduce Anxiety
- Clear next steps
- Tracking availability
- Support options prominent
- Return policy reminder

---

## 15. Acceptance Criteria

**Functional:**
- ✓ Page loads immediately after successful checkout
- ✓ All order details display correctly
- ✓ Order number is prominent and copyable
- ✓ Email confirmation sent successfully
- ✓ Track order link works correctly
- ✓ Print functionality works
- ✓ Account creation works for guest users
- ✓ Recommendations load and display

**Performance:**
- ✓ Page load <1s
- ✓ Time to Interactive <2s

**Accessibility:**
- ✓ WCAG 2.1 AA compliant
- ✓ Keyboard navigation functional
- ✓ Screen reader tested

**Business:**
- ✓ Conversion tracking fires
- ✓ Email confirmation sent
- ✓ Order recorded in database

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial order confirmation specification |

---

**Document Status**: ✅ Complete and Ready for Implementation
