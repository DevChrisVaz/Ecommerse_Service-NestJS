# Screen: Order Tracking

## Screen Metadata

| Attribute | Value |
|-----------|-------|
| **Platform** | Web App (Responsive) |
| **Screen ID** | WEB-ORDER-002 |
| **Screen Name** | Order Tracking / Order Detail |
| **Related Use Cases** | UC-011 (Track Order), UC-015 (Request Return) |
| **Related Business Requirements** | BR-OL-001, BR-OL-002, BR-OL-005, BR-OL-006 |
| **User Types** | Guest (with order #), Registered Customer, B2B Customer |
| **Access Level** | Public (with order number + email) or Authenticated |
| **Priority** | Critical - Post-purchase customer satisfaction |

---

## 1. Screen Purpose

The Order Tracking screen provides customers with real-time visibility into their order status and delivery progress:
- **Order status** timeline and current state
- **Delivery tracking** with carrier information
- **Estimated delivery** date and time window
- **Shipment location** tracking (if available)
- **Order details** (items, quantities, pricing)
- **Shipping/billing** addresses
- **Actions** (cancel, return, contact support)
- **Updates** via email/SMS notifications

---

## 2. User Stories

**As a customer, I want to:**
- See exactly where my order is in the fulfillment process
- Know when my order will arrive
- Track my package in real-time
- See detailed shipment information
- Contact support if there's an issue
- Cancel my order if it hasn't shipped
- Request a return once delivered
- Download my invoice/receipt

**As a guest customer, I want to:**
- Track my order without creating an account
- Use my order number and email to access tracking
- Receive tracking updates via email

**As a B2B customer, I want to:**
- Track multiple line items separately
- See which items are backordered
- Download packing slips and invoices
- View purchase order numbers

---

## 3. Screen Layout Structure

### Desktop Layout (≥992px)

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER                                                          │
│ [Logo] Categories  [Search]  🛒 ♡ Account                     │
├─────────────────────────────────────────────────────────────────┤
│ Home > My Account > Orders > Order #ORD-20251119-001           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Order #ORD-20251119-001              [Print] [Download Invoice]│
│ Placed on Nov 19, 2025 at 10:30 AM                             │
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │          TRACKING STATUS                                    ││
│ │                                                             ││
│ │ ●━━━━━━━━●━━━━━━━━●━━━━━━━━○━━━━━━━━○                    ││
│ │ Order      Shipped    In       Arrives   Delivered         ││
│ │ Confirmed           Transit                                 ││
│ │ Nov 19              Nov 20     Nov 25                       ││
│ │                                                             ││
│ │ Current Status: In Transit                                  ││
│ │ Estimated Delivery: Nov 25-27, 2025                         ││
│ │                                                             ││
│ │ Tracking Number: 1Z999AA10123456784                         ││
│ │ Carrier: UPS Ground                                         ││
│ │ [Track on UPS.com →]                                        ││
│ │                                                             ││
│ │ Last Update: Nov 20, 2025 at 8:45 AM                        ││
│ │ Package arrived at facility in Chicago, IL                  ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│ ┌──────────────────────────────────┬──────────────────────────┐│
│ │ ORDER DETAILS                    │ SHIPPING ADDRESS         ││
│ │                                  │ John Doe                 ││
│ │ ┌──────────────────────────────┐ │ 123 Main St             ││
│ │ │[Image] Dell Gaming Laptop G15│ │ Anytown, CA 12345       ││
│ │ │  80x   Brand: Dell            │ │ United States           ││
│ │ │  80    Qty: 2                 │ │ Phone: +1 234 567 8900  ││
│ │ │        $159.98                │ │ [Edit - if not shipped] ││
│ │ └──────────────────────────────┘ │                          ││
│ │ ┌──────────────────────────────┐ │ SHIPPING METHOD          ││
│ │ │[Image] Wireless Mouse         │ │ Standard Shipping       ││
│ │ │  80x   Brand: Logitech        │ │ 5-7 business days       ││
│ │ │  80    Qty: 1                 │ │ $9.99                   ││
│ │ │        $89.99                 │ │                          ││
│ │ └──────────────────────────────┘ │ PAYMENT METHOD           ││
│ │ ┌──────────────────────────────┐ │ Visa ending in 4242     ││
│ │ │[Image] USB-C Hub              │ │ $301.17 charged         ││
│ │ │  80x   Brand: Anker           │ │                          ││
│ │ │  80    Qty: 1                 │ │ BILLING ADDRESS          ││
│ │ │        $80.00                 │ │ Same as shipping        ││
│ │ └──────────────────────────────┘ │                          ││
│ │                                  │ PRICING SUMMARY          ││
│ │ [Request Return]                 │ Subtotal        $329.97 ││
│ │ (Available after delivery)       │ Shipping          $9.99 ││
│ │                                  │ Tax              $27.20 ││
│ │ [Cancel Order]                   │ Discount        -$65.99 ││
│ │ (Available if not shipped)       │ Total           $301.17 ││
│ │                                  │                          ││
│ │ [Contact Support]                │ [Download Receipt]       ││
│ └──────────────────────────────────┴──────────────────────────┘│
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ DELIVERY UPDATES                                            ││
│ │                                                             ││
│ │ Nov 20, 2025 at 8:45 AM                                     ││
│ │ • Package arrived at facility in Chicago, IL                ││
│ │                                                             ││
│ │ Nov 20, 2025 at 2:30 AM                                     ││
│ │ • In transit to next facility                               ││
│ │                                                             ││
│ │ Nov 19, 2025 at 6:15 PM                                     ││
│ │ • Package picked up by carrier                              ││
│ │                                                             ││
│ │ Nov 19, 2025 at 10:35 AM                                    ││
│ │ • Order shipped from warehouse                              ││
│ │                                                             ││
│ │ Nov 19, 2025 at 10:30 AM                                    ││
│ │ • Order confirmed and processing                            ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Mobile Layout (<768px)

```
┌─────────────────────────┐
│ HEADER                  │
│ ← Order Tracking        │
├─────────────────────────┤
│ Order #ORD-001          │
│ Nov 19, 2025            │
│ [Print] [Invoice]       │
│                         │
│ TRACKING STATUS         │
│ ●━━●━━●━━○━━○          │
│ Confirmed               │
│ Shipped                 │
│ In Transit              │
│                         │
│ Current: In Transit     │
│ Arriving: Nov 25-27     │
│                         │
│ Tracking: 1Z999AA...    │
│ Carrier: UPS Ground     │
│ [Track on UPS →]        │
│                         │
│ Last Update:            │
│ Nov 20, 8:45 AM         │
│ Package in Chicago, IL  │
│                         │
├─────────────────────────┤
│ ORDER DETAILS           │
│ ┌─────────────────────┐ │
│ │[Img] Dell Gaming    │ │
│ │Laptop G15           │ │
│ │Qty: 2   $159.98     │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │[Img] Wireless Mouse │ │
│ │Qty: 1    $89.99     │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │[Img] USB-C Hub      │ │
│ │Qty: 1    $80.00     │ │
│ └─────────────────────┘ │
│                         │
│ [Request Return]        │
│ [Cancel Order]          │
│ [Contact Support]       │
│                         │
├─────────────────────────┤
│ SHIPPING ADDRESS        │
│ John Doe                │
│ 123 Main St             │
│ Anytown, CA 12345       │
│                         │
│ PAYMENT                 │
│ Visa ****4242           │
│ $301.17                 │
│                         │
│ PRICING SUMMARY         │
│ Subtotal      $329.97   │
│ Shipping        $9.99   │
│ Tax            $27.20   │
│ Discount      -$65.99   │
│ Total         $301.17   │
│                         │
├─────────────────────────┤
│ DELIVERY UPDATES        │
│ ▼ Show all updates      │
│                         │
│ Nov 20, 8:45 AM         │
│ In Chicago, IL          │
│                         │
│ Nov 20, 2:30 AM         │
│ In transit              │
│                         │
│ Nov 19, 6:15 PM         │
│ Picked up               │
│                         │
└─────────────────────────┘
```

---

## 4. Components Hierarchy

### Tracking Status Section
1. **Progress Timeline**
   - Visual: Horizontal progress bar with nodes
   - Nodes: Order Confirmed → Shipped → In Transit → Out for Delivery → Delivered
   - Active nodes: Filled circles
   - Completed nodes: Filled with checkmark
   - Future nodes: Empty circles
   - Dates below each node

2. **Current Status Card**
   - Status label: "In Transit"
   - Status icon: Truck icon
   - Estimated delivery: "Nov 25-27, 2025"
   - Delivery confidence: "On time"

3. **Tracking Information**
   - Tracking number: Copyable
   - Carrier name and logo
   - External tracking link

4. **Last Update**
   - Timestamp
   - Location
   - Event description

### Order Details Section
**Item Cards (repeated):**
- Product image (80x80px)
- Product name
- Brand
- Variant details
- Quantity
- Price

**Actions:**
- Request Return (if delivered, within return window)
- Cancel Order (if not shipped)
- Contact Support
- Reorder

### Shipping & Payment Section
- **Shipping Address** (editable if not shipped)
- **Billing Address**
- **Shipping Method** and cost
- **Payment Method** (masked)
- **Pricing Summary**

### Delivery Updates Timeline
- Chronological list (newest first)
- Timestamp for each event
- Location (if available)
- Event description
- Expandable/collapsible

---

## 5. Screen States

### 5.1 Order Confirmed (Not Yet Shipped)
```
Status: Order Confirmed
We're preparing your order for shipment
Estimated ship date: Nov 20, 2025
[Cancel Order] available
```

### 5.2 Order Shipped
```
Status: Shipped
Your order has been shipped
Tracking available
Estimated delivery: Nov 25-27
[Cancel Order] NOT available
```

### 5.3 In Transit
```
Status: In Transit
Your order is on its way
Current location: Chicago, IL
Estimated delivery: Nov 25-27
```

### 5.4 Out for Delivery
```
Status: Out for Delivery
Your package is out for delivery today
Expected by end of day
Real-time tracking available
```

### 5.5 Delivered
```
Status: Delivered
Delivered on Nov 25, 2025 at 3:15 PM
Signed by: J. Doe
Location: Front door
[Request Return] available (within 30 days)
[Review Items] prompt
```

### 5.6 Delayed/Exception
```
⚠️ Delivery Delayed
Your package has been delayed due to weather
New estimated delivery: Nov 27-29
We apologize for the inconvenience
[Contact Support]
```

### 5.7 Cancelled
```
✕ Order Cancelled
Your order was cancelled on Nov 19, 2025
Refund processed: $301.17
Refund will appear in 5-7 business days
```

### 5.8 Partially Shipped (Multiple Packages)
```
Package 1 of 2: Delivered (Nov 25)
Package 2 of 2: In Transit (Arriving Nov 27)
[Track Package 1] [Track Package 2]
```

---

## 6. Interactive Elements

| Element | Interaction | Behavior |
|---------|-------------|----------|
| **Copy Tracking #** | Click | Copy to clipboard, show toast |
| **Track on Carrier** | Click | Open carrier tracking page (new tab) |
| **Request Return** | Click | Navigate to return request flow |
| **Cancel Order** | Click | Show confirmation modal, process cancellation |
| **Contact Support** | Click | Open support chat or contact form |
| **Reorder** | Click | Add all items to cart |
| **Review Items** | Click | Navigate to review submission |
| **Print** | Click | Open print dialog |
| **Download Invoice** | Click | Download PDF invoice |
| **Edit Address** | Click | Open address edit modal (if not shipped) |
| **Product Image/Name** | Click | Navigate to product detail |
| **Show All Updates** | Click | Expand full delivery timeline |

---

## 7. Data Requirements

### 7.1 Data to Fetch

**Order Tracking Information:**
```
GET /api/v1/orders/{orderId}/tracking
or
GET /api/v1/track-order?orderNumber={orderNumber}&email={email}

Response:
{
  "order": {
    "id": "order-001",
    "orderNumber": "ORD-20251119-001",
    "status": "in_transit",
    "placedAt": "2025-11-19T10:30:00Z",
    "shippedAt": "2025-11-19T18:15:00Z",
    "estimatedDelivery": {
      "min": "2025-11-25",
      "max": "2025-11-27"
    },
    "items": [...],
    "shipping": {
      "method": "Standard",
      "cost": 9.99,
      "address": {...}
    },
    "payment": {...},
    "pricing": {...}
  },
  "tracking": {
    "trackingNumber": "1Z999AA10123456784",
    "carrier": "UPS",
    "carrierLogo": "https://...",
    "trackingUrl": "https://ups.com/track?...",
    "currentLocation": {
      "city": "Chicago",
      "state": "IL",
      "country": "US"
    },
    "lastUpdate": {
      "timestamp": "2025-11-20T08:45:00Z",
      "event": "Package arrived at facility",
      "location": "Chicago, IL"
    },
    "timeline": [
      {
        "timestamp": "2025-11-20T08:45:00Z",
        "event": "Package arrived at facility",
        "location": "Chicago, IL"
      },
      {
        "timestamp": "2025-11-20T02:30:00Z",
        "event": "In transit to next facility",
        "location": "Indianapolis, IN"
      }
    ]
  },
  "actions": {
    "canCancel": false,
    "canReturn": false,
    "returnWindowDays": 30
  }
}
```

---

## 8. Navigation

**Entry Points:**
- Order Confirmation → "Track Your Order"
- Account Dashboard → "Track" button
- Order History → Order list item
- Email Links → Tracking updates
- Direct URL → `/orders/{orderId}/track`

**Exit Points:**
- Request Return → Return Request flow
- Cancel Order → Cancellation confirmation
- Contact Support → Support page/chat
- Reorder → Shopping Cart
- Product Links → Product Detail

---

## 9. Responsive Behavior

### Mobile (<768px)
- Vertical timeline (simplified)
- Stacked sections
- Collapsible updates timeline
- Sticky action buttons

### Desktop (≥992px)
- Horizontal timeline
- 2-column layout
- Full timeline visible
- Sidebar for shipping/payment

---

## 10. Related Screens

- ← Order Confirmation
- ← Account Dashboard
- ← Order History
- → Return Request
- → Product Detail
- → Support/Contact

---

## 11. Acceptance Criteria

**Functional:**
- ✓ Order status displays correctly
- ✓ Tracking information accurate
- ✓ Timeline updates in real-time
- ✓ Actions available based on status
- ✓ Carrier tracking link works
- ✓ Email/SMS notifications sent

**Performance:**
- ✓ Page load <1.5s
- ✓ Real-time updates every 30 sec

**Accessibility:**
- ✓ WCAG 2.1 AA compliant
- ✓ Screen reader compatible

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial order tracking specification |

---

**Document Status**: ✅ Complete and Ready for Implementation
