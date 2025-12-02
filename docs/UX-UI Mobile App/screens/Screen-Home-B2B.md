# Home Screen (B2B User)

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-HOME-003
- **Primary Use Case(s)**: UC-001 (Browse Product Catalog), UC-012 (B2B Account Creation), UC-013 (B2B Purchase Order Creation)
- **Business Requirements**: BR-PC-001 to BR-PC-006, BR-PM-005, BR-CS-005, BR-CA-003
- **User Types**: B2B User (Authorized Buyer, Approver)
- **Access Level**: Authenticated, B2B Role

## Screen Purpose
Specialized home screen for B2B users featuring bulk ordering capabilities, contract pricing, approval workflows, purchase order management, and business-focused analytics. Streamlines business purchasing with quick access to frequently ordered products and pending approvals.

## User Stories
- As a B2B buyer, I want to see my company's contract products so that I can order at negotiated prices
- As an authorized buyer, I want to quickly create bulk orders so that I can efficiently purchase inventory
- As an approver, I want to see pending approvals so that I can review and authorize purchases
- As a B2B user, I want to track my company's orders so that I can manage deliveries
- As a buyer, I want to access saved purchase order templates so that I can reorder quickly

## Screen Layout Structure

### Header
- **Company Name**: "[Company Name]" with company logo
- **Account Selector**: Dropdown (if user manages multiple B2B accounts)
- **Role Badge**: "Buyer" | "Approver" | "Admin"
- **Notification Bell**: With badge count (approval requests, order updates)
- **Cart Icon**: With item count and pending PO indicator

### Main Content Area
**Approval Queue Alert** (if pending approvals):
- Urgent banner showing pending approval count
- "You have X purchase orders awaiting your approval"
- "Review Now" CTA button
- Red badge indicator for urgent/overdue items

**Account Summary Card**:
- Current month spending vs. budget
- Credit limit and available credit
- Outstanding invoices count
- "View Account Details" link

**Quick Actions Grid**:
- Grid of B2B-specific action buttons (6 items):
  - Create Purchase Order
  - Bulk Order Entry
  - Approval Queue
  - Invoice History
  - Repeat Last Order
  - Contract Catalog

**Search Bar**:
- "Search contract catalog by SKU or product name"
- SKU quick-entry mode toggle
- Barcode scanner icon
- Advanced search (specs, categories)

**Pending Purchase Orders**:
- List of POs in draft or pending approval status
- PO number, total, status, created date
- Quick actions: Edit, Submit, Delete
- "View All POs" link

**Contract Products Section**:
- "Your Contract Items" header
- Horizontal carousel of contracted products
- Special pricing badge
- Bulk order quick entry
- Stock availability indicator

**Frequently Ordered**:
- Products ordered regularly by this account
- Smart reorder suggestions based on order history
- One-click bulk order entry
- "Last ordered [date]" context

**Recent Purchase Orders**:
- Last 5 completed purchase orders
- PO number, date, total, delivery status
- Quick reorder button
- "View All Orders" link

**Budget Tracking Widget**:
- Monthly/Quarterly spending chart
- Budget allocation by category
- Spending trends
- "View Detailed Report" link

**Volume Deals Section**:
- Products with tiered pricing discounts
- Visual tier indicator
- "Order X more to unlock Y% discount"
- Countdown for limited offers

**New Products in Catalog**:
- Recently added contract products
- Grid layout
- "New" badges
- Contract price display

**Invoices Requiring Action**:
- Overdue or pending payment invoices
- Invoice number, amount, due date
- "Pay Now" or "Schedule Payment" CTAs
- "View All Invoices" link

### Footer/Bottom Navigation
- **Tab Bar** (5 items):
  - Home (selected)
  - Catalog (contract products)
  - Orders (POs)
  - Approvals (if approver role)
  - Account

## Components Hierarchy
```
HomeScreen (B2B)
├── Header Component
│   ├── Company Name and Logo
│   ├── Account Selector Dropdown
│   ├── Role Badge
│   ├── Notification Bell with Badge
│   └── Cart Icon with Badge
├── Main Content (Scrollable)
│   ├── Approval Queue Alert Banner
│   │   ├── Alert Icon
│   │   ├── Pending Count
│   │   ├── Alert Message
│   │   └── Review Now Button
│   ├── Account Summary Card
│   │   ├── Spending Progress Bar
│   │   ├── Credit Available Display
│   │   ├── Outstanding Invoices Count
│   │   └── View Details Link
│   ├── Quick Actions Grid
│   │   └── Quick Action Button (repeated)
│   │       ├── Icon
│   │       └── Label
│   ├── Search Bar Component
│   │   ├── Search Input
│   │   ├── SKU Mode Toggle
│   │   ├── Barcode Scanner Button
│   │   └── Advanced Search Link
│   ├── Pending POs Section
│   │   ├── Section Header
│   │   └── PO Card (repeated)
│   │       ├── PO Number
│   │       ├── Total Amount
│   │       ├── Status Badge
│   │       ├── Created Date
│   │       └── Action Buttons
│   ├── Contract Products Carousel
│   │   ├── Section Header
│   │   └── Product Card with Contract Badge (repeated)
│   │       ├── Product Image
│   │       ├── Product Name & SKU
│   │       ├── Contract Price
│   │       ├── Stock Status
│   │       └── Bulk Order Entry
│   ├── Frequently Ordered Carousel
│   │   ├── Section Header
│   │   └── Product Card with Reorder Data (repeated)
│   │       ├── Product Image
│   │       ├── Product Name
│   │       ├── Last Ordered Info
│   │       ├── Suggested Quantity
│   │       └── Quick Reorder Button
│   ├── Recent POs List
│   │   ├── Section Header
│   │   └── PO List Item (repeated)
│   │       ├── PO Number
│   │       ├── Date
│   │       ├── Total
│   │       ├── Status
│   │       └── Reorder Button
│   ├── Budget Tracking Widget
│   │   ├── Chart Component
│   │   ├── Budget Metrics
│   │   └── View Report Link
│   ├── Volume Deals Section
│   │   ├── Section Header
│   │   └── Deal Card (repeated)
│   │       ├── Product Info
│   │       ├── Tier Pricing Display
│   │       ├── Progress to Next Tier
│   │       └── Add to Cart Button
│   ├── New Products Grid
│   │   ├── Section Header
│   │   └── Product Card with New Badge (repeated)
│   └── Invoices Requiring Action
│       ├── Section Header
│       └── Invoice Card (repeated)
│           ├── Invoice Number
│           ├── Amount
│           ├── Due Date
│           └── Payment CTA
└── Bottom Navigation Bar
    ├── Home Tab (Active)
    ├── Catalog Tab
    ├── Orders Tab
    ├── Approvals Tab (conditional)
    └── Account Tab
```

## Screen States

### Default State
- Company name and account displayed
- Role badge visible
- Approval queue alert shown if applicable
- All B2B sections loaded with relevant data
- Quick actions enabled based on role permissions
- Contract products and frequently ordered items displayed

### Loading State
- Skeleton screens for account summary
- Loading indicators for PO lists
- Placeholder for contract products
- Quick actions visible but loading permissions
- Progressive loading (critical data first)

### Empty State
- No pending approvals: Hide approval banner
- No pending POs: Show "Create your first PO" prompt
- No contract products: Show contact admin message
- No previous orders: Hide frequently ordered section
- First-time B2B user: Show onboarding tips

### Error State
- Account data unavailable: Show cached data with warning
- Approval queue error: Display count with retry option
- Contract pricing failure: Show standard pricing with notice
- Network error: Banner with offline mode options

### Success State (After Action)
- PO submitted: Confirmation toast with PO number
- Approval completed: Success message, update queue
- Bulk order added: Cart summary with review option
- Invoice paid: Confirmation with receipt

## Interactive Elements

| Element | Type | Action | Destination/Result |
|---------|------|--------|-------------------|
| Company Name | Text/Button | Tap | Show account selector or account details |
| Account Selector | Dropdown | Tap | Switch between managed B2B accounts |
| Role Badge | Badge | Tap | Show role permissions info |
| Notification Bell | Icon Button | Tap | Navigate to Notifications Screen |
| Review Now (Approval) | Button | Tap | Navigate to Approval Queue Screen |
| View Account Details | Link | Tap | Navigate to B2B Account Management Screen |
| Quick Action Button | Button | Tap | Navigate to respective screen |
| Search Bar | Input | Tap | Navigate to Contract Catalog Search |
| SKU Mode Toggle | Toggle | Tap | Enable rapid SKU entry mode |
| Barcode Scanner | Icon Button | Tap | Open barcode scanner |
| PO Card | Card | Tap | Navigate to Purchase Order Detail |
| Edit PO | Button | Tap | Navigate to PO Edit Screen |
| Submit PO | Button | Tap | Submit for approval, show confirmation |
| Contract Product Card | Card | Tap | Navigate to Product Detail (B2B view) |
| Bulk Order Entry | Button | Tap | Open bulk quantity input modal |
| Reorder Button | Button | Tap | Add to cart/create draft PO |
| View Report Link | Link | Tap | Navigate to Budget Analytics Screen |
| Volume Deal Card | Card | Tap | Navigate to Product Detail |
| Invoice Card | Card | Tap | Navigate to Invoice Detail Screen |
| Pay Now | Button | Tap | Navigate to Payment Screen |
| Pull Down | Gesture | Pull-to-refresh | Reload all B2B data |
| Bottom Nav Item | Tab Button | Tap | Navigate to respective screen |

## Data Requirements

### Data to Display
- Company name, logo, account number
- User role and permissions
- Pending approval count
- Account spending vs. budget
- Credit limit and available credit
- Outstanding invoices count and amounts
- Pending purchase orders
- Contract products with special pricing
- Frequently ordered products and order history
- Recent completed purchase orders
- Budget tracking data
- Volume tier pricing
- New contract products
- Invoices requiring action

### Data to Collect
- Screen view analytics
- Quick action usage
- Approval actions taken
- PO creation and submission
- Bulk order entries
- Search queries (SKU vs. product name)
- Budget threshold alerts viewed
- Reorder frequency

### Data Validation Rules
- User must have B2B account association
- Role permissions enforce available actions
- Credit limit checks before PO submission
- Budget warnings if threshold exceeded
- Contract pricing valid for user's company
- PO approval workflow rules enforced

## Navigation

### Entry Points
- B2B user login from Login Screen
- Tab bar "Home" from any screen
- Account switching
- Deep link from approval email
- Push notification (approval request)

### Exit Points
- Create PO → Purchase Order Creation Screen
- Approval Queue → Approval Queue Screen
- Contract Catalog → Contract Product Listing Screen
- Invoice → Invoice Detail Screen
- Product card → Product Detail Screen (B2B)
- Account Details → B2B Account Management Screen
- Budget Report → Analytics Screen
- Bottom nav tabs → Respective screens

### Navigation Patterns
- Bottom tab navigation with B2B-specific tabs
- Pull-to-refresh updates all business data
- Role-based tab visibility (Approvals tab for approvers)
- Account switching without re-authentication
- Deep linking for approval workflows

## Responsive Behavior (for Mobile App)

### Mobile (<576px - Small Phones)
- Single column layout
- Quick actions: 2x3 grid
- Compact account summary
- PO cards full width
- Contract products carousel: 1.5 visible

### Tablet (576px-992px)
- Two-column layout for some sections
- Quick actions: 3x2 grid or single row
- Expanded account summary with more details
- Side-by-side PO management
- Contract products: 2.5-3 visible

## Platform-Specific Considerations

### Mobile App Specific
- **Pull-to-refresh**: Updates approval queue, orders, invoices
- **Push notifications**: Approval requests, PO status, invoice due
- **Haptic feedback**: On approval actions, PO submission
- **Biometric auth**: For approval actions above threshold
- **Offline mode**: View cached POs and contract products
- **Background sync**: Update order and approval status
- **Quick actions (3D Touch)**: Create PO, View Approvals
- **App badges**: Show pending approval count
- **Barcode scanner**: Quick SKU entry for bulk orders
- **Dark mode**: Professional theme suitable for business

## Business Logic Required

### Credit Limit Enforcement
- **Question**: What happens when a PO exceeds available credit?
  - Allow submission with approval override?
  - Block submission until credit available?
  - Require finance team approval?
  - Partial order option?

### Approval Workflow Rules
- **Question**: What determines approval requirements?
  - Dollar amount thresholds?
  - Product categories requiring approval?
  - First-time vendors?
  - User role hierarchy?

### Contract Pricing Expiration
- **Question**: How are expired contract prices handled?
  - Automatic rollover to standard pricing?
  - Notification to renew contract?
  - Prevent ordering until renewal?
  - Grace period?

### Multi-Account Behavior
- **Question**: If user manages multiple B2B accounts:
  - Separate carts per account?
  - Can items be transferred between accounts?
  - Credit limits apply separately?
  - How are invoices distinguished?

## Accessibility Requirements
- **Screen reader announcements**:
  - "B2B Home. [Company Name]. You are logged in as [Role]."
  - "You have X purchase orders awaiting approval"
  - "Account spending: $X of $Y budget, Z% used"
  - "Contract product: [Name], special price $X"
- **Keyboard navigation**: Full support for external keyboards
- **Focus management**: Logical order through B2B sections
- **Color contrast**: WCAG 2.1 AA for all text and charts
- **Touch targets**: Minimum 44x44pt, especially for approval buttons
- **Dynamic type**: All text scales appropriately

## Performance Considerations
- **Load time targets**: <2.5 seconds for initial B2B data
- **Real-time updates**: Approval queue updates via WebSocket
- **Data caching**:
  - Contract products: 4-hour cache
  - Account summary: Real-time with 1-min cache
  - Pending POs: Real-time
  - Budget data: 15-min cache
- **Background refresh**: Update when app returns to foreground
- **Image optimization**: Product thumbnails optimized for carousels
- **Lazy loading**: Below-fold sections load on scroll

## Related Screens
- [B2B Approval Queue Screen](Screen-B2B-Approval-Queue.md) - Approval management
- [Purchase Order Creation Screen](Screen-B2B-Bulk-Order.md) - Create PO
- [B2B Account Management Screen](Screen-B2B-Account-Switcher.md) - Account switching
- [Contract Catalog Screen](Screen-Product-Listing.md) - Contract products
- [Invoice Detail Screen](Screen-Order-Detail.md) - Invoice management
- [Budget Analytics Screen](Screen-Account-Settings.md) - Spending reports
- [Product Detail Screen](Screen-Product-Detail.md) - B2B product view
- [Login Screen](Screen-Login.md) - B2B authentication

## Design Notes
- **Role-Based UI**:
  - Buyers: Focus on ordering, contract products
  - Approvers: Prominent approval queue
  - Admins: Additional budget and analytics access
- **Approval Urgency**:
  - Color-code by age: <24h (green), 24-48h (yellow), >48h (red)
  - Push notifications for urgent approvals
  - In-app badges for overdue approvals
- **Budget Warnings**:
  - Yellow warning at 80% budget
  - Red alert at 90% budget
  - Require confirmation at 95%
  - Block at 100% (unless override permission)
- **Contract Pricing Indicators**:
  - Clear "Contract Price" badge
  - Show savings vs. standard pricing
  - Volume tier visualization
  - Contract expiration warnings
- **Quick Reorder Intelligence**:
  - Suggest quantities based on order frequency
  - Predict reorder timing
  - Highlight price changes since last order
- **Offline Capability**:
  - View cached contract catalog
  - Draft POs offline, sync when online
  - View past orders and invoices
  - Queue approval actions for sync

## Wireframe Reference
- Mobile App Wireframes, Section 2.3: Home Screen (B2B User)
- B2B User Flows: Purchase Order Creation, Approval Workflow
- Component Library: Approval Queue Banner, Contract Product Card, Budget Widget
