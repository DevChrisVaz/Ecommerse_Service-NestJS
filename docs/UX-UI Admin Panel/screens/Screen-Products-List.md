# Admin Panel Screen: Products List

## Screen Information
- **Screen ID**: ADMIN-PROD-001
- **Screen Name**: Products List
- **Related Use Case**: UC-016 (Manage Products - Admin)
- **User Role**: Administrator, Store Manager, Content Editor
- **Access Level**: Requires product management permissions
- **Navigation Path**: Dashboard → Products → All Products

---

## Screen Purpose

The Products List screen is the central hub for product catalog management. It allows administrators to:
- View all products in a comprehensive data table
- Search and filter products by multiple criteria
- Perform bulk operations on selected products
- Quick edit product details inline
- Export product data
- Navigate to detailed product editing

---

## Screen Layout

### Overall Structure
```
┌─────────────────────────────────────────────────────────────────┐
│ Sidebar (260px)  │  Header (Top Bar - 64px)                     │
│                  ├──────────────────────────────────────────────┤
│ [Navigation]     │  Page Header                                 │
│                  │  ┌─────────────────────────────────────────┐ │
│                  │  │ Products                  [+ Add Product]│ │
│                  │  │ Manage your product catalog              │ │
│                  │  └─────────────────────────────────────────┘ │
│                  │                                              │
│                  │  Metrics Row                                 │
│                  │  ┌────────┐ ┌────────┐ ┌────────┐ ┌───────┐ │
│                  │  │Total   │ │Active  │ │Draft   │ │Low    │ │
│                  │  │Products│ │Products│ │Products│ │Stock  │ │
│                  │  └────────┘ └────────┘ └────────┘ └───────┘ │
│                  │                                              │
│                  │  Filters & Actions Bar                       │
│                  │  ┌─────────────────────────────────────────┐ │
│                  │  │ [Search...] [Filter] [Columns] [Export] │ │
│                  │  └─────────────────────────────────────────┘ │
│                  │                                              │
│                  │  Data Table                                  │
│                  │  ┌─────────────────────────────────────────┐ │
│                  │  │ ☐ │ Image/Name  │ SKU │ Price │ Stock ││ │
│                  │  ├─────────────────────────────────────────┤ │
│                  │  │ ☐ │ Product 1   │ ... │  ...  │  ...  ││ │
│                  │  │ ☐ │ Product 2   │ ... │  ...  │  ...  ││ │
│                  │  │ ...                                     ││ │
│                  │  └─────────────────────────────────────────┘ │
│                  │                                              │
│                  │  Pagination                                  │
│                  │  [Showing 1-50 of 2,456]  [< 1 2 3 ... >]  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Component Specifications

### 1. Page Header Section

**Layout**:
- Background: White
- Padding: 24px
- Border bottom: 1px solid #E2E8F0
- Display: Flex (space-between)

**Left Side**:
- **Title**: "Products"
  - Font size: 28px
  - Font weight: 700
  - Color: #0F172A
  - Margin bottom: 4px
- **Subtitle**: "Manage your product catalog"
  - Font size: 14px
  - Color: #64748B

**Right Side**:
- **Add Product Button**:
  - Background: #3B82F6 (blue)
  - Color: White
  - Padding: 10px 20px
  - Border radius: 8px
  - Font weight: 600
  - Icon: Plus (+) symbol
  - Hover: Background #2563EB
  - Click: Navigate to product creation form

---

### 2. Metrics Cards Row

**Container Specifications**:
- Display: Grid (4 columns)
- Gap: 16px
- Margin: 24px
- Grid template: repeat(4, 1fr)

**Individual Metric Card**:

**Visual Design**:
- Background: White
- Border: 1px solid #E2E8F0
- Border radius: 8px
- Padding: 20px
- Min height: 120px
- Hover: Border color #CBD5E1

**Card Structure**:
```
┌──────────────────────────────┐
│ [Icon]  Total Products       │
│                              │
│         2,456                │
│                              │
│         ↑ +124               │
│         from last month      │
└──────────────────────────────┘
```

**Icon Container**:
- Width: 48px
- Height: 48px
- Border radius: 12px
- Background: Gradient (varies by metric)
- Icon: 24x24px, white color

**Label**:
- Font size: 14px
- Color: #64748B
- Margin bottom: 8px

**Value**:
- Font size: 32px
- Font weight: 700
- Color: #0F172A
- Margin bottom: 8px

**Change Indicator**:
- Font size: 13px
- Arrow icon: 8px
- Green (#16A34A) for positive
- Red (#DC2626) for negative
- Gray (#64748B) for neutral

**Metrics Displayed**:
1. **Total Products**:
   - Icon gradient: #3B82F6 to #2563EB (blue)
   - Shows total count
   - Change from last month

2. **Active Products**:
   - Icon gradient: #10B981 to #059669 (green)
   - Shows published/active count
   - Percentage of total

3. **Draft Products**:
   - Icon gradient: #F59E0B to #D97706 (orange)
   - Shows unpublished count
   - Needs attention indicator

4. **Low Stock Alerts**:
   - Icon gradient: #EF4444 to #DC2626 (red)
   - Shows products below threshold
   - Click to filter by low stock

---

### 3. Filters & Actions Bar

**Container Specifications**:
- Background: #F9FAFB
- Padding: 16px 24px
- Border radius: 8px
- Margin: 0 24px 16px 24px
- Display: Flex (space-between)

**Left Section - Search**:

**Search Input**:
```
┌────────────────────────────────────┐
│ 🔍  Search products, SKU, brand... │
└────────────────────────────────────┘
```
- Width: 400px
- Height: 40px
- Background: White
- Border: 1px solid #CBD5E1
- Border radius: 6px
- Padding: 8px 12px 8px 40px
- Font size: 14px
- Icon: Search (left, 16px, gray)
- Placeholder: "Search products, SKU, brand..."

**Search Behavior**:
- Debounced: 300ms after last keystroke
- Minimum characters: 2
- Searches: Product name, SKU, brand, description
- Real-time results update table
- Clear button (X) appears when typing

**Right Section - Action Buttons**:
- Display: Flex
- Gap: 12px
- Align: Center

**Filter Button**:
- Text: "Filters"
- Icon: Funnel icon
- Background: White
- Border: 1px solid #CBD5E1
- Padding: 8px 16px
- Border radius: 6px
- Badge: Shows active filter count
  - Position: Top right
  - Background: #3B82F6
  - Color: White
  - Size: 18px circle
  - Example: "3" active filters

**Columns Button**:
- Text: "Columns"
- Icon: Column icon
- Style: Same as Filter button
- Opens dropdown to show/hide columns
- Default visible columns can be customized

**Export Button**:
- Text: "Export"
- Icon: Download icon
- Style: Same as Filter button
- Dropdown options:
  - Export Current View (CSV)
  - Export Selected (CSV)
  - Export All (Excel)
  - Schedule Export

**View Toggle** (Grid/List):
- Icon buttons
- Grid icon | List icon
- Active state highlighted
- Switches table view

---

### 4. Data Table

**Table Container**:
- Background: White
- Border: 1px solid #E2E8F0
- Border radius: 8px
- Margin: 0 24px
- Overflow-x: Auto (horizontal scroll if needed)

**Table Header Row**:
```
┌─────────────────────────────────────────────────────────────────┐
│ ☐ │ Product ↕       │ SKU    │ Price ↕│ Stock ↕│ Status │ • │
└─────────────────────────────────────────────────────────────────┘
```

**Header Specifications**:
- Background: #F8FAFC
- Border bottom: 2px solid #E2E8F0
- Height: 48px
- Padding: 12px 16px
- Font weight: 600
- Font size: 14px
- Color: #475569

**Column Specifications**:

1. **Checkbox Column**:
   - Width: 48px
   - Checkbox: 18x18px
   - Select all functionality
   - Header checkbox selects all visible

2. **Product Column**:
   - Width: 35% (flex)
   - Sortable: ↕ icon
   - Contains image + text

   **Product Cell Layout**:
   ```
   ┌───────────────────────────┐
   │ [IMG]  Product Name       │
   │  40px  Brand · SKU-123    │
   └───────────────────────────┘
   ```

   **Image**:
   - Size: 40x40px
   - Border radius: 4px
   - Object fit: Cover
   - Fallback: Gray placeholder icon

   **Text**:
   - Primary: Product name
     - Font size: 14px
     - Font weight: 600
     - Color: #0F172A
     - Truncate with ellipsis if long
   - Secondary: Brand · SKU
     - Font size: 12px
     - Color: #64748B
     - Separator: Middle dot (·)

3. **SKU Column**:
   - Width: 120px
   - Font: Monospace
   - Font size: 13px
   - Color: #475569
   - Copyable on click

4. **Price Column**:
   - Width: 120px
   - Sortable: ↕ icon
   - Format: $X,XXX.XX
   - Font weight: 600
   - Color: #0F172A
   - Right aligned

   **Price Display**:
   - If on sale:
     - Original: Strikethrough, gray
     - Sale price: Green color

5. **Stock Column**:
   - Width: 100px
   - Sortable: ↕ icon
   - Right aligned
   - Color coded:
     - High (>50): #10B981 (green)
     - Medium (10-50): #F59E0B (orange)
     - Low (1-9): #EF4444 (red)
     - Out (0): #DC2626 (dark red)
   - Shows: Number + "in stock"

6. **Status Column**:
   - Width: 120px
   - Badge display

   **Status Badge**:
   - Padding: 4px 12px
   - Border radius: 12px (pill)
   - Font size: 12px
   - Font weight: 600

   **Status Types**:
   - **Active**:
     - Background: #D1FAE5
     - Color: #065F46
     - Text: "Active"
   - **Draft**:
     - Background: #E5E7EB
     - Color: #374151
     - Text: "Draft"
   - **Archived**:
     - Background: #FEE2E2
     - Color: #991B1B
     - Text: "Archived"

7. **Actions Column**:
   - Width: 80px
   - Icon buttons: 20x20px
   - Gap: 8px

   **Action Buttons**:
   - **Edit** (Pencil icon):
     - Color: #64748B
     - Hover: #3B82F6
     - Click: Navigate to edit form

   - **More** (Three dots icon):
     - Color: #64748B
     - Hover: #3B82F6
     - Click: Open context menu

   **Context Menu Options**:
   - View product (frontend)
   - Duplicate product
   - Change status
   - View analytics
   - Delete product (red, bottom)

**Table Row Specifications**:
- Height: 72px
- Padding: 12px 16px
- Border bottom: 1px solid #F1F5F9
- Vertical align: Middle

**Row States**:
- **Default**: Background white
- **Hover**: Background #F9FAFB
- **Selected**: Background #EFF6FF (light blue)
- **Transition**: 150ms ease

**Row Selection**:
- Click checkbox to select
- Click row (not checkbox) to open detail
- Shift+click for range selection
- Cmd/Ctrl+click for multi-select

---

### 5. Bulk Actions Toolbar

**Activation Condition**: Appears when 1+ rows selected

**Toolbar Design**:
```
┌─────────────────────────────────────────────────────────┐
│ ☑ 24 selected  [Actions ▼]              [Deselect All] │
└─────────────────────────────────────────────────────────┘
```

**Specifications**:
- Background: #EFF6FF (light blue)
- Border: 1px solid #BFDBFE
- Border radius: 8px
- Padding: 12px 16px
- Margin: 16px 24px
- Display: Flex (space-between)
- Animation: Slide down (200ms)

**Left Section**:
- **Checkbox**: Indeterminate if partial
- **Count**: "X selected"
  - Font weight: 600
  - Color: #1E40AF

**Center Section**:
- **Actions Dropdown Button**:
  - Text: "Actions"
  - Icon: Chevron down
  - Background: #3B82F6
  - Color: White
  - Padding: 8px 16px
  - Border radius: 6px

**Bulk Action Menu**:
- Change Status → (Active, Draft, Archived)
- Change Category
- Adjust Prices
- Update Inventory
- Add Tags
- Export Selected
- Duplicate Products
- ───────────────
- Delete Selected (red)

**Right Section**:
- **Deselect All Button**:
  - Text: "Deselect All"
  - Style: Secondary
  - Color: #64748B

---

### 6. Filter Panel (Drawer)

**Activation**: Click "Filters" button

**Drawer Specifications**:
- Width: 320px
- Slides from right
- Height: 100vh
- Background: White
- Box shadow: Large shadow
- Z-index: 1000
- Backdrop: Semi-transparent black (rgba(0,0,0,0.3))

**Drawer Header**:
```
┌──────────────────────────────┐
│ Filters              [× Close]│
├──────────────────────────────┤
```
- Padding: 20px
- Border bottom: 1px solid #E2E8F0
- Title: Font size 18px, weight 600

**Filter Sections**:

**1. Status Filter**:
- Label: "Status"
- Type: Checkbox group
- Options:
  - ☐ Active
  - ☐ Draft
  - ☐ Archived

**2. Category Filter**:
- Label: "Category"
- Type: Tree select
- Expandable categories
- Multi-select capability

**3. Price Range Filter**:
- Label: "Price Range"
- Type: Dual range slider
- Min: $0
- Max: $10,000
- Current range display
- Manual input option

**4. Stock Status Filter**:
- Label: "Stock Status"
- Type: Checkbox group
- Options:
  - ☐ In Stock
  - ☐ Low Stock
  - ☐ Out of Stock

**5. Brand Filter**:
- Label: "Brand"
- Type: Multi-select dropdown
- Search within brands
- Alphabetically sorted

**6. Tags Filter**:
- Label: "Tags"
- Type: Multi-select
- Popular tags shown first
- Search capability

**7. Date Added Filter**:
- Label: "Date Added"
- Type: Date range picker
- Quick options:
  - Today
  - Last 7 days
  - Last 30 days
  - Last 90 days
  - Custom range

**Drawer Footer**:
```
├──────────────────────────────┤
│ [Clear Filters]  [Apply (24)]│
└──────────────────────────────┘
```
- Padding: 16px 20px
- Border top: 1px solid #E2E8F0
- Sticky bottom
- **Clear Filters**: Secondary button
- **Apply Button**: Primary button, shows count

---

### 7. Pagination

**Container**:
- Display: Flex (space-between)
- Align items: Center
- Padding: 16px 24px
- Background: White
- Border top: 1px solid #E2E8F0

**Left Section - Info**:
- Text: "Showing 1-50 of 2,456 products"
- Font size: 14px
- Color: #64748B

**Center Section - Page Controls**:
```
[<] [1] [2] [3] ... [50] [>]
```

**Button Specifications**:
- Size: 32x32px
- Border radius: 6px
- Gap: 4px
- Font size: 14px

**States**:
- **Default**: Background transparent, color #64748B
- **Hover**: Background #F1F5F9
- **Active/Current**: Background #3B82F6, color white
- **Disabled**: Opacity 0.5, cursor not-allowed

**Right Section - Per Page Selector**:
```
Rows per page: [50 ▼]
```
- Dropdown options: 20, 50, 100, 200
- Default: 50

---

## Interaction Flows

### Flow 1: Basic Product Search
1. User clicks search input
2. User types search term
3. System debounces (300ms)
4. Loading indicator appears
5. Table updates with results
6. Pagination adjusts to results
7. If no results: Empty state shown
8. Clear search returns to full list

### Flow 2: Apply Multiple Filters
1. User clicks "Filters" button
2. Filter drawer slides in from right
3. User selects multiple filters:
   - Status: Active
   - Category: Electronics
   - Price: $100-$500
4. Badge shows "(3)" active filters
5. User clicks "Apply"
6. Drawer closes
7. Table updates with filtered results
8. Applied filters shown as chips above table
9. Each chip has (X) to remove individual filter

### Flow 3: Bulk Status Change
1. User selects 24 products via checkboxes
2. Bulk actions toolbar appears
3. User clicks "Actions" dropdown
4. User selects "Change Status" → "Active"
5. Confirmation dialog appears:
   - "Change status to Active for 24 products?"
   - [Cancel] [Confirm]
6. User confirms
7. Progress indicator shows
8. Success toast: "24 products updated"
9. Table refreshes
10. Updated rows briefly highlighted

### Flow 4: Quick Edit Price
1. User hovers over price cell
2. Edit icon appears
3. User clicks edit icon
4. Inline editor opens
5. User enters new price
6. User presses Enter or clicks save
7. System validates price
8. Price updates in table
9. Success indicator (green checkmark)
10. Change logged in audit trail

### Flow 5: Export Products
1. User clicks "Export" button
2. Dropdown menu opens
3. User selects "Export Current View (CSV)"
4. Export dialog appears:
   - Select columns to export
   - Current filters applied: Yes/No
5. User configures export
6. User clicks "Export"
7. Processing indicator (1-3 seconds)
8. Download starts automatically
9. Success toast: "Export complete: products.csv"
10. Export logged

---

## Empty States

### No Products State
```
┌─────────────────────────────┐
│                             │
│         [Box Icon]          │
│                             │
│     No products yet         │
│                             │
│  Add your first product to  │
│    get started selling      │
│                             │
│     [+ Add Product]         │
│                             │
└─────────────────────────────┘
```

### No Search Results
```
┌─────────────────────────────┐
│                             │
│      [Search Icon]          │
│                             │
│  No products found for      │
│     "wireless mouse"        │
│                             │
│   Try adjusting your        │
│    search or filters        │
│                             │
│     [Clear Search]          │
│                             │
└─────────────────────────────┘
```

### No Filtered Results
```
┌─────────────────────────────┐
│                             │
│      [Filter Icon]          │
│                             │
│  No products match your     │
│        filters              │
│                             │
│   Try removing some         │
│    filter criteria          │
│                             │
│    [Clear Filters]          │
│                             │
└─────────────────────────────┘
```

---

## Loading States

### Initial Page Load
- Skeleton screens for:
  - 4 metric cards (shimmer animation)
  - Table header
  - 10 table rows (gray blocks)
- Duration: 500ms - 2 seconds

### Table Refresh
- Overlay with spinner
- Opacity: 0.5
- Message: "Loading products..."
- Cancel button (for long operations)

### Inline Updates
- Specific cell shows spinner
- Rest of table remains interactive
- Success/error indicator after completion

---

## Error States

### Load Error
```
┌─────────────────────────────┐
│                             │
│     [Warning Icon]          │
│                             │
│  Unable to load products    │
│                             │
│  There was a problem        │
│  loading the product list   │
│                             │
│      [Try Again]            │
│                             │
└─────────────────────────────┘
```

### Bulk Action Error
- Toast notification: Red background
- Icon: Error (X)
- Message: "Failed to update 3 of 24 products"
- Action: "View Details"
- Details modal shows which failed and why

---

## Keyboard Shortcuts

- `Ctrl+K`: Focus search
- `Ctrl+A`: Select all visible
- `Ctrl+Shift+N`: New product
- `↑/↓`: Navigate rows
- `Space`: Select/deselect row
- `Enter`: Open selected product
- `Delete`: Delete selected (with confirmation)
- `Esc`: Clear selection/close dialogs

---

## Accessibility

- **Screen Reader**:
  - Table properly labeled
  - Row count announced
  - Selection state announced
  - Filter state changes announced

- **Keyboard Navigation**:
  - Full table keyboard access
  - Skip to content link
  - Focus indicators visible
  - Logical tab order

- **ARIA Labels**:
  - aria-label on action buttons
  - aria-selected on table rows
  - aria-expanded on dropdowns
  - aria-live regions for updates

- **Color Contrast**:
  - All text meets WCAG AA
  - Status colors distinguishable
  - High contrast mode support

---

## Performance Targets

- Initial page load: <2 seconds
- Search results: <1 second
- Filter application: <800ms
- Table sort: <500ms
- Bulk action (100 items): <5 seconds
- Export (1000 items): <10 seconds
- Smooth scrolling: 60fps
- Virtual scrolling enabled for 500+ rows

---

## Mobile Considerations

**Note**: Admin panel is desktop-first, but basic mobile support:
- Minimum width: 768px
- Horizontal scroll on smaller screens
- Message shown on very small screens:
  - "This admin panel is optimized for desktop"
  - "Please use a larger screen for full functionality"

---

## Security

- Role-based column visibility
- Row-level permissions check
- Audit log all bulk actions
- Rate limiting on bulk operations
- CSRF protection on all actions
- XSS prevention in search
- SQL injection protection

---

## Related Screens

- **Screen-Products-Create-Edit.md**: Create/edit individual products
- **Screen-Dashboard.md**: Admin dashboard overview
- **Screen-Inventory-Management.md**: Stock management
- **Screen-Analytics-Reports.md**: Product performance analytics

---

## Business Rules Applied

- BR-PC-001: Support for unlimited variants (shown in product details)
- BR-PC-002: Multiple categorization (filter by multiple categories)
- BR-PC-006: Visibility controls (status column)
- Products cannot be deleted if active orders exist
- Archived products hidden from customer view
- Low stock threshold configurable per product
- SKU must be unique across all products

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial comprehensive screen design |
