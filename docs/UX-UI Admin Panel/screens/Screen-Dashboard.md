# Admin Dashboard

## Screen Metadata
- **Platform**: Admin Panel
- **Screen ID**: ADMIN-DASH-001
- **Primary Use Case(s)**: System Overview, Analytics at a Glance
- **Business Requirements**: All KPIs from Requirements (Section 7), Reporting Requirements (Section 8)
- **User Types**: Super Admin, Store Manager, Analyst
- **Access Level**: Authenticated (Admin Role Required)

## Screen Purpose
Provide administrators with an at-a-glance overview of critical business metrics, recent activity, and actionable insights. Enable quick navigation to detailed management screens and highlight items requiring immediate attention.

## User Stories
- As an admin, I want to see key business metrics so that I can monitor performance at a glance
- As a store manager, I want to see recent orders so that I can track sales activity
- As an admin, I want to see alerts and notifications so that I can address urgent issues
- As an analyst, I want to view trend charts so that I can understand business patterns
- As a manager, I want quick access to common tasks so that I can work efficiently

## Screen Layout Structure

### Header
- **Left Section**:
  - **Hamburger Menu Icon**: Toggle sidebar collapse/expand
  - **Page Title**: "Dashboard"
  - **Subtitle**: "Welcome back, [Admin Name]"
  - **Date Range Selector**: Dropdown (Today, Last 7 days, Last 30 days, Custom)
- **Right Section**:
  - **Global Search**: Input field with keyboard shortcut (Ctrl+K)
  - **Notification Bell**: With badge count
  - **Help Icon**: Quick help access
  - **User Menu**: Avatar dropdown (Profile, Settings, Logout)

### Main Content Area

**Key Metrics Cards** (Top Row - 4 Cards):
1. **Total Revenue**:
   - Large number display
   - Percentage change indicator (up/down arrow)
   - Comparison to previous period
   - Mini sparkline trend chart
2. **Total Orders**:
   - Order count
   - Percentage change
   - Breakdown: Pending/Processing/Completed
   - Mini chart
3. **Active Customers**:
   - Customer count
   - New customers this period
   - Percentage change
   - Mini chart
4. **Conversion Rate**:
   - Percentage display
   - Change indicator
   - Visits and conversions numbers
   - Mini funnel chart

**Revenue Chart** (Full Width):
- Line chart or area chart
- Time series: Daily/Weekly/Monthly toggle
- Dual axis: Revenue and Order Count
- Interactive: Hover for details, zoom, pan
- Export button (CSV, PNG)
- Legend with toggle visibility

**Grid Layout** (2 or 3 Columns):

**Column 1 (Left)**:

**Recent Orders Table**:
- Table with 10 most recent orders
- Columns: Order #, Customer, Date, Total, Status
- Status badges (color-coded)
- Quick actions: View, Process, Print
- "View All Orders" link at bottom

**Low Stock Alerts**:
- List of products below reorder point
- Product name, current stock, reorder level
- Quick "Reorder" action button
- "View All Inventory" link

**Column 2 (Center/Right)**:

**Top Products (Best Sellers)**:
- Table or card list
- Product name, sales count, revenue
- Thumbnail images
- Percentage of total revenue
- "View Full Report" link

**Sales by Category**:
- Donut chart or bar chart
- Category name and percentage
- Interactive: Click to drill down
- "View Details" link

**Column 3 (Right - Optional)**:

**Quick Actions Card**:
- Grid of action buttons:
  - Add New Product
  - Create Promotion
  - Process Refund
  - Manage Inventory
  - View Reports
  - Settings
- Icon + label for each action

**Recent Activity Feed**:
- Timeline or list format
- Activity types: Order placed, Product added, Review submitted
- Timestamp for each activity
- User/Customer name
- "View All Activity" link

**Tasks & Reminders**:
- Checklist of pending tasks
- Approvals needed
- Scheduled reports
- System maintenance reminders
- Checkbox to mark complete

### Footer
- Minimal or no footer (dashboard focused)
- Possible: Last updated timestamp, Data source info

## Components Hierarchy
```
AdminDashboard
├── Header Component
│   ├── Left Section
│   │   ├── Menu Toggle Button
│   │   ├── Page Title
│   │   ├── Subtitle
│   │   └── Date Range Selector
│   └── Right Section
│       ├── Global Search Input
│       ├── Notification Bell (with badge)
│       ├── Help Icon
│       └── User Menu Dropdown
├── Main Content Container (Grid Layout)
│   ├── Key Metrics Row
│   │   ├── Revenue Metric Card
│   │   │   ├── Metric Value
│   │   │   ├── Change Indicator
│   │   │   ├── Comparison Text
│   │   │   └── Sparkline Chart
│   │   ├── Orders Metric Card
│   │   ├── Customers Metric Card
│   │   └── Conversion Metric Card
│   ├── Revenue Chart Section (Full Width)
│   │   ├── Chart Header
│   │   │   ├── Title
│   │   │   ├── Time Toggle (Daily/Weekly/Monthly)
│   │   │   └── Export Button
│   │   ├── Interactive Line Chart
│   │   └── Chart Legend
│   ├── Dashboard Grid (2-3 Columns)
│   │   ├── Column 1
│   │   │   ├── Recent Orders Table Component
│   │   │   │   ├── Table Header
│   │   │   │   ├── Order Row (repeated)
│   │   │   │   │   ├── Order Number
│   │   │   │   │   ├── Customer Name
│   │   │   │   │   ├── Date/Time
│   │   │   │   │   ├── Total Amount
│   │   │   │   │   ├── Status Badge
│   │   │   │   │   └── Actions Dropdown
│   │   │   │   └── View All Link
│   │   │   └── Low Stock Alerts Card
│   │   │       ├── Card Header
│   │   │       ├── Alert Row (repeated)
│   │   │       │   ├── Product Name
│   │   │       │   ├── Stock Level
│   │   │       │   └── Reorder Button
│   │   │       └── View All Link
│   │   ├── Column 2
│   │   │   ├── Top Products Card
│   │   │   │   ├── Card Header
│   │   │   │   ├── Product Row (repeated)
│   │   │   │   │   ├── Product Thumbnail
│   │   │   │   │   ├── Product Name
│   │   │   │   │   ├── Sales Count
│   │   │   │   │   ├── Revenue
│   │   │   │   │   └── Percentage Bar
│   │   │   │   └── View Report Link
│   │   │   └── Sales by Category Card
│   │   │       ├── Card Header
│   │   │       ├── Donut Chart
│   │   │       ├── Category Legend
│   │   │       └── View Details Link
│   │   └── Column 3 (optional)
│   │       ├── Quick Actions Card
│   │       │   ├── Card Header
│   │       │   └── Action Button Grid
│   │       │       └── Action Button (repeated)
│   │       ├── Recent Activity Feed
│   │       │   ├── Feed Header
│   │       │   ├── Activity Item (repeated)
│   │       │   │   ├── Activity Icon
│   │       │   │   ├── Activity Description
│   │       │   │   └── Timestamp
│   │       │   └── View All Link
│   │       └── Tasks & Reminders Card
│   │           ├── Card Header
│   │           └── Task Item (repeated)
│   │               ├── Checkbox
│   │               ├── Task Description
│   │               └── Due Date
└── Footer Component (minimal)
    └── Last Updated Timestamp
```

## Screen States

### Default State
- All metrics loaded and displayed
- Date range set to "Last 30 days"
- Charts rendered with data
- Recent orders table populated (10 rows)
- All cards showing current data
- Interactive elements enabled

### Loading State
- Skeleton loaders for metric cards
- Loading spinner for charts
- Table rows show loading placeholders
- Disabled date range selector during load
- Progressive data loading (metrics first, then charts, then tables)

### Empty State
- Rare on dashboard (new account scenario)
- "No data available for selected period"
- Prompt to adjust date range or check data sources
- Placeholder charts with "No data" message
- Empty tables show "No recent activity"

### Error State
- Metric load failure: Show last known value with warning badge
- Chart load error: "Unable to load chart data" with retry button
- Table error: "Failed to load orders" with refresh option
- Partial data loading acceptable (show what's available)
- Error notification banner at top

### Success State (After Action)
- Task marked complete: Strikethrough, move to bottom, fade out
- Data refreshed: Brief loading indicator, smooth transition to new values
- Date range changed: All cards update with new data
- Quick action launched: Modal opens or navigate to screen

## Interactive Elements

| Element | Type | Action | Destination/Result |
|---------|------|--------|-------------------|
| Hamburger Menu | Icon Button | Click | Toggle sidebar collapse/expand |
| Date Range Selector | Dropdown | Change | Refresh all dashboard data for selected period |
| Custom Date Range | Button in Dropdown | Click | Open date picker modal |
| Global Search | Input Field | Type/Enter | Show search results overlay |
| Notification Bell | Icon Button | Click | Open notifications dropdown panel |
| Help Icon | Icon Button | Click | Open help sidebar or modal |
| User Avatar | Dropdown | Click | Show user menu (Profile, Settings, Logout) |
| Metric Card | Card | Hover | Highlight, show additional details tooltip |
| Change Indicator | Icon/Link | Click | Show detailed trend modal or navigate to report |
| Chart Time Toggle | Button Group | Click | Reload chart with daily/weekly/monthly data |
| Export Chart | Button | Click | Download chart as CSV or PNG |
| Chart Hover | Chart Interaction | Hover | Show tooltip with exact values |
| Order Row | Table Row | Click | Navigate to Order Detail Screen |
| Order Actions | Dropdown | Click | Show actions menu (View, Process, Cancel) |
| View All Orders | Link | Click | Navigate to Orders List Screen |
| Low Stock Alert | List Item | Click | Navigate to Product Edit Screen |
| Reorder Button | Button | Click | Create purchase order or inventory request |
| Top Product Row | Table/List Row | Click | Navigate to Product Detail/Analytics |
| Category Chart Segment | Chart Element | Click | Drill down to category details |
| Quick Action Button | Button | Click | Navigate to respective action screen/modal |
| Activity Item | List Item | Click | Navigate to related item (Order, Product, etc.) |
| Task Checkbox | Checkbox | Click | Mark task complete/incomplete |
| View All Links | Link | Click | Navigate to full list/report screens |
| Refresh Button | Icon Button | Click | Reload all dashboard data |

## Data Requirements

### Data to Display
- **Key Metrics**:
  - Total revenue (current period and previous)
  - Total orders (count, status breakdown)
  - Active customer count (total, new this period)
  - Conversion rate (percentage, visits, conversions)
  - Percentage changes for all metrics
- **Revenue Chart**:
  - Time series data (revenue and orders)
  - Daily/weekly/monthly aggregates
  - Date range specified by user
- **Recent Orders**:
  - Order IDs, customer names, dates, totals, statuses
  - Last 10-20 orders
- **Low Stock Products**:
  - Product names, SKUs, current stock, reorder levels
  - Products below threshold
- **Top Products**:
  - Product names, images, sales counts, revenue
  - Top 5-10 by revenue
- **Sales by Category**:
  - Category names, sales totals, percentages
  - All active categories
- **Recent Activity**:
  - Activity type, description, timestamp, user
  - Last 20-50 activities
- **Tasks/Reminders**:
  - Task descriptions, due dates, completion status
  - Assigned to current user or general

### Data to Collect (if input screen)
- Date range selection (analytics)
- Metric card clicked (navigation tracking)
- Chart interactions (zoom, pan, hover)
- Quick action button clicks (analytics)
- Search queries (from global search)
- Task completion checkbox changes

### Data Validation Rules
- Date range: Cannot be future dates
- Custom date range: Start date must be before end date
- Date range: Maximum 365 days span
- Metrics must be calculated from validated order data
- Charts must handle missing data points gracefully

## Navigation

### Entry Points
- Login → Dashboard (default landing screen)
- Sidebar "Dashboard" menu item from any admin screen
- Logo click from any admin screen
- User menu "Dashboard" option
- Keyboard shortcut (Alt+D)

### Exit Points
- Sidebar menu items → Other admin screens (Products, Orders, etc.)
- Metric card click → Detailed analytics/report screen
- Order row click → Order Detail Screen
- Low stock alert → Product Edit Screen
- Quick action button → Respective action screen (Add Product, Create Promotion, etc.)
- View All links → List screens (All Orders, All Products, etc.)
- Global search → Search results or direct to item
- User menu Logout → Login Screen

### Navigation Patterns
- **Sidebar always accessible**: Primary navigation
- **Breadcrumbs**: Not applicable (top-level screen)
- **Back navigation**: Not applicable (dashboard is home)
- **Keyboard shortcuts**: Support for power users (Alt+[Key])

## Responsive Behavior (for Web App)

### Mobile (<576px)
- Not optimized (admin panel is desktop-first)
- Redirect to "Use desktop" message or minimal mobile view
- If minimal view: Single column stacked layout, simplified metrics

### Tablet (576px-992px)
- Two-column grid for dashboard widgets
- Metric cards: 2 per row
- Charts: Full width
- Tables: Horizontal scroll if needed
- Sidebar: Collapsible/overlay mode

### Desktop (992px+)
- Full dashboard layout as described
- Three-column grid option
- Sidebar: Persistent, full-height
- All features fully accessible
- Optimal: 1920x1080 or higher

## Platform-Specific Considerations

### Mobile App Specific
- Not applicable (Admin Panel is desktop web app)

### Web App Specific
- **Browser support**: Chrome, Firefox, Safari, Edge (modern versions)
- **Keyboard shortcuts**: Full support for efficiency
- **Multi-tab support**: Dashboard data syncs across tabs
- **Performance**:
  - Charts: Use efficient rendering library (D3, Chart.js)
  - Tables: Virtualized for large datasets
  - Lazy load: Below-fold widgets load after visible content
- **Printing**: Dashboard can be printed (optimized layout)
- **Export**: Data export capabilities for charts and tables

### Admin Panel Specific
- **Role-based visibility**: Widgets shown based on user permissions
  - Super Admin: All widgets
  - Store Manager: Orders, Products, Customers
  - Analyst: Metrics, Charts, Reports only
  - Customer Support: Recent Orders, Activity Feed only
- **Customization**: Ability to add/remove/rearrange widgets (future)
- **Data refresh**: Auto-refresh every 5 minutes (configurable)
- **Real-time updates**: WebSocket for critical metrics (new orders)
- **Audit logging**: All admin actions logged

## Accessibility Requirements
- **Screen reader announcements**:
  - "Dashboard. Total revenue $X, up Y percent from last period"
  - "Recent orders table, 10 rows"
  - "Low stock alert: Product X has Y units remaining"
  - Chart data announced in table format for screen readers
- **Keyboard navigation**:
  - Tab order: Header → Metrics → Charts → Tables → Widgets
  - Enter activates links and buttons
  - Arrow keys navigate within tables and charts
  - Escape closes modals and dropdowns
- **Focus management**:
  - Visible focus indicators (blue outline)
  - Focus trap in modals
  - Focus returns to trigger after modal close
- **Color contrast requirements**:
  - All text: Minimum 4.5:1 (WCAG AA)
  - Chart colors: Distinguishable for colorblind users
  - Status badges: Not solely reliant on color (use icons/text too)
- **Touch target sizes**: All interactive elements minimum 44x44px

## Performance Considerations
- **Load time targets**:
  - First Contentful Paint: <1 second
  - Time to Interactive: <3 seconds
  - Full dashboard loaded: <5 seconds
- **Data loading strategy**:
  - Progressive: Metrics load first, then charts, then tables
  - Parallel API calls where possible
  - Use cached data while fetching fresh data (stale-while-revalidate)
- **Chart performance**:
  - Limit data points: Aggregate for large date ranges
  - Use canvas rendering for large datasets
  - Debounce interactive actions (hover, zoom)
- **Table performance**:
  - Virtual scrolling for long lists
  - Pagination for data tables
  - Lazy load row details
- **Auto-refresh**:
  - Configurable interval (default 5 minutes)
  - Only refresh if user active (tab visible)
  - Intelligent refresh: Only changed data
- **Cache strategy**:
  - Metrics: 2-minute cache
  - Charts: 5-minute cache
  - Tables: 1-minute cache
  - Static reference data: Session cache

## Related Screens
- [Orders List Screen](Screen-Orders-List.md) - View All Orders
- [Order Detail Screen](Screen-Order-Detail.md) - Individual order
- [Products List Screen](Screen-Products-List.md) - Inventory management
- [Product Edit Screen](Screen-Product-Edit.md) - Low stock alerts
- [Analytics Reports Screen](Screen-Analytics-Reports.md) - Detailed reports
- [Customers List Screen](Screen-Customers-List.md) - Customer management
- [Settings Screen](Screen-Settings.md) - System configuration
- [User Profile Screen](Screen-User-Profile.md) - Admin profile

## Design Notes
- **Metric Cards**:
  - Use color-coded change indicators (green up, red down)
  - Include context: "vs. last 30 days"
  - Mini charts provide visual trend at a glance
  - Clickable to drill down into detailed reports
- **Charts**:
  - Use consistent color palette across all charts
  - Provide export options (CSV, PNG)
  - Interactive: Hover for tooltips, click to drill down
  - Responsive: Adapt to container size
- **Tables**:
  - Sticky headers for long tables
  - Alternating row colors for readability
  - Sortable columns (where applicable)
  - Inline quick actions (view, edit, delete)
  - Hover state for rows
- **Alerts and Notifications**:
  - Use color coding: Red (critical), Orange (warning), Blue (info)
  - Dismissible banners for non-critical
  - Persistent for critical alerts
  - Badge counts on notification bell
- **Quick Actions**:
  - Most common admin tasks front and center
  - Icon + label for clarity
  - Keyboard shortcuts indicated
- **Customization** (Future):
  - Drag-and-drop widget rearrangement
  - Add/remove widgets based on user preference
  - Save custom dashboard layouts
  - Multiple dashboard views (Sales, Inventory, Marketing)
- **Data Accuracy**:
  - Show "Last updated" timestamp
  - Refresh button for manual data reload
  - Visual indicator when data is stale
- **Performance Indicators**:
  - Use appropriate aggregation for large datasets
  - Consider real-time vs. near-real-time trade-offs
  - Cache frequently accessed metrics

## Wireframe Reference
- Admin Panel Comprehensive Guide, Section 4: Dashboard Layout
- Component Library: Metric Card, Chart Component, Data Table, Widget Card
- Interaction Patterns: Chart Interactions, Quick Actions, Date Range Selection
