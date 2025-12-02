# Admin Panel Screen: Orders List

## Screen Information
- **Screen ID**: ADMIN-ORD-001
- **Screen Name**: Orders List
- **Related Use Case**: UC-008, UC-011, UC-014 (Order Management)
- **User Role**: Administrator, Store Manager, Customer Support
- **Access Level**: Requires order management permissions
- **Navigation Path**: Dashboard → Orders

---

## Screen Purpose

The Orders List screen is the central hub for order management. It allows administrators to:
- View all orders in a comprehensive, sortable table
- Filter orders by status, date, customer, payment method
- Process orders efficiently with bulk actions
- Quick view order details without leaving the list
- Export order data for reporting and accounting
- Track order fulfillment pipeline

---

## Screen Layout

### Overall Structure
```
┌──────────────────────────────────────────────────────────────────┐
│ Sidebar  │  Header Bar                                           │
│ (260px)  ├───────────────────────────────────────────────────────┤
│          │  Orders                                     [Export]   │
│          │                                                        │
│          │  Metrics Row (Order Stats)                            │
│          │  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐       │
│          │  │Total │ │Pend- │ │Pro-  │ │Ship- │ │Deli- │       │
│          │  │Orders│ │ing   │ │cess  │ │ped   │ │vered │       │
│          │  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘       │
│          │                                                        │
│          │  Status Tabs                                           │
│          │  [All] [Pending] [Processing] [Shipped] [Delivered]   │
│          │                                                        │
│          │  Filters & Search                                      │
│          │  [Search...] [Date Range] [Filter] [Export]           │
│          │                                                        │
│          │  Data Table                                            │
│          │  ┌────────────────────────────────────────────────────┐│
│          │  │ ☐ │ Order │ Date │ Customer │ Total │ Status │ • ││
│          │  ├────────────────────────────────────────────────────┤│
│          │  │ ☐ │ #1234 │ ... │ John Doe │ $... │ Pending│ ⋮ ││
│          │  └────────────────────────────────────────────────────┘│
│          │                                                        │
│          │  Pagination                                            │
└──────────────────────────────────────────────────────────────────┘
```

---

## Metrics Cards Row

**Container**: Grid (5 columns), 16px gap

### Card 1: Total Orders
- **Value**: 2,456
- **Change**: +12% from last month
- **Icon**: Shopping bag (blue gradient)
- **Click**: Shows all orders

### Card 2: Pending Orders
- **Value**: 34
- **Status**: Needs attention (orange badge)
- **Icon**: Clock (orange gradient)
- **Click**: Filters to pending

### Card 3: Processing
- **Value**: 87
- **Status**: In progress
- **Icon**: Package (purple gradient)
- **Click**: Filters to processing

### Card 4: Shipped
- **Value**: 145
- **Status**: In transit
- **Icon**: Truck (blue gradient)
- **Click**: Filters to shipped

### Card 5: Delivered
- **Value**: 2,190
- **Percentage**: 89% completion rate
- **Icon**: Checkmark (green gradient)
- **Click**: Filters to delivered

---

## Status Tabs

**Tab Bar Specifications**:
- Background: White
- Border bottom: 1px solid #E2E8F0
- Padding: 0 24px
- Height: 48px

**Tab Items**:
```
[All (2,456)] [Pending (34)] [Processing (87)] [Shipped (145)] [Delivered (2,190)] [Cancelled (12)]
```

**Tab States**:
- **Default**: Color #64748B, no background
- **Hover**: Color #3B82F6
- **Active**: Color #3B82F6, Border bottom 2px #3B82F6, Font weight 600
- **Badge**: Count in parentheses, updates real-time

---

## Filters & Actions Bar

**Search Input** (Left):
- Width: 400px
- Placeholder: "Search by order #, customer name, email..."
- Icon: Search (left)
- Debounced: 300ms
- Searches: Order number, customer name, email, product name

**Date Range Picker** (Center-left):
```
[📅 Last 30 days ▼]
```
- Quick options:
  - Today
  - Yesterday
  - Last 7 days
  - Last 30 days
  - Last 90 days
  - Custom range
- Custom: Calendar picker with start and end dates

**Action Buttons** (Right):
- **Filters**: Opens filter drawer, shows count badge
- **Columns**: Toggle column visibility
- **Export**: Dropdown (CSV, Excel, PDF)
- **Refresh**: Manual refresh button

---

## Data Table

### Table Columns

**1. Checkbox Column** (48px)
- Select all header checkbox
- Individual row checkboxes
- Shift+click for range selection

**2. Order Number Column** (140px)
```
#ORD-2024-12345
```
- Font: Monospace
- Color: #3B82F6 (clickable link)
- Copy icon on hover
- Click: Opens order detail

**3. Date Column** (140px)
```
Nov 19, 2025
2:30 PM
```
- Primary: Date (MMM DD, YYYY)
- Secondary: Time (HH:MM AM/PM)
- Sortable: ↕
- Timezone shown on hover

**4. Customer Column** (200px)
```
[Avatar] John Doe
        john@email.com
```
- Customer avatar (32x32px)
- Primary: Customer name (clickable)
- Secondary: Email (truncated)
- B2B badge if business account

**5. Items Column** (120px)
```
3 items
```
- Shows item count
- Hover: Tooltip with item list
- Click: Expand inline

**6. Total Column** (120px)
```
$391.01
```
- Format: $X,XXX.XX
- Font weight: 600
- Right aligned
- Sortable: ↕

**7. Payment Status Column** (130px)
- Badge display

**Payment Status Badges**:
- **Paid**: Green (#D1FAE5 bg, #065F46 text)
- **Pending**: Orange (#FEF3C7 bg, #92400E text)
- **Failed**: Red (#FEE2E2 bg, #991B1B text)
- **Refunded**: Gray (#F3F4F6 bg, #374151 text)
- **Partial**: Yellow (#FEF9C3 bg, #854D0E text)

**8. Fulfillment Status Column** (130px)
- Badge display

**Fulfillment Status Badges**:
- **Pending**: Gray
- **Processing**: Purple
- **Shipped**: Blue
- **Delivered**: Green
- **Cancelled**: Red
- **Returned**: Orange

**9. Actions Column** (80px)
- **View Details**: Eye icon
- **More Actions**: Three dots menu
  - Mark as fulfilled
  - Print invoice
  - Print packing slip
  - Email customer
  - Cancel order
  - Refund order
  - View tracking

---

## Bulk Actions Toolbar

**Appears when**: 1+ orders selected

**Toolbar Design**:
```
☑ 24 selected  [Actions ▼]  [Print] [Export Selected]  [Deselect All]
```

**Bulk Action Menu**:
- Mark as Processing
- Mark as Shipped
- Mark as Delivered
- Print Invoices
- Print Packing Slips
- Export Selected
- Send Email
- ───────────────
- Cancel Orders (red)

**Bulk Actions with Input**:
- Mark as Shipped → Tracking input modal
- Send Email → Email template selector

---

## Filter Drawer

**Drawer Width**: 320px, slides from right

**Filter Sections**:

### 1. Order Status
- Checkbox group
- ☐ Pending
- ☐ Processing
- ☐ Shipped
- ☐ Delivered
- ☐ Cancelled

### 2. Payment Status
- Checkbox group
- ☐ Paid
- ☐ Pending
- ☐ Failed
- ☐ Refunded

### 3. Fulfillment Status
- Checkbox group
- ☐ Unfulfilled
- ☐ Partially Fulfilled
- ☐ Fulfilled

### 4. Order Value Range
- Dual range slider
- Min: $0, Max: $10,000
- Manual input option

### 5. Payment Method
- Checkbox group
- ☐ Credit Card
- ☐ PayPal
- ☐ Bank Transfer
- ☐ Cash on Delivery

### 6. Customer Type
- ☐ B2C (Individual)
- ☐ B2B (Business)
- ☐ Guest
- ☐ Registered

### 7. Shipping Method
- Dropdown multi-select
- Standard, Express, Overnight, etc.

### 8. Tags
- Multi-select
- Wholesale, VIP, First Order, etc.

**Footer**:
- [Clear All Filters]
- [Apply Filters (24)]

---

## Quick View Modal

**Trigger**: Click order number or "View" icon

**Modal Design** (Overlay):
- Width: 800px
- Height: 90vh
- Position: Center screen
- Background: White
- Box shadow: Large
- Backdrop: Semi-transparent

**Modal Header**:
```
[← Back] Order #ORD-2024-12345          [Print Invoice] [× Close]
```

**Modal Content - Two Columns**:

### Left Column (60%)
**Timeline**:
```
● Order Placed - Nov 19, 2:30 PM
● Payment Confirmed - 2:31 PM
● Processing - 2:45 PM (current)
○ Shipped (pending)
○ Delivered (pending)
```

**Customer Information**:
- Name, email, phone
- Customer since date
- Total orders count
- Link to customer profile

**Shipping Address**:
- Full address
- Edit button
- View on map link

**Billing Address**:
- Same as shipping checkbox
- Or different address

**Order Items**:
```
┌───────────────────────────────────────┐
│ [Image] Product Name       Qty: 2    │
│         $99.99 each                   │
│         SKU: ABC-123                  │
├───────────────────────────────────────┤
│ [Image] Product Name 2     Qty: 1    │
│         $149.99                       │
└───────────────────────────────────────┘
```

### Right Column (40%)
**Order Summary**:
- Subtotal: $349.97
- Shipping: $12.99
- Tax: $29.05
- Discount: -$20.00
- **Total**: $391.01

**Payment Information**:
- Method: Visa ending in 1234
- Status: Paid
- Transaction ID
- Date/Time

**Fulfillment Actions**:
- [Mark as Fulfilled]
- [Print Packing Slip]
- [Email Customer]
- [Add Tracking]

**Internal Notes**:
- Text area
- Previous notes list
- Timestamp and author

---

## Interaction Flows

### Flow 1: Process Order
1. User clicks on pending order
2. Quick view modal opens
3. User reviews order details
4. User clicks "Mark as Processing"
5. Status updates to "Processing"
6. Customer email sent automatically
7. Order moves to Processing tab
8. Success toast notification

### Flow 2: Bulk Fulfill Orders
1. User filters to "Processing" status
2. User selects 10 orders
3. Bulk toolbar appears
4. User clicks "Actions" → "Mark as Shipped"
5. Tracking input modal appears
6. User enters carrier and tracking numbers
7. User confirms
8. Progress bar shows (Processing 1 of 10...)
9. Success: "10 orders marked as shipped"
10. Customers receive tracking emails

### Flow 3: Search and Refund
1. User searches "john@email.com"
2. Orders for that customer appear
3. User clicks order #12345
4. User clicks "Refund Order"
5. Refund modal appears:
   - Full refund or partial
   - Reason selector
   - Refund to original payment method
6. User confirms
7. Payment gateway processes refund
8. Order status updates to "Refunded"
9. Customer receives refund email

---

## Empty States

### No Orders
```
┌─────────────────────────────┐
│      [Shopping Bag Icon]    │
│                             │
│    No orders yet            │
│                             │
│  Orders will appear here    │
│   when customers purchase   │
│                             │
└─────────────────────────────┘
```

### No Filtered Results
```
┌─────────────────────────────┐
│      [Filter Icon]          │
│                             │
│  No orders match filters    │
│                             │
│   Try adjusting your        │
│    filter criteria          │
│                             │
│    [Clear Filters]          │
└─────────────────────────────┘
```

---

## Performance & Accessibility

**Performance**:
- Initial load: <2 seconds
- Search: <1 second
- Filter: <800ms
- Pagination: <500ms
- Virtual scrolling: 500+ orders
- Real-time updates: WebSocket

**Accessibility**:
- Full keyboard navigation
- Screen reader support
- ARIA labels on all interactive elements
- High contrast mode
- Focus indicators

---

## Business Rules

- Orders cannot be deleted, only cancelled
- Refunds require manager permission
- Order modifications logged in audit trail
- Customer email notifications automatic
- Inventory updates on status changes
- Payment capture on fulfillment

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial comprehensive screen design |
