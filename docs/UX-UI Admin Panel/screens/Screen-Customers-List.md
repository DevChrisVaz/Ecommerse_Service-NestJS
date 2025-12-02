# Admin Panel Screen: Customers List

## Screen Information
- **Screen ID**: ADMIN-CUST-001
- **Screen Name**: Customers List
- **Related Use Case**: UC-006, UC-009, UC-012 (Customer Management)
- **User Role**: Administrator, Store Manager, Customer Service
- **Access Level**: Requires customer management permissions
- **Navigation Path**: Dashboard → Customers

---

## Screen Purpose

Centralized customer database management for:
- Viewing all customers (B2C and B2B)
- Searching and filtering customer records
- Managing customer segments and tags
- Tracking customer lifetime value and metrics
- Bulk customer operations
- Exporting customer data
- Managing tax exemptions and special status

---

## Screen Layout

### Overall Structure
```
┌──────────────────────────────────────────────────────────────────┐
│ Sidebar  │  Customers                            [+ Add Customer] │
│          │                                                        │
│          │  Metrics Row                                           │
│          │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐         │
│          │  │Total   │ │New     │ │Active  │ │Avg LTV │         │
│          │  │Customers│ │(30d)   │ │Buyers  │ │        │         │
│          │  └────────┘ └────────┘ └────────┘ └────────┘         │
│          │                                                        │
│          │  Segment Tabs                                          │
│          │  [All] [B2C] [B2B] [VIP] [First-time] [Returning]     │
│          │                                                        │
│          │  Filters & Search                                      │
│          │  [Search...] [Segment] [Filter] [Export]              │
│          │                                                        │
│          │  Customers Table                                       │
│          │  ┌──────────────────────────────────────────────────┐ │
│          │  │ ☐ │ Customer │ Email │ Orders │ Total │ Status ││ │
│          │  └──────────────────────────────────────────────────┘ │
│          │                                                        │
│          │  Pagination                                            │
└──────────────────────────────────────────────────────────────────┘
```

---

## Metrics Cards Row

**Container**: Grid (4 columns), 16px gap

### Card 1: Total Customers
- **Value**: 12,456
- **Change**: +234 from last month (+1.9%)
- **Icon**: Users (blue gradient)
- **Click**: Shows all customers

### Card 2: New Customers (30 Days)
- **Value**: 234
- **Trend**: Up 12% from previous period
- **Icon**: User-plus (green gradient)
- **Click**: Filters to new customers

### Card 3: Active Buyers
- **Value**: 3,892
- **Percentage**: 31.2% of total
- **Icon**: Shopping bag (purple gradient)
- **Definition**: Purchased in last 90 days

### Card 4: Average LTV
- **Value**: $1,234
- **Change**: +$89 from last quarter
- **Icon**: Dollar sign (orange gradient)
- **Definition**: Customer Lifetime Value

---

## Segment Tabs

**Tab Bar Specifications**:
- Background: White
- Border bottom: 1px solid #E2E8F0
- Padding: 0 24px
- Height: 48px

**Tab Items**:
```
[All (12,456)] [B2C (11,234)] [B2B (1,222)] [VIP (345)] [First-time (2,456)] [Returning (10,000)]
```

**Tab States**:
- **Default**: Color #64748B
- **Hover**: Color #3B82F6
- **Active**: Color #3B82F6, Border bottom 2px, Font weight 600
- **Badge**: Count in parentheses

**Segment Definitions**:
- **All**: All customer records
- **B2C**: Individual consumers
- **B2B**: Business accounts
- **VIP**: Customers with >$5,000 lifetime spend
- **First-time**: Only 1 order
- **Returning**: 2+ orders

---

## Filters & Actions Bar

**Search Input** (Left):
- Width: 400px
- Placeholder: "Search by name, email, phone, company..."
- Debounced: 300ms
- Searches: Name, email, phone, company name, customer ID

**Action Buttons** (Right):
- **Segment Dropdown**: Quick segment assignment
- **Filters**: Opens filter drawer
- **Export**: CSV, Excel export options
- **Add Customer**: Primary action button

---

## Data Table

### Table Columns

**1. Checkbox Column** (48px)
- Select all header checkbox
- Individual row checkboxes
- Shift+click for range selection

**2. Customer Column** (280px)
```
[Avatar] John Doe
        john@email.com
        Customer #12345
```
- Avatar: 40x40px circle (initials if no photo)
- Primary: Customer name (clickable link)
- Secondary: Email address
- Tertiary: Customer ID (gray text)
- B2B badge if business account
- VIP badge if applicable

**3. Type Column** (100px)
- Badge display:
  - **B2C**: Blue badge "Individual"
  - **B2B**: Purple badge "Business"
  - **Guest**: Gray badge "Guest" (if guest checkout)

**4. Location Column** (150px)
```
New York, NY
United States
```
- Primary: City, State
- Secondary: Country
- Shows primary address

**5. Orders Column** (80px)
```
15
```
- Total order count
- Right aligned
- Sortable
- Click: Shows customer orders

**6. Total Spent Column** (120px)
```
$3,456.78
```
- Lifetime value
- Format: $X,XXX.XX
- Font weight: 600
- Right aligned
- Sortable
- Color coded:
  - High value (>$5,000): Green
  - Medium value ($1,000-$5,000): Default
  - Low value (<$1,000): Gray

**7. Last Order Column** (140px)
```
Nov 15, 2025
3 days ago
```
- Primary: Date
- Secondary: Relative time
- Sortable
- Blank if no orders

**8. Status Column** (100px)
- Badge display:
  - **Active**: Green (#D1FAE5 bg, #065F46 text)
  - **Inactive**: Gray (#F3F4F6 bg, #374151 text)
  - **Blocked**: Red (#FEE2E2 bg, #991B1B text)
  - **Suspended**: Orange (#FEF3C7 bg, #92400E text)

**9. Tags Column** (150px)
```
#VIP #Wholesale
```
- Displays up to 2 tags
- Hover: Shows all tags
- Click tag: Filter by tag

**10. Actions Column** (80px)
- **View**: Eye icon → Customer detail page
- **Email**: Envelope icon → Compose email
- **More**: Three dots → Context menu
  - Edit customer
  - View orders
  - Add note
  - Change status
  - Add to segment
  - Delete customer

---

## Bulk Actions Toolbar

**Appears when**: 1+ customers selected

**Toolbar Design**:
```
☑ 24 selected  [Actions ▼]  [Email] [Segment] [Export]  [Deselect All]
```

**Bulk Action Menu**:
- Add to Segment
- Remove from Segment
- Add Tags
- Remove Tags
- Change Status → (Active, Inactive, Blocked)
- Email Selected Customers
- Export Selected
- Merge Duplicates
- ───────────────
- Delete Selected (red)

**Segment Assignment Modal**:
```
┌─── Assign to Segment ──────────────────────────────────┐
│                                                        │
│ Select Segment(s)                                      │
│ ☑ VIP Customers                                        │
│ ☐ Email Subscribers                                   │
│ ☐ Wholesale Buyers                                    │
│ ☐ High-Value Customers                                │
│                                                        │
│ [Create New Segment]                                   │
│                                                        │
│ ───────────────────────────────────────────────────   │
│ [Cancel]                    [Assign to 24 Customers]   │
└────────────────────────────────────────────────────────┘
```

---

## Filter Drawer

**Drawer Width**: 320px, slides from right

**Filter Sections**:

### 1. Customer Type
- ☐ B2C (Individual)
- ☐ B2B (Business)
- ☐ Guest Accounts

### 2. Account Status
- ☐ Active
- ☐ Inactive
- ☐ Blocked
- ☐ Suspended

### 3. Order Activity
- ☐ Has Orders
- ☐ No Orders (never purchased)
- ☐ Active (ordered in last 90 days)
- ☐ Inactive (no order in 90+ days)

### 4. Order Count Range
```
From [0] To [100]
```

### 5. Lifetime Spend Range
```
From $ [0] To $ [10,000]
```
- Dual range slider
- Manual input option

### 6. Registration Date
- Date range picker
- Quick options:
  - Last 7 days
  - Last 30 days
  - Last 90 days
  - This year
  - Custom range

### 7. Location
- Country dropdown (multi-select)
- State/Province (for selected countries)
- City (text input)

### 8. Customer Segments
- Checkbox list of all segments
- ☐ VIP Customers
- ☐ Email Subscribers
- ☐ Wholesale Buyers
- etc.

### 9. Tags
- Multi-select tag picker
- Create new tag option

### 10. Tax Status
- ☐ Tax Exempt
- ☐ Has Valid Certificate
- ☐ Certificate Expiring Soon

### 11. Email Marketing
- ☐ Subscribed
- ☐ Unsubscribed
- ☐ Bounced

**Drawer Footer**:
```
[Clear All Filters]  [Apply Filters (245)]
```

---

## Customer Quick View Modal

**Trigger**: Click customer name or "View" icon

**Modal Design**:
- Width: 800px
- Height: 90vh
- Position: Center overlay
- Backdrop: Semi-transparent

**Modal Header**:
```
[← Back] John Doe (#12345)          [Edit] [Email] [× Close]
```

**Modal Content**:

### Overview Section
```
┌─── Customer Overview ──────────────────────────────────┐
│                                                        │
│ [Avatar]  John Doe                           [VIP]    │
│           john@email.com                               │
│           +1 (555) 123-4567                            │
│           Customer since: Jan 15, 2024                 │
│                                                        │
│ Total Orders:      15                                  │
│ Total Spent:       $3,456.78                           │
│ Avg Order Value:   $230.45                             │
│ Last Order:        Nov 15, 2025 (3 days ago)           │
│                                                        │
│ [View Full Profile →]                                  │
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Recent Orders
```
┌─── Recent Orders ──────────────────────────────────────┐
│                                                        │
│ Order #      Date           Amount      Status        │
│ ─────────────────────────────────────────────────────  │
│ #ORD-5678    Nov 15, 2025   $234.56    Delivered     │
│ #ORD-5432    Oct 22, 2025   $189.99    Delivered     │
│ #ORD-5123    Sep 10, 2025   $345.67    Delivered     │
│                                                        │
│ [View All Orders →]                                    │
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Contact Information
```
┌─── Contact Information ────────────────────────────────┐
│                                                        │
│ Email:    john@email.com              ✓ Verified      │
│ Phone:    +1 (555) 123-4567          ✓ Verified      │
│                                                        │
│ Primary Address:                                       │
│ 123 Main Street, Apt 4B                                │
│ New York, NY 10001                                     │
│ United States                                          │
│                                                        │
│ [Edit Contact Info]                                    │
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Tags & Segments
```
┌─── Tags & Segments ────────────────────────────────────┐
│                                                        │
│ Segments: VIP Customers, Email Subscribers             │
│ Tags:     #wholesale #bulk-buyer #loyal                │
│                                                        │
│ [Manage Tags & Segments]                               │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Interaction Flows

### Flow 1: Search Customer
1. User types "john" in search
2. Debounce 300ms
3. System searches name, email, company
4. Table updates with results
5. Shows "Showing 12 results for 'john'"
6. User clears search
7. Table returns to full list

### Flow 2: Filter by Segment and Value
1. User clicks "Filters" button
2. Filter drawer slides in
3. User selects:
   - Segment: VIP Customers
   - Lifetime Spend: $5,000+
4. User clicks "Apply Filters"
5. Table updates showing 123 results
6. Filter chips appear above table
7. User can remove individual filters

### Flow 3: Bulk Email Customers
1. User filters to "VIP Customers"
2. User clicks "Select All" (123 customers)
3. Bulk toolbar appears
4. User clicks "Email" button
5. Email composer opens:
   - Recipients: 123 VIP Customers
   - Template selector
   - Subject and body
6. User composes message
7. User sends email
8. Success: "Email sent to 123 customers"
9. Email logged in each customer record

### Flow 4: Add Customer to Segment
1. User finds customer
2. User clicks More (⋮) → "Add to Segment"
3. Segment selector appears
4. User selects "Wholesale Buyers"
5. Customer added to segment
6. Badge updates in table
7. Success toast notification

### Flow 5: Export Customer Data
1. User applies filters (Active B2B customers)
2. Results: 456 customers
3. User clicks "Export"
4. Export dialog appears:
   - Format: CSV, Excel
   - Columns to include (checkboxes)
   - All vs. Current view
5. User selects options
6. User clicks "Export"
7. File downloads
8. Contains filtered customers only

---

## Customer Segments Management

**Access**: Click "Segment" dropdown in toolbar

**Segment Manager Modal**:
```
┌─── Customer Segments ──────────────────────────────────┐
│                                                        │
│ [+ Create New Segment]                                 │
│                                                        │
│ ┌────────────────────────────────────────────────────┐│
│ │ VIP Customers                        [Edit] [⋮]    ││
│ │ 345 customers                                      ││
│ │ Criteria: Lifetime spend > $5,000                  ││
│ │ Auto-update: Yes                                   ││
│ ├────────────────────────────────────────────────────┤│
│ │ Email Subscribers                    [Edit] [⋮]    ││
│ │ 8,234 customers                                    ││
│ │ Criteria: Marketing opt-in = Yes                   ││
│ │ Auto-update: Yes                                   ││
│ ├────────────────────────────────────────────────────┤│
│ │ Wholesale Buyers                     [Edit] [⋮]    ││
│ │ 234 customers                                      ││
│ │ Criteria: Account type = B2B                       ││
│ │ Auto-update: Yes                                   ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
└────────────────────────────────────────────────────────┘
```

**Create Segment**:
```
┌─── Create Customer Segment ────────────────────────────┐
│                                                        │
│ Segment Name *                                         │
│ [High-Value Customers                               ]  │
│                                                        │
│ Description                                            │
│ [Customers who have spent over $2,500               ]  │
│                                                        │
│ Segment Criteria                                       │
│ ○ Manual (add customers individually)                 │
│ ○ Automatic (based on rules)                          │
│                                                        │
│ [For Automatic selected:]                              │
│                                                        │
│ Rules:                                                 │
│ ┌────────────────────────────────────────────────────┐│
│ │ [Lifetime Spend ▼] [Greater than ▼] [$ 2500]  [×] ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ AND/OR [+ Add Rule]                                    │
│                                                        │
│ Preview: 456 customers match these criteria            │
│                                                        │
│ ☑ Auto-update when customers match/unmatch            │
│                                                        │
│ ───────────────────────────────────────────────────   │
│ [Cancel]                           [Create Segment]    │
└────────────────────────────────────────────────────────┘
```

---

## Empty States

### No Customers
```
┌─────────────────────────────┐
│      [Users Icon]           │
│                             │
│    No customers yet         │
│                             │
│  Customers will appear here │
│   when they create accounts │
│    or make purchases        │
│                             │
│   [Import Customers]        │
│                             │
└─────────────────────────────┘
```

### No Search Results
```
┌─────────────────────────────┐
│      [Search Icon]          │
│                             │
│ No customers found for      │
│     "john@example.com"      │
│                             │
│   Try adjusting your        │
│    search criteria          │
│                             │
│    [Clear Search]           │
│                             │
└─────────────────────────────┘
```

---

## Advanced Features

### Duplicate Detection
```
⚠ Potential Duplicate Detected
John Doe (john@email.com) and John D. (john.doe@email.com)
appear to be the same customer.

[Review] [Merge Customers] [Ignore]
```

### Customer Merge Tool
```
┌─── Merge Customers ────────────────────────────────────┐
│                                                        │
│ Primary Customer (will be kept)                        │
│ ○ John Doe - john@email.com - 15 orders               │
│ ○ John D. - john.doe@email.com - 3 orders             │
│                                                        │
│ Merge Strategy                                         │
│ ☑ Combine order history                                │
│ ☑ Keep highest lifetime value                          │
│ ☑ Merge email subscription status                      │
│ ☑ Combine all tags and segments                        │
│                                                        │
│ Preview After Merge:                                   │
│ Name: John Doe                                         │
│ Email: john@email.com                                  │
│ Orders: 18 (15 + 3)                                    │
│ Total Spent: $4,123.45                                 │
│                                                        │
│ ⚠ This action cannot be undone                         │
│                                                        │
│ ───────────────────────────────────────────────────   │
│ [Cancel]                              [Merge Customers]│
└────────────────────────────────────────────────────────┘
```

### Import Customers
```
┌─── Import Customers ───────────────────────────────────┐
│                                                        │
│ Upload CSV File                                        │
│ [Choose File] or drag and drop                         │
│                                                        │
│ [Download Template CSV]                                │
│                                                        │
│ Required Columns:                                      │
│ • Email (required, unique)                             │
│ • First Name                                           │
│ • Last Name                                            │
│                                                        │
│ Optional Columns:                                      │
│ • Phone, Company, Address fields, Tags, etc.           │
│                                                        │
│ Import Options                                         │
│ ○ Create new customers only                           │
│ ○ Update existing, create new                         │
│ ○ Update existing only (skip new)                     │
│                                                        │
│ ☑ Send welcome email to new customers                  │
│                                                        │
│ ───────────────────────────────────────────────────   │
│ [Cancel]                                  [Import]     │
└────────────────────────────────────────────────────────┘
```

---

## Performance & Accessibility

**Performance**:
- Initial load: <2 seconds
- Search: <1 second
- Filter: <800ms
- Virtual scrolling: 1000+ customers
- Export (10K customers): <15 seconds

**Accessibility**:
- Full keyboard navigation
- Screen reader support
- ARIA labels on all elements
- High contrast mode
- Focus indicators

---

## Business Rules

- Email addresses must be unique
- Phone numbers validated by country
- Cannot delete customer with orders (archive only)
- Merge requires confirmation
- Export limited to 50,000 customers per file
- Bulk operations max 1,000 customers
- Customer data retention per privacy laws

---

## Business Rules Applied

- BR-CA-001: Registered and guest accounts
- BR-CA-002: B2C and B2B distinction
- BR-CA-003: Account hierarchies (shown in detail)
- BR-CA-004: Multiple addresses (shown in detail)
- BR-CA-006: Order history access
- BR-CS-001 to BR-CS-005: Customer segmentation

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial comprehensive screen design |
