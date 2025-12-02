# Admin Panel Screen Design: Orders Detail

## Screen Information
- **Screen Name**: Orders Detail
- **Screen ID**: ADMIN-ORD-002
- **Route**: `/admin/orders/:orderId`
- **Parent Screen**: Orders List (ADMIN-ORD-001)
- **Related Use Cases**: UC-008 (Add to Cart), UC-011 (Track Order), UC-014 (Process Payment)
- **Related Business Requirements**: BR-OL-001 to BR-OL-006, BR-PY-001 to BR-PY-006
- **Access Level**: Admin, Order Fulfillment Manager, Customer Service
- **Date Created**: November 19, 2025
- **Version**: 1.0

---

## Purpose and Context

### Primary Purpose
Provide a comprehensive view of a single order with all relevant details, timeline, customer information, and management capabilities. This screen serves as the command center for order processing, fulfillment, customer service, and issue resolution.

### User Goals
- **View Complete Order Details**: Access all order information in one place
- **Track Order Status**: Monitor fulfillment and shipping progress
- **Process Refunds and Returns**: Handle customer service requests
- **Edit Orders**: Modify orders before fulfillment (when allowed)
- **Communicate with Customers**: Send order updates and notifications
- **Print Documents**: Generate invoices, packing slips, shipping labels
- **Handle Special Cases**: Process split shipments, partial refunds, exchanges
- **Resolve Issues**: Address payment failures, fraud alerts, delivery problems

### Business Value
- Faster order processing and fulfillment
- Improved customer service with complete context
- Reduced errors through centralized order management
- Better fraud detection and prevention
- Streamlined returns and refunds process
- Enhanced operational efficiency

---

## Layout Structure

### Overall Layout
```
┌─────────────────────────────────────────────────────────────────────┐
│ Topbar (Navigation + User Menu)                                     │
├──────────┬──────────────────────────────────────────────────────────┤
│          │ Order Header                                             │
│          ├──────────────────────────────────────────────────────────┤
│          │ Order #12345 | Status Badge | Payment Badge | Date       │
│  Sidebar │ Quick Actions Row                                        │
│          ├──────────────────────────────────────────────────────────┤
│  (260px) │ ┌────────────────────────┐ ┌────────────────────────────┐│
│          │ │ Main Content (Left)    │ │ Right Sidebar (350px)      ││
│  Fixed   │ │ 65%                    │ │ 35%                        ││
│  Left    │ │                        │ │                            ││
│          │ │ Order Timeline         │ │ Customer Summary           ││
│          │ │                        │ │                            ││
│          │ │ Items Ordered          │ │ Payment Summary            ││
│          │ │                        │ │                            ││
│          │ │ Shipping Details       │ │ Shipping Summary           ││
│          │ │                        │ │                            ││
│          │ │ Payment Details        │ │ Quick Actions              ││
│          │ │                        │ │                            ││
│          │ │ Notes & Timeline       │ │ Order Tags                 ││
│          │ │                        │ │                            ││
│          │ │                        │ │ Fraud Indicators           ││
│          │ │                        │ │                            ││
│          │ └────────────────────────┘ └────────────────────────────┘│
└──────────┴──────────────────────────────────────────────────────────┘
```

### Responsive Behavior
- **Minimum Width**: 1366px (optimized for desktop)
- **Right sidebar**: Collapses below main content on smaller screens
- **Tables**: Horizontal scroll if needed
- **Print View**: Special layout for printing invoices/packing slips

---

## Order Header

### Header Layout
```
┌─────────────────────────────────────────────────────────────────────┐
│ ← Back to Orders                                       [Print ▾] [•••]│
├─────────────────────────────────────────────────────────────────────┤
│ Order #12345                                                        │
│ Status: [Processing]  Payment: [Paid]  Placed: Nov 15, 2025 3:20 PM│
│                                                                     │
│ [Fulfill Order] [Capture Payment] [Send Email] [Edit Order] [More ▾]│
└─────────────────────────────────────────────────────────────────────┘
```

### Header Components

#### 1. Navigation & Actions
- **Back Link**: `← Back to Orders` - Returns to orders list with filters preserved
- **Print Menu**: Dropdown with options:
  - Print Invoice
  - Print Packing Slip
  - Print Shipping Label
  - Print Receipt
  - Print All
- **More Menu**: Dropdown with additional actions:
  - Duplicate Order
  - Archive Order
  - Cancel Order
  - Resend Order Confirmation
  - Mark as Fraudulent
  - Export Order Data

#### 2. Order Identification
- **Order Number**: Large, prominent (24px, weight 600)
  - Format: #12345
  - Copyable (click to copy to clipboard)

#### 3. Status Badges
```
Status: [Processing]  Payment: [Paid]  Placed: Nov 15, 2025 3:20 PM
```

**Order Status Badges**:
- **Pending** (Orange): New order, not yet processed
- **Processing** (Blue): Payment confirmed, preparing for shipment
- **Shipped** (Light Blue): Order shipped, in transit
- **Delivered** (Green): Order delivered to customer
- **Partially Shipped** (Light Blue): Some items shipped
- **On Hold** (Yellow): Order paused (payment issue, fraud check, etc.)
- **Cancelled** (Red): Order cancelled
- **Refunded** (Gray): Order refunded

**Payment Status Badges**:
- **Paid** (Green): Payment captured successfully
- **Authorized** (Light Green): Payment authorized, not yet captured
- **Pending** (Orange): Awaiting payment
- **Failed** (Red): Payment failed
- **Partially Refunded** (Yellow): Some amount refunded
- **Refunded** (Gray): Fully refunded

**Date Display**:
- Order placement date and time
- Format: "Nov 15, 2025 3:20 PM"
- Hover: Shows relative time ("4 days ago")

#### 4. Primary Action Buttons

**Dynamic Buttons Based on Status**:

**If Status = Pending, Payment = Authorized**:
- `[Capture Payment]` (Primary, Blue)
- `[Cancel Authorization]` (Secondary)

**If Status = Processing, Payment = Paid**:
- `[Fulfill Order]` (Primary, Blue)
- `[Request Fulfillment]` (if using external warehouse)

**If Status = Shipped**:
- `[Mark as Delivered]` (Secondary)
- `[Track Shipment]` (Secondary)

**If Status = Delivered**:
- `[Initiate Return]` (Secondary)
- `[Request Feedback]` (Secondary)

**Always Available**:
- `[Send Email]` (Secondary)
- `[Edit Order]` (Secondary, disabled if shipped)

---

## Main Content Area

### Section 1: Order Timeline

```
┌───────────────────────────────────────────────────────────────────┐
│ Order Timeline                                                    │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│ ●─────────────────────────────────────────────────────────────── │
│ │                                                                 │
│ Nov 15, 2025 - 3:20 PM                                           │
│ ✓ Order Placed                                                   │
│ Customer: John Smith                                             │
│ Payment Method: Visa ending in 4242                              │
│                                                                   │
│ ●─────────────────────────────────────────────────────────────── │
│ │                                                                 │
│ Nov 15, 2025 - 3:21 PM                                           │
│ ✓ Payment Authorized                                             │
│ Amount: $249.99                                                  │
│ Authorization Code: AUTH-123456                                  │
│                                                                   │
│ ●─────────────────────────────────────────────────────────────── │
│ │                                                                 │
│ Nov 15, 2025 - 3:22 PM                                           │
│ ✓ Payment Captured                                               │
│ Amount: $249.99                                                  │
│ Transaction ID: TXN-789012                                       │
│                                                                   │
│ ●─────────────────────────────────────────────────────────────── │
│ │                                                                 │
│ Nov 16, 2025 - 10:30 AM                                          │
│ ✓ Order Fulfilled                                                │
│ Fulfilled by: Sarah M. (Warehouse A)                             │
│ Packing Slip: #PS-12345                                          │
│                                                                   │
│ ●─────────────────────────────────────────────────────────────── │
│ │                                                                 │
│ Nov 16, 2025 - 2:45 PM                                           │
│ ✓ Shipped via USPS Priority Mail                                │
│ Tracking: 9400123456789012345678                                 │
│ Carrier: USPS | Service: Priority Mail                           │
│ [Track Shipment]                                                 │
│                                                                   │
│ ●─────────────────────────────────────────────────────────────── │
│ │                                                                 │
│ Nov 18, 2025 - 4:45 PM                                           │
│ ✓ Out for Delivery                                               │
│ Expected delivery: Today by 8:00 PM                              │
│                                                                   │
│ ○─────────────────────────────────────────────────────────────── │
│ │                                                                 │
│ Expected: Nov 18, 2025 - 8:00 PM                                 │
│ ○ Delivered (Pending)                                            │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
```

**Timeline Features**:
- **Vertical Timeline**: Dots connected by lines
- **Completed Events**: Filled green dots (●) with checkmark
- **Pending Events**: Hollow gray dots (○)
- **Current Event**: Pulsing blue dot
- **Timestamp**: Date and time for each event
- **Event Details**: Additional context for each milestone
- **Actions**: Links for tracking, reprinting, etc.

**Timeline Events**:
1. **Order Placed**: Customer submitted order
2. **Payment Authorized**: Payment gateway authorized charge
3. **Payment Captured**: Funds captured from customer
4. **Fraud Check**: (if applicable) Passed or flagged
5. **Order Fulfilled**: Items picked and packed
6. **Shipped**: Carrier accepted package with tracking
7. **In Transit**: Tracking updates from carrier
8. **Out for Delivery**: Final delivery leg
9. **Delivered**: Customer received package
10. **Additional Events**:
    - Order edited
    - Order cancelled
    - Refund issued
    - Return initiated
    - Exchange processed

---

### Section 2: Items Ordered

```
┌───────────────────────────────────────────────────────────────────┐
│ Items Ordered (3 items)                                           │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ [Image]  Ethiopia Yirgacheffe - Whole Bean                  │  │
│ │  100x100  SKU: COF-ETH-001                                  │  │
│ │                                                             │  │
│ │          Options: Size: 1 lb, Grind: Whole Bean            │  │
│ │          Quantity: 2 × $30.00                               │  │
│ │          Subtotal: $60.00                                   │  │
│ │                                                             │  │
│ │          Status: [Shipped] Tracking: 9400123456789012345678 │  │
│ │          [View Product] [Initiate Return]                   │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ [Image]  French Press - Stainless Steel                     │  │
│ │  100x100  SKU: EQP-FRP-002                                  │  │
│ │                                                             │  │
│ │          Options: Size: 34 oz, Color: Silver                │  │
│ │          Quantity: 1 × $45.00                               │  │
│ │          Discount: -$9.00 (20% off)                         │  │
│ │          Subtotal: $36.00                                   │  │
│ │                                                             │  │
│ │          Status: [Shipped] Tracking: 9400123456789012345678 │  │
│ │          [View Product] [Initiate Return]                   │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ [Image]  Coffee Filters - 100 pack                          │  │
│ │  100x100  SKU: ACC-FIL-050                                  │  │
│ │                                                             │  │
│ │          Quantity: 1 × $8.99                                │  │
│ │          Subtotal: $8.99                                    │  │
│ │                                                             │  │
│ │          Note: Free gift with purchase                      │  │
│ │          Status: [Shipped] Tracking: 9400123456789012345678 │  │
│ │          [View Product]                                     │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ Subtotal (3 items):                              $104.99    │  │
│ │ Discount (WELCOME20):                            -$9.00     │  │
│ │ Shipping (USPS Priority Mail):                   $7.50      │  │
│ │ Tax (NY 8.875%):                                 $9.16      │  │
│ │ ─────────────────────────────────────────────────────────── │  │
│ │ Order Total:                                     $112.65    │  │
│ │                                                             │  │
│ │ Paid with Visa ending in 4242:                   $112.65    │  │
│ └─────────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────────┘
```

**Item Card Components**:

#### Product Information
- **Image**: Product thumbnail (100x100px)
  - Click to enlarge
  - Fallback if no image
- **Product Name**: Link to product detail page
- **SKU**: Product identifier
- **Options/Variants**: Selected options (size, color, etc.)
- **Quantity**: Units ordered
- **Unit Price**: Price per unit
- **Discount**: Line item discount (if applicable)
- **Subtotal**: Quantity × Price - Discount

#### Fulfillment Status
Each item can have its own status (for split shipments):
- **Unfulfilled** (Gray): Not yet shipped
- **Fulfilled** (Blue): Picked and packed
- **Shipped** (Green): Shipped with tracking
- **Delivered** (Dark Green): Confirmed delivery
- **Returned** (Orange): Customer returned
- **Cancelled** (Red): Item cancelled

#### Item Actions
- **View Product**: Opens product detail in new tab
- **Initiate Return**: Starts return process for this item
- **Track Shipment**: Opens tracking page (if shipped)
- **Remove Item**: (Only if order not fulfilled)

#### Order Summary Box
- **Subtotal**: Sum of all item subtotals
- **Discount**: Promo codes, automatic discounts
  - Show code used: "WELCOME20"
  - Show discount amount
- **Shipping**: Shipping cost and method
- **Tax**: Tax amount and rate
- **Order Total**: Final amount charged
- **Payment Method**: How customer paid

---

### Section 3: Shipping Details

```
┌───────────────────────────────────────────────────────────────────┐
│ Shipping Details                                                  │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│ Shipping Method: USPS Priority Mail                              │
│ Estimated Delivery: Nov 18-20, 2025                               │
│ Shipping Cost: $7.50                                              │
│                                                                   │
│ Shipping Address:                                                 │
│ John Smith                                                        │
│ 123 Main Street, Apt 4B                                           │
│ New York, NY 10001                                                │
│ United States                                                     │
│ Phone: +1 555-123-4567                                            │
│                                                                   │
│ [Edit Address] [Copy Address]                                    │
│                                                                   │
│ ─────────────────────────────────────────────────────────────────│
│                                                                   │
│ Tracking Information:                                             │
│ Carrier: USPS                                                     │
│ Tracking Number: 9400123456789012345678                           │
│ [Copy] [Track on USPS.com]                                       │
│                                                                   │
│ Shipment Status: Out for Delivery                                │
│ Last Update: Nov 18, 2025 4:45 PM                                │
│ Location: New York, NY 10001                                      │
│                                                                   │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ Tracking History:                                           │  │
│ │                                                             │  │
│ │ Nov 18, 4:45 PM - Out for Delivery                         │  │
│ │ Nov 18, 9:30 AM - Arrived at Post Office                   │  │
│ │ Nov 17, 8:00 PM - In Transit                                │  │
│ │ Nov 16, 2:45 PM - USPS Accepted Package                    │  │
│ │ Nov 16, 2:00 PM - Shipping Label Created                    │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ Package Details:                                                  │
│ Weight: 2.5 lbs                                                   │
│ Dimensions: 12" × 9" × 6"                                         │
│ Package Type: Box                                                 │
│                                                                   │
│ [Print Shipping Label] [Resend Tracking Email]                   │
└───────────────────────────────────────────────────────────────────┘
```

**Shipping Components**:

#### Shipping Method
- **Method Name**: E.g., "USPS Priority Mail", "FedEx 2-Day"
- **Estimated Delivery**: Date range
- **Cost**: Shipping charge

#### Shipping Address
- **Full Address**: Complete mailing address
- **Phone**: Contact number for delivery
- **Actions**:
  - Edit Address (if not yet shipped)
  - Copy Address to clipboard
  - Validate Address

#### Tracking Information
- **Carrier**: Shipping carrier name with logo
- **Tracking Number**: Clickable, copyable
- **Link**: Direct link to carrier tracking page
- **Current Status**: Latest tracking update
- **Last Update**: Timestamp of last tracking event
- **Location**: Current package location

#### Tracking History
- **Timeline**: Reverse chronological list of tracking events
- **Display**: Date, time, status, location
- **Auto-update**: Refresh tracking periodically

#### Package Details
- **Weight**: Package weight
- **Dimensions**: L × W × H
- **Package Type**: Box, envelope, etc.

#### Shipping Actions
- **Print Shipping Label**: Generate and print label PDF
- **Resend Tracking Email**: Send tracking info to customer again
- **Update Tracking**: Manually update tracking number

---

### Section 4: Payment Details

```
┌───────────────────────────────────────────────────────────────────┐
│ Payment Details                                                   │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│ Payment Status: Paid ✓                                            │
│ Payment Method: Visa ending in 4242                               │
│ Cardholder: John Smith                                            │
│                                                                   │
│ ─────────────────────────────────────────────────────────────────│
│                                                                   │
│ Transaction Details:                                              │
│                                                                   │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ Nov 15, 2025 - 3:21 PM                                      │  │
│ │ Authorization                                                │  │
│ │ Amount: $112.65                                              │  │
│ │ Authorization Code: AUTH-123456                             │  │
│ │ Gateway: Stripe                                              │  │
│ │ Status: Authorized ✓                                        │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ Nov 15, 2025 - 3:22 PM                                      │  │
│ │ Charge/Capture                                               │  │
│ │ Amount: $112.65                                              │  │
│ │ Transaction ID: TXN-789012                                  │  │
│ │ Gateway: Stripe                                              │  │
│ │ Status: Captured ✓                                          │  │
│ │ Fee: $3.57 (2.9% + $0.30)                                   │  │
│ │ Net: $109.08                                                 │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ Payment Summary:                                                  │
│ Total Authorized: $112.65                                         │
│ Total Captured: $112.65                                           │
│ Total Refunded: $0.00                                             │
│ Remaining Balance: $0.00                                          │
│                                                                   │
│ [Issue Refund] [Void Authorization] [View in Stripe]             │
│                                                                   │
│ ─────────────────────────────────────────────────────────────────│
│                                                                   │
│ Billing Address:                                                  │
│ John Smith                                                        │
│ 123 Main Street, Apt 4B                                           │
│ New York, NY 10001                                                │
│ United States                                                     │
│                                                                   │
│ [Copy Address]                                                    │
└───────────────────────────────────────────────────────────────────┘
```

**Payment Components**:

#### Payment Status
- **Status Badge**: Paid, Authorized, Pending, Failed, Refunded
- **Payment Method**: Card type and last 4 digits, or PayPal, etc.
- **Cardholder Name**: Name on payment method

#### Transaction History
**Each transaction includes**:
- **Timestamp**: Date and time
- **Type**: Authorization, Charge, Refund, Void
- **Amount**: Transaction amount
- **Transaction/Auth ID**: Unique identifier
- **Gateway**: Payment processor (Stripe, PayPal, etc.)
- **Status**: Success or failure
- **Fees**: Gateway fees (if applicable)
- **Net Amount**: Amount minus fees

**Transaction Types**:
1. **Authorization**: Payment authorized but not captured
2. **Charge/Capture**: Funds captured from customer
3. **Partial Capture**: Capture less than authorized amount
4. **Refund**: Full or partial refund issued
5. **Void**: Authorization cancelled before capture
6. **Chargeback**: Customer disputed charge

#### Payment Summary
- **Total Authorized**: Sum of authorizations
- **Total Captured**: Sum of captures
- **Total Refunded**: Sum of refunds
- **Remaining Balance**: What can still be refunded

#### Payment Actions
- **Issue Refund**: Opens refund dialog
  - Full refund
  - Partial refund (specify amount)
  - Refund reason (required)
  - Restock inventory checkbox
- **Void Authorization**: Cancel uncaptured authorization
- **View in Gateway**: Link to transaction in payment gateway dashboard

#### Billing Address
- **Full Address**: Billing address on file
- **Copy Action**: Copy to clipboard

---

### Section 5: Notes & Activity

```
┌───────────────────────────────────────────────────────────────────┐
│ Notes & Activity                                [+ Add Note]      │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│ Filter: [All ▾] [Notes] [Emails] [Status Changes] [System]       │
│                                                                   │
│ Nov 16, 2025 - 2:45 PM                                            │
│ 📦 System: Order shipped via USPS Priority Mail                  │
│    Tracking: 9400123456789012345678                               │
│    Shipping notification sent to customer                         │
│                                                                   │
│ Nov 16, 2025 - 10:30 AM                                           │
│ 📝 Note by Sarah M.:                                              │
│    Customer requested expedited fulfillment due to gift deadline. │
│    Prioritized in warehouse queue.                                │
│    [Edit] [Delete]                                                │
│                                                                   │
│ Nov 15, 2025 - 3:30 PM                                            │
│ 📧 Email: Order Confirmation sent to john@example.com            │
│    Subject: Order Confirmation #12345                             │
│    Status: Delivered and opened                                   │
│    [View Email] [Resend]                                          │
│                                                                   │
│ Nov 15, 2025 - 3:22 PM                                            │
│ 💳 System: Payment captured                                       │
│    Amount: $112.65 charged to Visa ending in 4242                │
│    Transaction ID: TXN-789012                                     │
│                                                                   │
│ Nov 15, 2025 - 3:21 PM                                            │
│ 💳 System: Payment authorized                                     │
│    Amount: $112.65                                                │
│    Authorization Code: AUTH-123456                                │
│                                                                   │
│ Nov 15, 2025 - 3:20 PM                                            │
│ 🛒 System: Order placed by John Smith                             │
│    IP: 192.168.1.100 | Location: New York, NY                    │
│    Device: Desktop (Chrome)                                       │
│                                                                   │
│ [Load More Activity...]                                           │
└───────────────────────────────────────────────────────────────────┘
```

**Notes & Activity Features**:

#### Activity Types
- 📝 **Notes**: Manual notes added by staff
- 📧 **Emails**: Automated and manual emails
- 💳 **Payments**: Payment transactions
- 📦 **Fulfillment**: Shipping and delivery updates
- 🔄 **Status Changes**: Order status updates
- ⚙️ **System**: Automated system events
- 🏷️ **Tags**: Tags added or removed
- ✏️ **Edits**: Order modifications

#### Filter Options
- **All**: Show all activity types
- **Notes**: Staff notes only
- **Emails**: Email communications
- **Status Changes**: Order status updates
- **System**: System-generated events

#### Add Note
- **Button**: "+ Add Note" opens quick note dialog
- **Note Entry**:
  - Text area (markdown supported)
  - Visibility: Internal only vs. Customer visible
  - Pinned checkbox (keep at top)
  - Important flag (highlight in red)
- **Submit**: Adds note to activity feed

#### Activity Entry Format
```
[Timestamp]
[Icon] [Type]: [Description]
[Additional details]
[Actions if applicable]
```

#### Note Actions
- **Edit**: Edit note text
- **Delete**: Delete note (with confirmation)
- **Pin**: Pin note to top of feed

---

## Right Sidebar

### Sidebar Layout
```
┌────────────────────────────┐
│ Customer Summary           │
│ ──────────────────────────│
│ 👤 John Smith              │
│ Email: john@example.com    │
│ Phone: +1 555-123-4567     │
│                            │
│ Customer since: Jan 2023   │
│ Total orders: 47           │
│ Lifetime value: $12,450    │
│                            │
│ [View Customer Profile]    │
│                            │
│ Payment Summary            │
│ ──────────────────────────│
│ Subtotal:        $104.99   │
│ Discount:         -$9.00   │
│ Shipping:          $7.50   │
│ Tax:               $9.16   │
│ ─────────────────────────│
│ Total:           $112.65   │
│                            │
│ Paid:            $112.65   │
│ Refunded:          $0.00   │
│ Balance:           $0.00   │
│                            │
│ Shipping Summary           │
│ ──────────────────────────│
│ Status: Out for Delivery   │
│ Carrier: USPS              │
│ Tracking: 940012345...     │
│ [Copy] [Track]             │
│                            │
│ Estimated: Nov 18, 2025    │
│                            │
│ Quick Actions              │
│ ──────────────────────────│
│ [Email Customer]           │
│ [Print Invoice]            │
│ [Print Packing Slip]       │
│ [Mark as Delivered]        │
│ [Initiate Return]          │
│ [Issue Refund]             │
│                            │
│ Order Tags                 │
│ ──────────────────────────│
│ [High Priority] [+]        │
│                            │
│ Fraud Indicators           │
│ ──────────────────────────│
│ Risk Score: Low (15/100)   │
│ ✓ AVS Match                │
│ ✓ CVV Match                │
│ ✓ Billing = Shipping       │
│ ✓ No velocity issues       │
│                            │
│ [View Fraud Report]        │
└────────────────────────────┘
```

### Customer Summary

**Customer Info**:
- **Name**: Customer name with avatar/icon
- **Email**: Clickable to send email
- **Phone**: Clickable to call (if system supports)
- **Account Stats**:
  - Customer since date
  - Total order count
  - Lifetime value
- **Action**: "View Customer Profile" link to customer detail page

### Payment Summary

**Financial Breakdown**:
- **Subtotal**: Sum of items before discounts/shipping/tax
- **Discount**: Discount amount (if applicable)
- **Shipping**: Shipping cost
- **Tax**: Tax amount
- **Total**: Final order total

**Payment Status**:
- **Paid**: Amount captured
- **Refunded**: Amount refunded
- **Balance**: Remaining balance (Total - Paid - Refunded)

### Shipping Summary

**Quick Shipping Info**:
- **Status**: Current shipping status badge
- **Carrier**: Shipping carrier name
- **Tracking Number**: Truncated, with copy/track actions
- **Estimated Delivery**: Expected delivery date

### Quick Actions

**Common Actions**:
- **Email Customer**: Opens email composer
- **Print Invoice**: Print/download invoice PDF
- **Print Packing Slip**: Print/download packing slip PDF
- **Mark as Delivered**: Manually mark order delivered
- **Initiate Return**: Start return process
- **Issue Refund**: Open refund dialog

### Order Tags

**Tag Management**:
- **Display**: Colored tag badges
- **Common Tags**:
  - High Priority (Red)
  - Gift (Blue)
  - Wholesale (Purple)
  - Dropship (Orange)
  - Subscription (Green)
- **Add Tag**: Click "+" to add new tag
- **Remove Tag**: Click "×" on tag

### Fraud Indicators

**Fraud Score**:
- **Risk Level**: Low, Medium, High
- **Score**: Numerical score (0-100)
  - 0-30: Low risk (Green)
  - 31-70: Medium risk (Orange)
  - 71-100: High risk (Red)

**Fraud Checks**:
- ✓ **AVS Match**: Address Verification System passed
- ✓ **CVV Match**: Card security code verified
- ✓ **Billing = Shipping**: Addresses match
- ✓ **No Velocity Issues**: Not too many orders in short time
- ⚠️ **Warning Indicators**: If any checks fail

**Fraud Report Link**: View detailed fraud analysis

---

## Special Workflows

### Workflow 1: Fulfill Order

**Trigger**: Admin clicks "Fulfill Order" button

**Steps**:
1. Fulfillment dialog opens
2. **Item Selection**:
   - All items selected by default
   - Can deselect for partial fulfillment
3. **Tracking Information**:
   - Carrier dropdown (USPS, FedEx, UPS, etc.)
   - Service level (Priority, Express, etc.)
   - Tracking number input
   - Optional: Upload tracking automatically from carrier API
4. **Notification**:
   - Checkbox: "Send shipping notification to customer"
   - Email preview available
5. **Confirm Fulfillment**:
   - Click "Fulfill Items"
   - Order status updates to "Shipped"
   - Timeline event added
   - Customer email sent
   - Inventory decremented

**Partial Fulfillment**:
- If only some items fulfilled, order status = "Partially Shipped"
- Each item shows individual shipping status
- Multiple tracking numbers supported

### Workflow 2: Issue Refund

**Trigger**: Admin clicks "Issue Refund" button

**Refund Dialog**:
```
┌─────────────────────────────────────────────────────────────┐
│ Issue Refund for Order #12345                       [×]     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Refund Type:                                                │
│ ○ Full Refund ($112.65)                                     │
│ ● Partial Refund                                            │
│                                                             │
│ Items to Refund:                                            │
│ ☑ Ethiopia Yirgacheffe (2) - $60.00                        │
│ ☐ French Press - $36.00                                     │
│ ☐ Coffee Filters - $8.99                                    │
│                                                             │
│ Refund Amount:                                              │
│ Items:                              $60.00                  │
│ Shipping:                           $3.75 (50%)             │
│ Tax:                                $5.48                   │
│ ─────────────────────────────────────────────────────────  │
│ Total Refund:                       $69.23                  │
│                                                             │
│ Refund Reason: *                                            │
│ [Customer Requested Return                          ▾]     │
│                                                             │
│ Additional Notes:                                           │
│ [Item arrived damaged, customer provided photos           ] │
│                                                             │
│ ☑ Restock items                                             │
│ ☑ Send refund notification email to customer               │
│                                                             │
│ Refund will be issued to: Visa ending in 4242              │
│ Processing time: 5-10 business days                        │
│                                                             │
│                               [Cancel] [Issue Refund]       │
└─────────────────────────────────────────────────────────────┘
```

**Refund Options**:
- **Full Refund**: Refund entire order amount
- **Partial Refund**: Select specific items or custom amount

**Refund Calculation**:
- **Items**: Selected items subtotal
- **Shipping**: Prorated shipping (optional)
- **Tax**: Recalculated based on refunded items
- **Total**: Sum of refund components

**Refund Reason**:
- Required dropdown:
  - Customer Requested Return
  - Item Damaged
  - Item Defective
  - Wrong Item Shipped
  - Item Not as Described
  - Shipping Delay
  - Customer Cancelled
  - Goodwill Gesture
  - Other (requires note)

**Additional Options**:
- **Restock Items**: Add items back to inventory
- **Send Notification**: Email customer about refund

**Refund Processing**:
1. Validate refund amount doesn't exceed captured amount
2. Process refund through payment gateway
3. Update order payment status
4. Add refund transaction to payment history
5. Restock inventory if selected
6. Send email notification
7. Add activity log entry
8. Update order total/balance

### Workflow 3: Edit Order

**Trigger**: Admin clicks "Edit Order" button

**Restrictions**:
- Only available if order status = Pending or Processing
- Cannot edit if already shipped
- Some fields locked if payment captured

**Edit Order Modal**:
```
┌─────────────────────────────────────────────────────────────┐
│ Edit Order #12345                                   [×]     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Items:                                                      │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Ethiopia Yirgacheffe                                    ││
│ │ Qty: [2] × $30.00 = $60.00           [Remove]          ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ French Press                                            ││
│ │ Qty: [1] × $45.00 = $45.00           [Remove]          ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ [+ Add Item]                                                │
│                                                             │
│ Discount:                                                   │
│ [WELCOME20                                          ] [-]  │
│                                                             │
│ Shipping Address:                                           │
│ [Edit Address]                                              │
│                                                             │
│ Shipping Method:                                            │
│ [USPS Priority Mail ($7.50)                         ▾]     │
│                                                             │
│ ☐ Recalculate tax and shipping                             │
│ ☐ Send updated order confirmation                          │
│                                                             │
│ Reason for Edit: *                                          │
│ [Customer requested product swap                          ] │
│                                                             │
│ New Total: $112.65                                          │
│ Price Difference: $0.00                                     │
│                                                             │
│ ⚠️ Order has been paid. Price changes require refund or    │
│    additional charge.                                       │
│                                                             │
│                               [Cancel] [Save Changes]       │
└─────────────────────────────────────────────────────────────┘
```

**Editable Fields**:
- **Items**: Add, remove, change quantity
- **Discount Codes**: Add or remove
- **Shipping Address**: Edit address
- **Shipping Method**: Change shipping option
- **Recalculations**: Tax and shipping

**Payment Adjustments**:
- **Price Increase**: Charge customer additional amount (requires authorization)
- **Price Decrease**: Issue partial refund
- **No Change**: No payment action needed

**Edit Logging**:
- All edits logged in activity feed
- Shows what changed: "Items updated: Added 1x Grinder, Removed 1x Filters"
- Edited by: Staff member name
- Reason: Required explanation

### Workflow 4: Cancel Order

**Trigger**: Admin clicks More > "Cancel Order"

**Cancel Order Dialog**:
```
┌─────────────────────────────────────────────────────────────┐
│ Cancel Order #12345                                 [×]     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ ⚠️ Warning: This action cannot be undone                   │
│                                                             │
│ Cancellation Reason: *                                      │
│ [Customer Requested                                 ▾]     │
│                                                             │
│ Additional Details:                                         │
│ [Customer found better price elsewhere                    ] │
│                                                             │
│ Payment Actions:                                            │
│ ● Refund payment ($112.65)                                  │
│ ○ Void authorization (payment not yet captured)            │
│ ○ Keep payment (special circumstances)                     │
│                                                             │
│ Inventory:                                                  │
│ ☑ Restock all items                                         │
│                                                             │
│ Notification:                                               │
│ ☑ Send cancellation email to customer                      │
│                                                             │
│                               [Cancel] [Confirm Cancellation]│
└─────────────────────────────────────────────────────────────┘
```

**Cancellation Options**:
- **Reason**: Required dropdown
  - Customer Requested
  - Out of Stock
  - Fraud Suspected
  - Payment Failed
  - Shipping Restrictions
  - Other

**Payment Handling**:
- **Refund**: Issue full refund if payment captured
- **Void**: Void authorization if payment authorized but not captured
- **Keep**: Special circumstances (e.g., restocking fee)

**Post-Cancellation**:
1. Order status changes to "Cancelled"
2. Payment refunded or voided
3. Inventory restocked (if selected)
4. Customer email sent
5. Activity logged
6. Order remains in system for records

### Workflow 5: Split Shipment

**Scenario**: Some items ready to ship, others backordered

**Process**:
1. Admin clicks "Fulfill Order"
2. In fulfillment dialog, selects only available items
3. Enters tracking for first shipment
4. Confirms fulfillment
5. Order status = "Partially Shipped"
6. Customer receives email: "Part of your order has shipped"
7. When remaining items ready, repeat process
8. After all items shipped, order status = "Shipped"

**UI Indicators**:
- Items table shows individual item statuses
- Timeline shows multiple "Shipped" events with different tracking numbers
- Right sidebar shows: "Shipment 1 of 2" with links to each tracking number

### Workflow 6: Initiate Return

**Trigger**: Admin or customer initiates return

**Return Dialog**:
```
┌─────────────────────────────────────────────────────────────┐
│ Initiate Return for Order #12345                    [×]     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Items to Return:                                            │
│ ☑ Ethiopia Yirgacheffe (2) - $60.00                        │
│   Reason: [Wrong Item Ordered                       ▾]     │
│   Condition: [New/Unopened                          ▾]     │
│                                                             │
│ ☐ French Press - $36.00                                     │
│                                                             │
│ Return Shipping:                                            │
│ ○ Customer ships item (provide return label)               │
│ ● We provide prepaid return label                          │
│                                                             │
│ Return Options:                                             │
│ ○ Refund to original payment method                        │
│ ● Store credit                                              │
│ ○ Exchange for different item                              │
│                                                             │
│ RMA Number: RMA-12345-001 (auto-generated)                 │
│                                                             │
│ ☑ Email return instructions to customer                    │
│                                                             │
│                               [Cancel] [Create Return]      │
└─────────────────────────────────────────────────────────────┘
```

**Return Process**:
1. Generate RMA (Return Merchandise Authorization) number
2. Create return shipping label (if applicable)
3. Email return instructions to customer
4. Track return shipment
5. Upon receipt, inspect items
6. Process refund, store credit, or exchange
7. Restock inventory

**Return Tracking**:
- Return appears in Returns Management screen (ADMIN-RET-001)
- Status updates: Requested → Approved → In Transit → Received → Inspected → Completed
- Activity log on order shows return events

---

## Print Layouts

### Print Invoice

**Invoice Layout** (8.5" × 11" PDF):
```
┌─────────────────────────────────────────────────────────────┐
│ [COMPANY LOGO]                              INVOICE         │
│                                                             │
│ VazTechs Coffee Co.                    Invoice #: 12345    │
│ 123 Business St.                       Date: Nov 15, 2025  │
│ New York, NY 10001                     Order #: 12345      │
│ (555) 123-4567                                              │
│                                                             │
│ ─────────────────────────────────────────────────────────  │
│                                                             │
│ BILL TO:                           SHIP TO:                │
│ John Smith                          John Smith             │
│ 123 Main Street, Apt 4B             123 Main Street, Apt 4B│
│ New York, NY 10001                  New York, NY 10001     │
│ United States                       United States          │
│ john@example.com                                            │
│ +1 555-123-4567                                             │
│                                                             │
│ ─────────────────────────────────────────────────────────  │
│                                                             │
│ ITEM             QTY    UNIT PRICE    DISCOUNT    TOTAL    │
│ ────────────────────────────────────────────────────────── │
│ Ethiopia         2      $30.00        $0.00       $60.00   │
│ Yirgacheffe                                                 │
│ SKU: COF-ETH-001                                            │
│                                                             │
│ French Press     1      $45.00        $9.00       $36.00   │
│ Stainless Steel                                             │
│ SKU: EQP-FRP-002                                            │
│                                                             │
│ Coffee Filters   1      $8.99         $0.00       $8.99    │
│ SKU: ACC-FIL-050                                            │
│                                                             │
│ ─────────────────────────────────────────────────────────  │
│                                                             │
│                                        Subtotal:   $104.99  │
│                                        Discount:   -$9.00   │
│                                        Shipping:   $7.50    │
│                                        Tax (NY):   $9.16    │
│                                        ───────────────────  │
│                                        TOTAL:      $112.65  │
│                                                             │
│                                        PAID:       $112.65  │
│                                        (Visa ••••4242)      │
│                                                             │
│ ─────────────────────────────────────────────────────────  │
│                                                             │
│ Thank you for your business!                                │
│                                                             │
│ Questions? Contact us at support@vaztechs.com              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Print Packing Slip

**Packing Slip Layout** (8.5" × 11" PDF):
```
┌─────────────────────────────────────────────────────────────┐
│ [COMPANY LOGO]                         PACKING SLIP         │
│                                                             │
│ Order #: 12345                         Date: Nov 16, 2025  │
│ Packing Slip #: PS-12345               Packed by: Sarah M. │
│                                                             │
│ ─────────────────────────────────────────────────────────  │
│                                                             │
│ SHIP TO:                                                    │
│ John Smith                                                  │
│ 123 Main Street, Apt 4B                                     │
│ New York, NY 10001                                          │
│ United States                                               │
│ Phone: +1 555-123-4567                                      │
│                                                             │
│ ─────────────────────────────────────────────────────────  │
│                                                             │
│ ITEMS TO PACK:                                              │
│                                                             │
│ ☐ Ethiopia Yirgacheffe - Whole Bean                        │
│   SKU: COF-ETH-001                                          │
│   Quantity: 2                                               │
│   Location: Aisle 3, Bin B5                                 │
│                                                             │
│ ☐ French Press - Stainless Steel                           │
│   SKU: EQP-FRP-002                                          │
│   Quantity: 1                                               │
│   Location: Aisle 7, Bin A2                                 │
│                                                             │
│ ☐ Coffee Filters - 100 pack                                │
│   SKU: ACC-FIL-050                                          │
│   Quantity: 1                                               │
│   Location: Aisle 4, Bin C8                                 │
│                                                             │
│ ─────────────────────────────────────────────────────────  │
│                                                             │
│ Total Items: 4                                              │
│                                                             │
│ Special Instructions:                                       │
│ • Customer requested gift wrapping                          │
│ • Include thank you card                                    │
│                                                             │
│ ─────────────────────────────────────────────────────────  │
│                                                             │
│ Shipping Method: USPS Priority Mail                        │
│ Tracking: 9400123456789012345678                            │
│                                                             │
│ Package Weight: ________ lbs                                │
│ Package Dimensions: ________ × ________ × ________          │
│                                                             │
│ Packed by: ________________  Date: ________________         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Component Specifications

### Status Badges

**Order Status**:
- Pending: `#F59E0B` (orange) background
- Processing: `#3B82F6` (blue) background
- Shipped: `#06B6D4` (light blue) background
- Delivered: `#10B981` (green) background
- Cancelled: `#EF4444` (red) background
- Refunded: `#6B7280` (gray) background

**Payment Status**:
- Paid: `#10B981` (green)
- Authorized: `#34D399` (light green)
- Pending: `#F59E0B` (orange)
- Failed: `#EF4444` (red)
- Refunded: `#6B7280` (gray)

### Buttons

**Primary Actions** (Blue):
- Fulfill Order
- Capture Payment
- Issue Refund

**Secondary Actions** (Gray border):
- Edit Order
- Send Email
- Print

**Destructive Actions** (Red):
- Cancel Order
- Delete

### Timeline Dots
- **Completed**: 12px green filled circle with white checkmark
- **Current**: 12px blue filled circle, pulsing animation
- **Pending**: 12px gray hollow circle
- **Line**: 2px gray connecting line between dots

---

## Validation Rules

### Refund Validation
- Refund amount cannot exceed captured amount
- Must provide refund reason
- Cannot refund more than available balance

### Edit Order Validation
- Cannot edit if order status = Shipped or Delivered
- If payment captured, price changes require additional authorization or refund
- Required fields: Items (at least 1), shipping address, shipping method

### Fulfillment Validation
- Must select at least one item to fulfill
- Tracking number required (or "No tracking")
- Cannot fulfill already fulfilled items

---

## Accessibility Requirements

### WCAG 2.1 Level AA Compliance

**Keyboard Navigation**:
- All buttons and links accessible via Tab
- Timeline navigable with arrow keys
- Modals trap focus, ESC to close
- Action menus keyboard accessible

**Screen Reader Support**:
- Status badges announced with full status text
- Timeline events announced with timestamps
- Payment amounts announced with currency
- Form errors announced with aria-live

**Visual Accessibility**:
- Status not indicated by color alone (icons + text)
- Focus indicators visible (2px blue ring)
- Sufficient color contrast (4.5:1 minimum)
- Text scalable to 200%

**ARIA Labels**:
- Buttons: Descriptive labels ("Issue refund for $112.65")
- Status badges: Full text ("Order status: Processing")
- Links: Context ("View customer profile for John Smith")
- Forms: Labels associated with inputs

---

## Performance Requirements

### Load Time Targets
- **Initial Page Load**: <2 seconds
- **Tab Switch**: <300ms (if tabs implemented)
- **Modal Open**: <200ms
- **Timeline Render**: <500ms
- **Print PDF Generation**: <3 seconds

### Optimization
- Lazy load tracking history (fetch on demand)
- Cache order data for 2 minutes
- Debounce note auto-save (1 second)
- Virtual scroll for long activity feeds

---

## Business Rules Enforced

### Order Management
- **BR-OL-001**: Orders immutable after shipping (except cancellation)
- **BR-OL-002**: Refunds cannot exceed captured payment amount
- **BR-OL-003**: Inventory decremented only upon fulfillment
- **BR-OL-004**: Order cancellation requires reason
- **BR-OL-005**: Returns require RMA number
- **BR-OL-006**: All order changes logged in audit trail

### Payment Processing
- **BR-PY-001**: Authorization valid for 7 days before auto-void
- **BR-PY-002**: Refunds processed to original payment method
- **BR-PY-003**: Partial refunds allowed up to captured amount
- **BR-PY-004**: Payment gateway fees non-refundable
- **BR-PY-005**: Chargebacks flagged for review
- **BR-PY-006**: Failed payments retry up to 3 times

### Fulfillment
- **BR-FF-001**: Split shipments allowed with separate tracking
- **BR-FF-002**: Packing slip required for all shipments
- **BR-FF-003**: Shipping confirmation email required
- **BR-FF-004**: Tracking number validated (format check)

---

## Error States

### Order Not Found
```
┌───────────────────────────────────────────────────────────────┐
│                    ⚠️                                         │
│                                                               │
│              Order Not Found                                 │
│                                                               │
│    The order you're looking for doesn't exist or             │
│    has been deleted.                                         │
│                                                               │
│    Order ID: #99999                                           │
│                                                               │
│    [← Back to Orders List]                                   │
└───────────────────────────────────────────────────────────────┘
```

### Payment Capture Failed
```
Toast (Red):
❌ Failed to capture payment
Reason: Card declined - insufficient funds
[View Details] [Retry] [Contact Customer]
```

### Tracking Update Failed
```
Inline Warning in Shipping Section:
⚠️ Unable to retrieve latest tracking information
Last successful update: Nov 18, 4:45 PM
[Retry] [Update Manually]
```

---

## Loading States

### Page Load
Skeleton screen showing:
- Header with placeholder text
- Timeline with gray bars
- Item cards with placeholder images
- Sidebar with gray blocks

### Action Loading
- **Button Loading**: Spinner replaces button text, button disabled
  - Example: `[⏳ Processing Refund...]`
- **Inline Loading**: Small spinner next to updating content
  - Example: "Fetching tracking... ⏳"

---

## Success States

### Order Fulfilled
```
Toast (Green):
✓ Order #12345 fulfilled successfully
Shipping notification sent to customer
[View Tracking]
```

### Refund Issued
```
Toast (Green):
✓ Refund of $69.23 processed
Customer will receive funds in 5-10 business days
```

### Order Updated
```
Toast (Green):
✓ Order #12345 updated successfully
Customer notified of changes
```

---

## Mobile Responsiveness

**Desktop-First Design**:
- Optimized for 1366px+ screens
- Right sidebar stacks below main content on tablets (768px-1024px)
- Horizontal scroll for tables on smaller screens
- Print layouts fixed at 8.5" × 11"

**Not Optimized For**:
- Mobile phones (<768px)
- Recommendation: "For best experience, use desktop or tablet"

---

## Technical Specifications

### API Endpoints (Examples)

**Get Order Detail**:
```
GET /api/admin/orders/:orderId
Response: {
  id: "12345",
  number: "#12345",
  status: "processing",
  paymentStatus: "paid",
  customer: {...},
  items: [...],
  shipping: {...},
  payment: {...},
  timeline: [...],
  ...
}
```

**Fulfill Order**:
```
POST /api/admin/orders/:orderId/fulfill
Body: {
  items: [itemId1, itemId2],
  carrier: "USPS",
  service: "Priority Mail",
  trackingNumber: "9400123456789012345678",
  notifyCustomer: true
}
Response: { success: true, order: {...} }
```

**Issue Refund**:
```
POST /api/admin/orders/:orderId/refund
Body: {
  amount: 69.23,
  items: [itemId1],
  reason: "customer_requested",
  restock: true,
  notifyCustomer: true
}
Response: { success: true, refund: {...} }
```

### Real-Time Updates
- **Tracking Updates**: Poll carrier API every 30 minutes for active shipments
- **Payment Status**: Webhook from payment gateway for status changes
- **Order Updates**: WebSocket for real-time collaboration (if multiple admins viewing)

### Security
- **Authorization**: Admin role required
- **Audit Logging**: All actions logged with admin user, timestamp, IP
- **PII Protection**: Mask full card numbers, show only last 4
- **Refund Limits**: Require manager approval for refunds > $500

---

## Edge Cases

### 1. Multiple Partial Refunds
- Track cumulative refunded amount
- Display refund history in timeline
- Calculate remaining refundable balance
- Prevent refunding more than paid

### 2. Split Shipments to Different Addresses
- Each shipment can have different address
- Timeline shows multiple "Shipped" events
- Customer receives separate tracking emails

### 3. Backordered Items
- Items marked as "Backordered"
- Estimated restock date displayed
- Partial fulfillment workflow available
- Customer notified of delay

### 4. Fraudulent Order
- High fraud score triggers manual review
- Order placed on hold automatically
- Payment not captured until approved
- Admin can mark as fraudulent or approve

### 5. Order Edited After Payment
- Price increase: Additional charge attempted, requires customer authorization
- Price decrease: Automatic partial refund issued
- Items swapped: Inventory adjustments made
- All changes logged and customer notified

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial comprehensive screen design |

---

## Related Screens

- **ADMIN-ORD-001**: Orders List (Parent screen)
- **ADMIN-CUST-002**: Customer Detail (View customer profile)
- **ADMIN-RET-001**: Returns Management (Process returns)
- **ADMIN-INV-001**: Inventory Management (Check stock levels)
- **ADMIN-PROMO-001**: Promotions (View applied promotions)

---

## Implementation Notes

### Development Priorities
1. **Phase 1**: Order header, timeline, items list, basic details
2. **Phase 2**: Fulfillment workflow, payment capture
3. **Phase 3**: Refund workflow, order editing
4. **Phase 4**: Print layouts, shipping integration
5. **Phase 5**: Advanced features (split shipments, fraud detection)

### Testing Checklist
- [ ] Order detail loads correctly
- [ ] Timeline displays all events
- [ ] Items list shows correct quantities and prices
- [ ] Payment summary calculates correctly
- [ ] Shipping details display with tracking
- [ ] Fulfill order workflow
- [ ] Issue refund workflow (full and partial)
- [ ] Edit order workflow
- [ ] Cancel order workflow
- [ ] Split shipment handling
- [ ] Print invoice PDF
- [ ] Print packing slip PDF
- [ ] Email customer functionality
- [ ] Add notes and activity logging
- [ ] Fraud indicators display
- [ ] Real-time tracking updates
- [ ] All validation rules enforced
- [ ] All error states display correctly
- [ ] All loading states display correctly
- [ ] Accessibility compliance
- [ ] Performance targets met

---

## Summary

The **Orders Detail** screen (ADMIN-ORD-002) provides comprehensive order management capabilities, serving as the central hub for order processing, fulfillment, customer service, and issue resolution.

**Key Features**:
- **Complete Order View**: All order details in one screen
- **Interactive Timeline**: Visual order lifecycle tracking
- **Fulfillment Management**: Ship orders with tracking
- **Payment Processing**: Capture, refund, view transaction history
- **Order Editing**: Modify orders before fulfillment
- **Split Shipments**: Handle partial fulfillments
- **Returns Integration**: Initiate returns directly from order
- **Print Documents**: Invoice, packing slip, shipping labels
- **Customer Communication**: Email directly from order
- **Fraud Detection**: Risk indicators and manual review
- **Notes & Activity**: Complete audit trail

**Design Specifications**:
- ~45 pages of detailed specifications
- Two-column layout: Main content (65%) + Right sidebar (35%)
- Comprehensive workflows for all order operations
- Print-optimized layouts for documents
- Real-time tracking integration
- WCAG 2.1 AA accessibility compliant
- High complexity, estimated 6-8 hours design time

This screen is essential for order fulfillment teams, customer service, and operations to efficiently process orders and provide excellent customer service.