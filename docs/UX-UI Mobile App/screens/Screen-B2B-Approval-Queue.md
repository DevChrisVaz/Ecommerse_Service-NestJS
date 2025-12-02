# B2B Approval Queue Screen

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-B2B-004
- **Primary Use Case(s)**: UC-013 (B2B Purchase Order Creation - Approval Workflow)
- **Business Requirements**: BR-CA-002, BR-CA-003, BR-PM-005
- **User Types**: B2B Approval Manager
- **Access Level**: Authenticated (B2B Approver Role Required)

## Screen Purpose
Display pending purchase orders awaiting approval for B2B accounts. Allow authorized approvers to review, approve, or reject purchase orders created by buyers within their organization. Support bulk approval actions and detailed PO review before decision.

## User Stories
- As a B2B approver, I want to see all pending approvals so that I can manage my approval queue
- As an approval manager, I want to review PO details so that I can make informed approval decisions
- As a B2B approver, I want to approve/reject orders quickly so that I can process requests efficiently
- As an approval manager, I want to add comments to rejections so that buyers understand the reason
- As a B2B approver, I want to bulk approve multiple orders so that I can save time

## Screen Layout Structure

### Header
- **Back Button**: Return to B2B Dashboard
- **Title**: "Approval Queue" or "Pending Approvals (X)"
- **Filter Icon**: Filter by date, amount, buyer
- **Notification Badge**: Number of urgent/overdue approvals

### Main Content Area
**Summary Stats** (Top Cards):
- **Pending**: Count of pending approvals
- **Urgent**: Count of overdue/urgent approvals
- **Approved Today**: Count of today's approvals

**Filter/Sort Bar**:
- Filter chips (All, Urgent, High Value, My Team)
- Sort dropdown (Date, Amount, Buyer)
- Search bar (PO number, buyer name)

**Approval Request List**:
- Vertical scrollable list
- Individual approval request cards

**Approval Request Card** (per PO):
- **Header Section**:
  - PO number and date
  - Urgency badge (if urgent/overdue)
  - Buyer name and department
- **Summary Info**:
  - Number of items (X items)
  - Total PO value (large, bold)
  - Requested delivery date
  - Payment terms (NET 30, etc.)
- **Quick View**:
  - Top 2-3 items preview (collapsible for full list)
  - Item name, quantity, unit price
- **Action Buttons**:
  - "Review" button (secondary)
  - "Approve" button (primary, green)
  - "Reject" button (secondary, red)
- **Status Indicator**:
  - Time in queue (2 days ago, etc.)
  - Approval deadline (if applicable)

**Empty State** (if no pending):
- Checkmark illustration
- "No pending approvals"
- "All caught up!" message

### Footer/Bottom Bar
- **Bulk Actions** (when items selected):
  - Selection count display
  - "Approve Selected" button
  - "Reject Selected" button
  - "Clear Selection" link

## Components Hierarchy
```
B2BApprovalQueueScreen
├── Header Component
│   ├── Back Button
│   ├── Title with Count Badge
│   ├── Filter Icon
│   └── Notification Badge
├── Summary Stats Section
│   ├── Pending Count Card
│   ├── Urgent Count Card
│   └── Approved Today Card
├── Filter/Sort Bar
│   ├── Filter Chips (repeated)
│   ├── Sort Dropdown
│   └── Search Input
├── Scrollable Approval List
│   ├── Empty State Component (conditional)
│   │   ├── Empty Illustration
│   │   └── Empty Message
│   └── Approval Request Card (repeated)
│       ├── Header Section
│       │   ├── PO Number & Date
│       │   ├── Urgency Badge
│       │   └── Buyer Info (name, dept)
│       ├── Summary Info Section
│       │   ├── Item Count
│       │   ├── Total Value (prominent)
│       │   ├── Delivery Date
│       │   └── Payment Terms
│       ├── Items Preview (collapsible)
│       │   └── Item Row (repeated)
│       │       ├── Item Name
│       │       ├── Quantity
│       │       └── Unit Price
│       ├── Status Info
│       │   ├── Time in Queue
│       │   └── Deadline Indicator
│       ├── Action Buttons Section
│       │   ├── Review Button
│       │   ├── Approve Button
│       │   └── Reject Button
│       └── Selection Checkbox (edit mode)
└── Sticky Bottom Bar (conditional)
    ├── Selection Count
    ├── Approve Selected Button
    ├── Reject Selected Button
    └── Clear Selection Link
```

## Screen States

### Default State
- All pending approvals displayed
- Summary stats calculated and shown
- Filter set to "All"
- Sort by date (newest first)
- Action buttons enabled
- No items selected

### Loading State
- Skeleton cards for approval requests
- Loading indicators on summary stats
- Search/filter disabled during load
- Action buttons disabled

### Empty State
- Checkmark or empty inbox illustration
- "No pending approvals" message
- "All caught up!" encouragement
- Option to view approval history

### Error State
- Network error banner: "Unable to load approvals"
- Retry button
- Show cached data if available
- Critical actions remain accessible

### Success State (After Action)
- **Approve Success**:
  - Card slides out with green animation
  - Toast: "Purchase order approved"
  - Updated approval count
  - Confetti animation (optional)
- **Reject Success**:
  - Card slides out
  - Toast: "Purchase order rejected. Buyer notified."
  - Updated count
- **Bulk Approve**:
  - Progress indicator
  - Toast: "X orders approved successfully"

## Interactive Elements

| Element | Type | Action | Destination/Result |
|---------|------|--------|-------------------|
| Back Button | Button | Tap | Navigate to B2B Dashboard |
| Filter Icon | Icon Button | Tap | Open filter modal/bottom sheet |
| Filter Chip | Chip Button | Tap | Apply filter, refresh list |
| Sort Dropdown | Dropdown | Tap | Show sort options, resort list |
| Search Input | Input Field | Type | Filter list by PO number/buyer |
| Approval Card | Card | Tap | Navigate to PO Detail Screen |
| Items Preview Toggle | Button | Tap | Expand/collapse full item list |
| Review Button | Button | Tap | Navigate to PO Detail Screen |
| Approve Button | Button (Primary) | Tap | Show confirmation, approve PO |
| Reject Button | Button (Secondary) | Tap | Show rejection reason modal |
| Selection Checkbox | Checkbox | Tap | Select item for bulk action |
| Approve Selected | Button | Tap | Show bulk approval confirmation |
| Reject Selected | Button | Tap | Show bulk rejection modal |
| Clear Selection | Link | Tap | Deselect all items |
| Pull Down | Gesture | Pull-to-refresh | Reload approval queue |
| Swipe Left (on Card) | Gesture | Swipe | Reveal quick approve/reject actions |

## Data Requirements

### Data to Display
- List of pending purchase orders:
  - PO ID and number
  - Creation date and time
  - Buyer information (name, email, department)
  - Urgency status (normal, urgent, overdue)
  - PO value (total)
  - Item count
  - Top items preview (name, quantity, price)
  - Requested delivery date
  - Payment terms
  - Time in approval queue
  - Approval deadline (if applicable)
- Summary statistics:
  - Total pending count
  - Urgent count
  - Approved today count
- Approver's credit limit visibility (if relevant)

### Data to Collect (if input screen)
- Approval decision (approve/reject)
- Rejection reason (text input, required if rejecting)
- Comments/notes (optional)
- Bulk action selections
- Filter/sort preferences

### Data Validation Rules
- Only authorized approvers can access this screen
- PO must still be in "Pending Approval" status
- Approval must check credit limits before allowing
- Rejection must include a reason (minimum 10 characters)
- Bulk actions cannot exceed 50 POs at once

## Navigation

### Entry Points
- B2B Dashboard "Approvals" card tap
- Bottom navigation B2B section (if B2B user)
- Push notification for new approval request
- Deep link from approval request email

### Exit Points
- Back button → B2B Dashboard
- Approval card tap → PO Detail Review Screen
- Review button → PO Detail Review Screen
- Approve action → Success toast, remains on screen
- Reject action → Rejection modal, then remains on screen
- Filter icon → Filter modal (returns to screen after)

### Navigation Patterns
- **Pull-to-refresh**: Reload approval queue
- **Deep linking**: Supports /approvals and /approvals/[PO_ID]
- **Back navigation**: Android back or iOS swipe returns to dashboard

## Responsive Behavior (for Mobile App)

### Mobile (<576px - Small Phones)
- Single column card layout
- Summary stats: Horizontal scroll or stacked
- Item preview shows 2 items max
- Action buttons full width, stacked
- Bulk actions in bottom sheet

### Tablet (576px-992px)
- Summary stats in single row
- Two-column card grid (portrait)
- Three-column grid (landscape)
- Item preview shows more items
- Side-by-side action buttons
- Filter sidebar instead of modal

### Desktop (992px+ - Web Version)
- Refer to Admin Panel B2B Approvals Page

## Platform-Specific Considerations

### Mobile App Specific
- **Pull-to-refresh**: Reload pending approvals
- **Swipe gestures**: Swipe left for quick approve/reject
- **Push notifications**: New approval requests
- **Badge**: Bottom nav or app icon shows pending count
- **Quick actions**: 3D Touch on app icon for "View Approvals"
- **Haptic feedback**: On approve/reject actions
- **Offline mode**: Show cached approvals, disable actions
- **Dark mode**: Full support

## Accessibility Requirements
- **Screen reader announcements**:
  - "Approval queue. X pending approvals"
  - "Purchase order number X, from Buyer Name, value $X, X items"
  - "Urgent approval required"
  - "Approve button", "Reject button"
  - "Purchase order approved successfully"
- **Keyboard navigation**: Full support on tablets
- **Focus management**: After approve/reject, focus next item
- **Color contrast**: All text minimum 4.5:1
- **Touch targets**: All buttons minimum 44x44pt

## Performance Considerations
- **Load time targets**: Approval list <2 seconds
- **Animation performance**: 60fps for card slides
- **Real-time updates**: WebSocket for new approvals
- **Data pagination**: Load 20 approvals at a time
- **Infinite scroll**: Load more as user scrolls
- **Cache strategy**: Approval data cached for 2 minutes
- **Background refresh**: Check for new approvals every 5 minutes

## Related Screens
- [B2B Dashboard Screen](Screen-B2B-Dashboard.md) - Entry point
- [PO Detail Review Screen](Screen-PO-Detail-Review.md) - Full PO review
- [Rejection Reason Modal](Screen-Rejection-Modal.md) - Rejection workflow
- [Approval Confirmation Modal](Screen-Approval-Confirmation.md) - Approval workflow
- [B2B Account Settings](Screen-B2B-Account-Settings.md) - Approval rules config

## Design Notes
- **Approval Workflow**:
  - Single-click approve for small orders (<$500)
  - Confirmation modal for large orders (>$500)
  - Required reason for all rejections
  - Comments saved for audit trail
- **Urgency Indicators**:
  - Red badge: Overdue (past deadline)
  - Orange badge: Urgent (within 24 hours of deadline)
  - No badge: Normal priority
- **Notifications**:
  - Push notification for new urgent approvals
  - Daily summary email of pending approvals
  - Escalation after 48 hours pending
- **Credit Limit Checks**:
  - Approval blocked if PO would exceed credit limit
  - Warning shown to approver with current utilization
- **Delegation**:
  - Approvers can delegate to other authorized users
  - Out-of-office: Auto-delegate to backup approver
- **Audit Trail**:
  - All actions logged (timestamp, approver, decision)
  - Rejection reasons saved
  - Approval history accessible
- **Bulk Actions**:
  - Maximum 50 POs per bulk action
  - Progress indicator for bulk operations
  - Individual failures reported
- **Item Preview**:
  - Show top 3 items by value
  - Expand to show all items
  - Flag items with special requirements (custom, backordered)
- **Payment Terms**:
  - Clearly display NET terms (NET 30, NET 60, etc.)
  - Show current credit utilization

## Wireframe Reference
- Mobile App Wireframes, Section 6.4: B2B Approval Queue
- Component Library: Approval Card, Summary Stats, Filter Chips, Action Buttons
- Interaction Patterns: Swipe Actions, Bulk Selection, Approval Flow
- User Flows: B2B Approval Workflow
