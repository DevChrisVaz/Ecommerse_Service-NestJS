# Admin Panel Screen: Returns Management

## Screen Information
- **Screen ID**: ADMIN-RET-001
- **Screen Name**: Returns Management
- **Related Use Case**: UC-015 (Request Return)
- **User Role**: Administrator, Customer Service, Warehouse Manager
- **Access Level**: Requires return management permissions
- **Navigation Path**: Dashboard → Orders → Returns

---

## Screen Purpose

Centralized return request management for:
- Processing customer return requests
- Generating RMA (Return Merchandise Authorization) numbers
- Managing return workflows from request to completion
- Tracking return inventory
- Processing refunds and exchanges
- Analyzing return patterns and reasons

---

## Screen Layout

```
┌──────────────────────────────────────────────────────────────────┐
│ Sidebar  │  Returns & Refunds                                    │
│          │                                                        │
│          │  Metrics Row                                           │
│          │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐         │
│          │  │Pending │ │In      │ │Completed│ │Refund  │         │
│          │  │Returns │ │Transit │ │Returns  │ │Amount  │         │
│          │  └────────┘ └────────┘ └────────┘ └────────┘         │
│          │                                                        │
│          │  [All] [Pending] [In Transit] [Received] [Completed]  │
│          │                                                        │
│          │  [Search RMA/Order] [Filter] [Export]                 │
│          │                                                        │
│          │  Returns Table                                         │
│          │  ┌──────────────────────────────────────────────────┐ │
│          │  │ RMA │ Order │ Customer │ Reason │ Status │ Actions││
│          │  └──────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
```

---

## Metrics Cards

### Card 1: Pending Returns
- Value: 23
- Status: Awaiting approval
- Icon: Clock (orange)
- Action: Requires attention

### Card 2: In Transit
- Value: 45
- Status: Being returned
- Icon: Truck (blue)
- Action: Track shipments

### Card 3: Completed Returns
- Value: 234 (This month)
- Change: -12% from last month
- Icon: Checkmark (green)

### Card 4: Total Refund Amount
- Value: $12,345 (This month)
- Percentage: 5% of revenue
- Icon: Dollar (red)

---

## Returns Table Columns

**1. RMA Number** (120px)
```
RMA-2024-5678
```
- Clickable link
- Copy to clipboard
- Monospace font

**2. Order Number** (120px)
```
#ORD-12345
```
- Links to original order
- Shows order date

**3. Customer** (200px)
```
[Avatar] John Doe
        john@email.com
```
- Customer name
- Email
- Customer tier badge

**4. Items** (150px)
```
2 items
Total: $299.98
```
- Item count
- Original order value
- Hover: Item list tooltip

**5. Return Reason** (150px)
- Dropdown badge
- Reasons:
  - Defective
  - Wrong Item
  - Not as Described
  - Changed Mind
  - Better Price
  - No Longer Needed
  - Other

**6. Request Date** (120px)
```
Nov 19, 2025
```
- Request submission date
- Days since request

**7. Status** (130px)
- Badge with color coding:
  - **Pending Approval**: Orange
  - **Approved**: Blue
  - **In Transit**: Purple
  - **Received**: Teal
  - **Inspecting**: Yellow
  - **Completed**: Green
  - **Rejected**: Red

**8. Refund Status** (120px)
- Pending
- Processing
- Refunded ($XX.XX)
- Exchanged
- Store Credit

**9. Actions** (80px)
- Approve
- View Details
- Process Refund
- Print Label
- More...

---

## Return Detail View

### Return Information Panel
```
┌─── Return Details ─────────────────────────────────────┐
│                                                        │
│ RMA Number: RMA-2024-5678                              │
│ Order Number: #ORD-12345                               │
│ Request Date: Nov 19, 2025                             │
│ Expected Return By: Dec 3, 2025                        │
│                                                        │
│ Status Timeline:                                       │
│ ● Requested - Nov 19, 2:30 PM                          │
│ ● Approved - Nov 19, 3:15 PM                           │
│ ● Label Sent - Nov 19, 3:16 PM                         │
│ ○ In Transit (pending)                                 │
│ ○ Received (pending)                                   │
│ ○ Inspected (pending)                                  │
│ ○ Refund Processed (pending)                           │
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Customer Information
```
┌─── Customer ───────────────────────────────────────────┐
│ John Doe                                               │
│ john@email.com                                         │
│ +1 (555) 123-4567                                      │
│                                                        │
│ Customer Since: Jan 2024                               │
│ Total Orders: 15                                       │
│ Previous Returns: 1 (6.7% return rate)                 │
│                                                        │
│ [View Customer Profile]                                │
└────────────────────────────────────────────────────────┘
```

### Items Being Returned
```
┌─── Return Items ───────────────────────────────────────┐
│                                                        │
│ ┌────────────────────────────────────────────────────┐│
│ │ [Image] Wireless Headphones          Qty: 1       ││
│ │         Original Price: $149.99                    ││
│ │         Refund Amount: $149.99                     ││
│ │         Reason: Defective                          ││
│ │         Condition: Opened, used                    ││
│ │         [View Photos] [Accept] [Reject]            ││
│ ├────────────────────────────────────────────────────┤│
│ │ [Image] USB Cable                    Qty: 1       ││
│ │         Original Price: $19.99                     ││
│ │         Refund Amount: $19.99                      ││
│ │         Reason: Not needed                         ││
│ │         Condition: Unopened                        ││
│ │         [Accept] [Reject]                          ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ Subtotal:        $169.98                               │
│ Shipping Refund: $12.99 (Optional ☐)                   │
│ Restocking Fee:  -$8.50 (5% ☑)                         │
│ ─────────────────────────                              │
│ Total Refund:    $174.47                               │
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Return Reason & Notes
```
┌─── Return Reason ──────────────────────────────────────┐
│                                                        │
│ Primary Reason: Defective Product                      │
│                                                        │
│ Customer Description:                                  │
│ "The left speaker stopped working after 2 days of     │
│  use. Tried resetting but issue persists."            │
│                                                        │
│ Photos Provided: (3)                                   │
│ [Thumbnail] [Thumbnail] [Thumbnail]                    │
│                                                        │
│ Customer Preference: Refund to original payment        │
│                                                        │
└────────────────────────────────────────────────────────┘

┌─── Internal Notes ─────────────────────────────────────┐
│                                                        │
│ [Add internal note...]                                 │
│                                                        │
│ History:                                               │
│ • Return approved by Sarah M. - Nov 19, 3:15 PM       │
│   "Defect confirmed, approve full refund"             │
│                                                        │
│ • Return label generated - Nov 19, 3:16 PM            │
│   Carrier: USPS, Tracking: 9400...                    │
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Actions Panel
```
┌─── Actions ────────────────────────────────────────────┐
│                                                        │
│ Return Status                                          │
│ [Mark as Received]                                     │
│ [Mark as Inspected]                                    │
│ [Complete Return]                                      │
│                                                        │
│ Refund Options                                         │
│ ○ Refund to Original Payment ($174.47)                │
│ ○ Store Credit ($174.47 + 10% bonus)                  │
│ ○ Exchange for Different Item                         │
│                                                        │
│ [Process Refund]                                       │
│                                                        │
│ Documents                                              │
│ [Print RMA Label]                                      │
│ [Print Return Receipt]                                 │
│ [Email Customer]                                       │
│                                                        │
│ Other Actions                                          │
│ [Reject Return]                                        │
│ [Escalate to Manager]                                  │
│ [Contact Customer]                                     │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Return Processing Workflows

### Workflow 1: Approve Return Request
1. Return request appears in "Pending" tab
2. Admin reviews return details
3. Checks return eligibility (within window, valid reason)
4. Clicks "Approve Return"
5. System generates RMA number
6. Return shipping label created
7. Email sent to customer with label
8. Status updates to "Approved"

### Workflow 2: Process Received Return
1. Warehouse scans RMA when package arrives
2. Status auto-updates to "Received"
3. Admin opens return detail
4. Reviews item condition
5. Compares with customer description
6. Marks as "Inspected"
7. Approves or adjusts refund amount
8. Clicks "Process Refund"
9. Refund sent to payment gateway
10. Status updates to "Completed"
11. Customer receives refund confirmation

### Workflow 3: Reject Return
1. Admin reviews return request
2. Finds return outside policy window
3. Clicks "Reject Return"
4. Modal asks for rejection reason
5. Admin selects reason and adds notes
6. Confirmation sent to customer
7. Status updates to "Rejected"
8. Optional: Offer alternative (discount code)

---

## Bulk Return Actions

When multiple returns selected:
- Approve Selected Returns
- Generate Return Labels
- Mark as Received
- Process Refunds
- Export Return Data
- Send Email Updates

---

## Return Analytics

### Returns Dashboard
```
┌─── Return Analytics ───────────────────────────────────┐
│                                                        │
│ Return Rate: 4.2% (Target: <5%)                        │
│ Avg Return Processing Time: 3.5 days                   │
│ Refund Amount (MTD): $12,345                           │
│                                                        │
│ Top Return Reasons (This Month):                       │
│ ┌──────────────────────────────────────────┐           │
│ │ 1. Not as Described       32%            │           │
│ │ 2. Defective Product      28%            │           │
│ │ 3. Wrong Size/Color       18%            │           │
│ │ 4. Changed Mind           15%            │           │
│ │ 5. Other                   7%            │           │
│ └──────────────────────────────────────────┘           │
│                                                        │
│ Products with Highest Return Rates:                    │
│ • Product A - 12% return rate (45 returns)            │
│ • Product B - 9% return rate (23 returns)             │
│ • Product C - 7% return rate (18 returns)             │
│                                                        │
│ [View Full Report →]                                   │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Filter Options

### Return Filters
- Status (Pending, Approved, In Transit, etc.)
- Date Range
- Return Reason
- Refund Amount Range
- Customer Type (B2C, B2B)
- Product Category
- Return Method (Mail, In-store)
- Restocking Fee Applied
- Defective vs Non-Defective

---

## Business Rules

- Return window: 30 days from delivery (configurable)
- Restocking fee: 0-25% (configurable by category)
- Defective items: No restocking fee
- Original shipping: Not refunded unless defective
- Return shipping: Customer pays unless defective
- Refund processing: 5-7 business days
- Store credit bonus: 10% extra value
- Exchange priority over refund

---

## Business Rules Applied
- BR-OL-005: Return and refund management
- Return policies enforced automatically
- Refund routing to original payment
- Inventory updates on return completion
- Customer notification at each step
- Fraud detection for excessive returns

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial comprehensive screen design |
