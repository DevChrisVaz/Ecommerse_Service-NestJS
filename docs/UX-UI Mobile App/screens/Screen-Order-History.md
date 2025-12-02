# Order History Screen

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-ACC-002
- **Primary Use Case(s)**: UC-011 (Track Order)
- **Business Requirements**: BR-OL-001, BR-OL-006
- **User Types**: Customer, B2B User
- **Access Level**: Authenticated

## Screen Purpose
Display chronological list of all past and current orders with filtering, search, and quick actions for reordering, tracking, or returns.

## User Stories
- As a customer, I want to view my order history so I can track purchases
- As a user, I want to reorder previous purchases so I can shop quickly
- As a shopper, I want to filter orders so I can find specific purchases

## Screen Layout Structure

### Header
- Back Button
- Title: "Orders"
- Search Icon
- Filter Icon

### Main Content

**Filter/Sort Bar**:
- Time period filter (Last 30 days, Last 6 months, Last year, All)
- Status filter chips (All, Processing, Shipped, Delivered, Cancelled)

**Order List**:
Each order card:
- Order number
- Order date
- Status badge (color-coded)
- Product thumbnails (up to 3, +X more)
- Total amount
- Primary action (Track Order, Buy Again, Review)
- View Details link

**Empty State**:
- "No orders yet"
- Browse products CTA

## Components Hierarchy
```
OrderHistoryScreen
├── Header
│   ├── Back Button
│   ├── Title
│   ├── Search Icon
│   └── Filter Icon
├── Filter Bar
│   ├── Time Period Dropdown
│   └── Status Chips
├── Order List (Scrollable)
│   └── Order Card (repeated)
│       ├── Order Header (Number, Date)
│       ├── Status Badge
│       ├── Product Thumbnails
│       ├── Total Amount
│       ├── Primary Action Button
│       └── View Details Link
└── Empty State (conditional)
```

## Screen States

### Default
- All orders displayed
- Sorted by most recent
- Filter set to "All"

### Filtered
- Orders matching criteria
- Active filter chips shown
- Clear filters option

### Loading
- Skeleton order cards
- Progressive loading

### Empty
- No orders message
- Shop now CTA

## Interactive Elements

| Element | Type | Action | Result |
|---------|------|--------|--------|
| Search Icon | Icon Button | Tap | Search orders by product or number |
| Filter Icon | Icon Button | Tap | Open filter sheet |
| Time Period Filter | Dropdown | Select | Filter by date range |
| Status Chip | Chip | Tap | Filter by status |
| Order Card | Card | Tap | Navigate to Order Detail |
| Track Order | Button | Tap | Navigate to Order Tracking |
| Buy Again | Button | Tap | Add items to cart |
| View Details | Link | Tap | Navigate to Order Detail |
| Pull Down | Gesture | Pull-to-refresh | Reload orders |

## Data Requirements

### Data to Display
- Order list (number, date, status, items, total)
- Product thumbnails
- Order statuses
- Time period filters

### Data to Collect
- Filter usage
- Reorder frequency
- Order search queries

## Navigation

### Entry Points
- Account tab → Orders
- Order Confirmation → View All Orders
- Profile → Order History

### Exit Points
- Order Detail → Tap order card
- Order Tracking → Tap Track Order
- Shopping Cart → Tap Buy Again

## Related Screens
- [Order Detail Screen](Screen-Order-Detail.md)
- [Order Tracking Screen](Screen-Order-Tracking.md)
- [Return Request Screen](Screen-Return-Request.md)

## Design Notes
- Infinite scroll for long history
- Quick reorder for convenience
- Status-based filtering
- Search by product or order number
- Export order history (future)

## Wireframe Reference
- Mobile App Wireframes, Section 8.2: Order History
