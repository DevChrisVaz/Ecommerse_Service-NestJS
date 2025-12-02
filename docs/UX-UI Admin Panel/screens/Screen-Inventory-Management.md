# Admin Panel Screen Design: Inventory Management

## Screen Information
- **Screen Name**: Inventory Management
- **Screen ID**: ADMIN-INV-001
- **Route**: `/admin/inventory`
- **Related Use Cases**: UC-016 (Manage Products - Admin)
- **Related Business Requirements**: BR-IT-001 to BR-IT-006
- **Access Level**: Admin, Inventory Manager, Warehouse Manager
- **Date Created**: November 19, 2025
- **Version**: 1.0

---

## Purpose and Context

### Primary Purpose
Provide comprehensive inventory tracking and management capabilities across single or multiple warehouse locations. Enable real-time visibility into stock levels, facilitate stock adjustments and transfers, manage reorder points, and maintain accurate inventory records through audit trails and physical counts.

### User Goals
- **Monitor Stock Levels**: Real-time visibility of inventory across all locations
- **Prevent Stockouts**: Set and monitor low stock alerts and reorder points
- **Manage Multi-Warehouse**: Allocate and transfer inventory between locations
- **Adjust Inventory**: Add or remove stock with proper documentation
- **Track Reserved Inventory**: See stock allocated to pending orders
- **Reconcile Physical Counts**: Conduct and process inventory audits
- **Analyze Inventory Performance**: View turnover, valuation, and forecasting
- **Prevent Overselling**: Accurate available-to-sell calculations
- **Maintain Audit Trail**: Complete history of all inventory movements

### Business Value
- Reduced stockouts and lost sales
- Minimized excess inventory and carrying costs
- Improved inventory turnover
- Better cash flow management
- Enhanced fulfillment accuracy
- Compliance with inventory accounting standards
- Data-driven purchasing decisions
- Optimized warehouse operations

---

## Layout Structure

### Overall Layout
```
┌─────────────────────────────────────────────────────────────────────┐
│ Topbar (Navigation + User Menu)                                     │
├──────────┬──────────────────────────────────────────────────────────┤
│          │ Inventory Overview                                       │
│          ├──────────────────────────────────────────────────────────┤
│          │ Metrics Cards Row (4 cards)                              │
│  Sidebar ├──────────────────────────────────────────────────────────┤
│          │ Tab Navigation                                           │
│  (260px) │ [All Items] [Low Stock] [Out of Stock] [Adjustments]     │
│          │ [Transfers] [Physical Counts] [Reports]                  │
│  Fixed   ├──────────────────────────────────────────────────────────┤
│  Left    │ Filters & Actions Bar                                    │
│          │ [Warehouse ▾] [Category ▾] [Search...] [Actions ▾]       │
│          ├──────────────────────────────────────────────────────────┤
│          │ Inventory Data Table                                     │
│          │ ┌─────────────────────────────────────────────────────┐ │
│          │ │☐ Product | SKU | Location | On Hand | Reserved |   │ │
│          │ │   Available | Reorder Point | Actions             │ │
│          │ │─────────────────────────────────────────────────────│ │
│          │ │☐ [Image] Ethiopia... | COF-ETH-001 | Warehouse A  │ │
│          │ │  100 | 15 | 85 | 50 | [⚠] [Actions]              │ │
│          │ │☐ [Image] French... | EQP-FRP-002 | Warehouse A    │ │
│          │ │  25 | 5 | 20 | 20 | [⚠] [Actions]                │ │
│          │ │...                                                  │ │
│          │ └─────────────────────────────────────────────────────┘ │
│          ├──────────────────────────────────────────────────────────┤
│          │ Pagination                                               │
│          │ Showing 1-25 of 1,234 items    [1] 2 3 ... 50 Next >   │
└──────────┴──────────────────────────────────────────────────────────┘
```

### Responsive Behavior
- **Minimum Width**: 1366px (optimized for desktop)
- **Table**: Horizontal scroll for smaller screens with sticky first column
- **Metrics Cards**: Stack 2×2 on tablets
- **Filters**: Collapse into dropdown menu on smaller screens

---

## Metrics Cards

### Metrics Row Layout
```
┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ Total        │ │ Low Stock    │ │ Out of Stock │ │ Inventory    │
│ Products     │ │ Items        │ │ Items        │ │ Value        │
│              │ │              │ │              │ │              │
│ 1,234        │ │ 47           │ │ 12           │ │ $458,340     │
│ ↑ 23 vs      │ │ ⚠ Needs     │ │ ❌ Reorder  │ │ ↑ 8% vs      │
│ last month   │ │ attention   │ │ urgent       │ │ last month   │
└──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘
```

#### Card 1: Total Products
- **Value**: Total number of unique products tracked
- **Trend**: Change vs previous period
- **Color**: Blue
- **Icon**: 📦

#### Card 2: Low Stock Items
- **Value**: Count of items below reorder point
- **Status**: "Needs attention" if > 0
- **Color**: Orange (warning)
- **Icon**: ⚠️
- **Click**: Filters to Low Stock tab

#### Card 3: Out of Stock Items
- **Value**: Count of items with 0 available quantity
- **Status**: "Reorder urgent" if > 0
- **Color**: Red (critical)
- **Icon**: ❌
- **Click**: Filters to Out of Stock tab

#### Card 4: Inventory Value
- **Value**: Total value of all inventory at cost
- **Calculation**: Sum of (quantity × cost) for all items
- **Trend**: Percentage change vs previous period
- **Color**: Green
- **Icon**: 💰
- **Format**: Currency with 2 decimals

---

## Tab Navigation

### Tabs Layout
```
┌─────────────────────────────────────────────────────────────────┐
│ [All Items] [Low Stock (47)] [Out of Stock (12)] [Adjustments] │
│ [Transfers] [Physical Counts] [Reports]                        │
└─────────────────────────────────────────────────────────────────┘
```

### Tab Definitions

1. **All Items**: Complete inventory list (default)
2. **Low Stock**: Items below reorder point (count badge)
3. **Out of Stock**: Items with 0 available (count badge)
4. **Adjustments**: Recent stock adjustments history
5. **Transfers**: Stock transfers between locations
6. **Physical Counts**: Inventory count reconciliation
7. **Reports**: Inventory reports and analytics

**Tab Behavior**:
- Active tab highlighted with blue underline
- Count badges for tabs with items requiring attention
- Tab state persisted in URL

---

## Tab 1: All Items (Inventory List)

### Filters & Actions Bar

```
┌───────────────────────────────────────────────────────────────────┐
│ Warehouse: [All Locations ▾] Category: [All Categories ▾]        │
│ Status: [All ▾] Search: [Search products or SKU...]              │
│                                                                   │
│ Bulk Actions: [Export CSV] [Adjust Stock] [Set Reorder Point]   │
│ [Import Stock] [Print Labels]                                    │
└───────────────────────────────────────────────────────────────────┘
```

**Filters**:
1. **Warehouse**: Multi-select dropdown
   - All Locations (default)
   - Warehouse A
   - Warehouse B
   - Warehouse C
   - (List of all configured warehouses)

2. **Category**: Product category filter
   - All Categories
   - Coffee & Beans
   - Brewing Equipment
   - Accessories
   - (Category hierarchy)

3. **Status**: Stock status filter
   - All
   - In Stock (Available > 0)
   - Low Stock (Below reorder point)
   - Out of Stock (Available = 0)
   - Overstock (Above max stock level)

4. **Search**: Real-time search
   - Search by: Product name, SKU, barcode
   - Minimum 2 characters
   - Debounced 300ms

**Bulk Actions**:
- **Export CSV**: Export filtered inventory to CSV
- **Adjust Stock**: Bulk adjust multiple items
- **Set Reorder Point**: Bulk update reorder points
- **Import Stock**: Import stock levels from CSV
- **Print Labels**: Print barcode labels for selected items

### Inventory Data Table

```
┌───────────────────────────────────────────────────────────────────┐
│☐│ Product        │ SKU         │ Location    │ On Hand │ Reserved│
│ │                │             │             │         │         │
│☐│ [Image] Ethio- │ COF-ETH-001 │ Warehouse A │ 100     │ 15      │
│ │ pia Yirgacheffe│             │             │         │         │
│ │                │             │ Available   │ Reorder │ Actions │
│ │                │             │ 85          │ 50 ⚠️   │ [•••]   │
│─────────────────────────────────────────────────────────────────│
│☐│ [Image] French │ EQP-FRP-002 │ Warehouse A │ 25      │ 5       │
│ │ Press Deluxe   │             │             │         │         │
│ │                │             │ Available   │ Reorder │ Actions │
│ │                │             │ 20          │ 20 ⚠️   │ [•••]   │
│─────────────────────────────────────────────────────────────────│
│☐│ [Image] Coffee │ ACC-GRN-101 │ Warehouse A │ 0       │ 0       │
│ │ Grinder Elite  │             │             │         │         │
│ │                │             │ Available   │ Reorder │ Actions │
│ │                │             │ 0 ❌        │ 10      │ [•••]   │
│─────────────────────────────────────────────────────────────────│
│☐│ [Image] Colom- │ COF-COL-005 │ Multi-Loc   │ 250     │ 30      │
│ │ bia Supreme    │             │             │         │         │
│ │                │             │ Available   │ Reorder │ Actions │
│ │ Bulk           │             │ 220         │ 100     │ [•••]   │
│ │                │ ├ Warehouse A: 150 (120 avail)               │
│ │                │ ├ Warehouse B: 75 (70 avail)                 │
│ │                │ └ Warehouse C: 25 (30 avail)                 │
└───────────────────────────────────────────────────────────────────┘
```

**Table Columns** (11 columns):

1. **Checkbox**: Select for bulk actions
   - Header checkbox: Select/deselect all on page

2. **Product**: Product thumbnail + name
   - **Image**: 50×50px thumbnail
   - **Name**: Product name, clickable to product detail
   - **Variants**: If product has variants, shows variant info

3. **SKU**: Stock Keeping Unit
   - Format: Text, monospace font
   - Copyable on click

4. **Location**: Warehouse location
   - Single Location: "Warehouse A"
   - Multiple Locations: "Multi-Loc" with expandable detail
     - Click to expand/collapse
     - Shows stock per location

5. **On Hand**: Total physical quantity
   - Format: Integer
   - Includes all stock (available + reserved)

6. **Reserved**: Quantity allocated to orders
   - Format: Integer
   - Hover: "Reserved for 5 pending orders"

7. **Available**: Available to sell
   - **Calculation**: On Hand - Reserved
   - **Color Coding**:
     - Green: Available > Reorder Point
     - Orange: Available ≤ Reorder Point (Low Stock)
     - Red: Available = 0 (Out of Stock)
   - **Icons**:
     - ✓ (Green): Healthy stock
     - ⚠️ (Orange): Low stock
     - ❌ (Red): Out of stock

8. **Reorder Point**: Threshold for low stock alert
   - Format: Integer
   - Editable inline (click to edit)
   - Badge if current stock below this value

9. **In Transit**: (Optional column) Incoming stock
   - Quantity expected from purchase orders
   - Hover: Shows PO numbers and ETA

10. **Value**: (Optional column) Inventory value
    - Calculation: Quantity × Cost
    - Format: Currency

11. **Actions**: Row actions menu
    - [•••] button opens dropdown:
      - Adjust Stock
      - Transfer Stock
      - Set Reorder Point
      - View History
      - View Product Details

**Row Interactions**:
- **Click Row**: Expands inline detail view with additional info
- **Hover**: Highlights row
- **Select**: Checkbox selection for bulk actions
- **Expand Multi-Location**: Shows per-warehouse breakdown

**Multi-Location Expanded View**:
```
│☐│ [Image] Colom- │ COF-COL-005 │ Multi-Loc   │ 250     │ 30      │
│ │ bia Supreme    │             │ ▼ Expanded  │         │         │
│ │ Bulk           │             │ Available   │ Reorder │ Actions │
│ │                │             │ 220         │ 100     │ [•••]   │
│ │                │ ├─ Warehouse A:                               │
│ │                │ │  On Hand: 150 | Reserved: 10 | Avail: 140  │
│ │                │ ├─ Warehouse B:                               │
│ │                │ │  On Hand: 75 | Reserved: 15 | Avail: 60    │
│ │                │ └─ Warehouse C:                               │
│ │                │    On Hand: 25 | Reserved: 5 | Avail: 20     │
```

### Table Features

**Sorting**:
- Click column header to sort
- Default: Sort by Product name (A-Z)
- Sort indicators: ↑ (ascending) ↓ (descending)
- Sortable columns: Product, SKU, On Hand, Available, Reorder Point, Value

**Pagination**:
- 25 items per page (default)
- Options: 25, 50, 100, 250 per page
- Page numbers with ellipsis: [1] 2 3 ... 50
- Next/Previous buttons

**Column Visibility**:
- Gear icon (⚙️) to show/hide columns
- Toggleable: In Transit, Value, Cost, Last Count Date
- User preferences saved

**Export**:
- Export filtered results to CSV
- Include all columns or selected columns
- Filename: `inventory-export-YYYY-MM-DD.csv`

---

### Inline Detail View

**Click a row to expand**:
```
┌───────────────────────────────────────────────────────────────────┐
│ ▼ Ethiopia Yirgacheffe - Whole Bean (COF-ETH-001)               │
│                                                                   │
│ ┌──────────────────────────────────────────────────────────────┐│
│ │ Inventory Details                                            ││
│ │                                                              ││
│ │ Warehouse A:                                                 ││
│ │ On Hand: 100 | Reserved: 15 | Available: 85 | In Transit: 50││
│ │                                                              ││
│ │ Reorder Point: 50 ⚠️ (Low Stock)                            ││
│ │ Max Stock Level: 200                                         ││
│ │ Reorder Quantity: 100                                        ││
│ │                                                              ││
│ │ Cost: $25.00 per unit                                        ││
│ │ Total Value: $2,500.00 (100 units × $25.00)                 ││
│ │                                                              ││
│ │ Last Count: Nov 1, 2025 (18 days ago)                       ││
│ │ Last Adjustment: Nov 15, 2025 - Added 50 units              ││
│ │                                                              ││
│ │ Sales Velocity: 15 units/week                                ││
│ │ Estimated Stock Out: Dec 20, 2025 (35 days)                 ││
│ │                                                              ││
│ │ [Adjust Stock] [Transfer Stock] [View Full History]         ││
│ └──────────────────────────────────────────────────────────────┘│
└───────────────────────────────────────────────────────────────────┘
```

**Inline Detail Components**:
- **Stock Summary**: On Hand, Reserved, Available, In Transit per location
- **Reorder Settings**: Reorder Point, Max Level, Reorder Quantity
- **Financial**: Cost per unit, Total inventory value
- **Last Activity**: Last count date, last adjustment
- **Forecasting**: Sales velocity, estimated stock out date
- **Quick Actions**: Adjust, Transfer, View History buttons

---

### Stock Adjustment Modal

**Triggered by**:
- Row Actions > "Adjust Stock"
- Inline Detail > "Adjust Stock" button
- Bulk Actions > "Adjust Stock" (multi-item)

**Single Item Adjustment**:
```
┌─────────────────────────────────────────────────────────────────┐
│ Adjust Stock - Ethiopia Yirgacheffe                    [×]     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Product: Ethiopia Yirgacheffe - Whole Bean                     │
│ SKU: COF-ETH-001                                                │
│ Location: [Warehouse A                              ▾]         │
│                                                                 │
│ Current Stock: 100 units                                       │
│                                                                 │
│ Adjustment Type:                                                │
│ ○ Add Stock (Receiving)                                        │
│ ● Remove Stock (Damage, Theft, etc.)                           │
│ ○ Set Stock (Reconciliation)                                   │
│                                                                 │
│ Quantity:                                                       │
│ [20                                              ]              │
│                                                                 │
│ New Stock Level: 80 units                                      │
│                                                                 │
│ Reason: *                                                       │
│ [Damaged in warehouse                            ▾]             │
│ • Received shipment                                             │
│ • Returned from customer                                        │
│ • Damaged                                                       │
│ • Stolen/Lost                                                   │
│ • Physical count correction                                     │
│ • Other (specify)                                               │
│                                                                 │
│ Reference Number: (optional)                                    │
│ [PO-12345                                         ]             │
│                                                                 │
│ Notes:                                                          │
│ [Items damaged during forklift accident. 20 units              │
│  written off.                                                  ]│
│                                                                 │
│ ☐ Update product cost (for receiving)                          │
│   New Cost: [$25.00                              ]              │
│                                                                 │
│                               [Cancel] [Adjust Stock]           │
└─────────────────────────────────────────────────────────────────┘
```

**Adjustment Types**:
1. **Add Stock**: Increases inventory
   - Receiving shipments
   - Returns from customers
   - Transfer in
   - Found inventory

2. **Remove Stock**: Decreases inventory
   - Damage
   - Theft/Loss
   - Customer samples
   - Internal use
   - Transfer out

3. **Set Stock**: Sets absolute quantity
   - Physical count reconciliation
   - Correcting errors
   - System reset

**Required Fields**:
- Location (if multi-location)
- Adjustment Type
- Quantity
- Reason

**Optional Fields**:
- Reference Number (PO, RMA, etc.)
- Notes
- Update Cost (for receiving)

**Validation**:
- Quantity must be positive integer
- Removing stock cannot result in negative inventory
- Reason required for all adjustments

**Post-Adjustment**:
- Inventory updated immediately
- Adjustment logged in history
- Activity feed updated
- Email notification sent (if configured)
- Low stock alerts recalculated

---

### Stock Transfer Modal

**Triggered by**: Row Actions > "Transfer Stock"

**Transfer Modal**:
```
┌─────────────────────────────────────────────────────────────────┐
│ Transfer Stock - Ethiopia Yirgacheffe                  [×]     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Product: Ethiopia Yirgacheffe - Whole Bean                     │
│ SKU: COF-ETH-001                                                │
│                                                                 │
│ From Location: *                                                │
│ [Warehouse A                                         ▾]         │
│ Available: 85 units                                             │
│                                                                 │
│ To Location: *                                                  │
│ [Warehouse B                                         ▾]         │
│ Current Stock: 30 units                                         │
│                                                                 │
│ Quantity to Transfer: *                                         │
│ [50                                              ]              │
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Transfer Summary:                                           ││
│ │ Warehouse A: 85 → 35 units (-50)                           ││
│ │ Warehouse B: 30 → 80 units (+50)                           ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│ Transfer Date:                                                  │
│ ● Immediate                                                     │
│ ○ Scheduled: [Date Picker]                                     │
│                                                                 │
│ Reason:                                                         │
│ [Rebalancing stock between locations                ▾]         │
│ • Rebalancing                                                   │
│ • Customer order fulfillment                                    │
│ • Consolidation                                                 │
│ • Seasonal redistribution                                       │
│ • Other                                                         │
│                                                                 │
│ Notes:                                                          │
│ [Warehouse B running low, transferring excess from A          ]│
│                                                                 │
│ Carrier: (optional for external transfers)                     │
│ [Internal Transfer                               ▾]             │
│                                                                 │
│ Tracking Number: (optional)                                     │
│ [                                                ]              │
│                                                                 │
│                               [Cancel] [Transfer Stock]         │
└─────────────────────────────────────────────────────────────────┘
```

**Transfer Types**:
1. **Immediate**: Stock transferred instantly
2. **Scheduled**: Future-dated transfer (in-transit status)

**Transfer Process**:
1. Validate quantity available at source location
2. Create transfer record
3. Deduct from source location
4. Add to destination location (or set "in transit" if scheduled)
5. Log transfer in history
6. Send notifications
7. Update dashboards

**Transfer Statuses**:
- **Pending**: Scheduled, not yet shipped
- **In Transit**: Shipped, not yet received
- **Completed**: Received at destination
- **Cancelled**: Transfer cancelled

---

## Tab 2: Low Stock

**Purpose**: Show items below reorder point that need attention

### Low Stock Table

```
┌───────────────────────────────────────────────────────────────────┐
│ Low Stock Items (47)                          [Export] [Reorder All]│
├───────────────────────────────────────────────────────────────────┤
│☐│ Product        │ SKU         │ Available │ Reorder │ Shortage  │
│ │                │             │           │ Point   │           │
│─────────────────────────────────────────────────────────────────│
│☐│ [Image] Ethio- │ COF-ETH-001 │ 85 ⚠️     │ 50      │ Days to   │
│ │ pia Yirgacheffe│             │           │         │ stockout: │
│ │                │             │           │         │ 35 days   │
│ │                │             │           │ Actions │ Reorder   │
│ │                │             │           │         │ Qty: 100  │
│ │                │             │           │ [Quick Reorder]      │
│─────────────────────────────────────────────────────────────────│
│☐│ [Image] French │ EQP-FRP-002 │ 20 ⚠️     │ 20      │ Days to   │
│ │ Press Deluxe   │             │           │         │ stockout: │
│ │                │             │           │         │ 14 days   │
│ │                │             │           │ Actions │ Reorder   │
│ │                │             │           │         │ Qty: 30   │
│ │                │             │           │ [Quick Reorder]      │
└───────────────────────────────────────────────────────────────────┘
```

**Additional Columns**:
- **Shortage**: Shows urgency
  - Days to Stockout (based on sales velocity)
  - Suggested Reorder Quantity
- **Quick Reorder**: Button to create purchase order

**Sorting**:
- Default: Most urgent first (lowest days to stockout)
- Options: By available quantity, by days to stockout, by product

**Bulk Action**:
- **Reorder All**: Create purchase orders for all selected items

---

## Tab 3: Out of Stock

**Purpose**: Show items with zero available quantity

### Out of Stock Table

```
┌───────────────────────────────────────────────────────────────────┐
│ Out of Stock Items (12)                       [Export] [Reorder All]│
├───────────────────────────────────────────────────────────────────┤
│☐│ Product        │ SKU         │ Reserved  │ In Transit│ ETA      │
│─────────────────────────────────────────────────────────────────│
│☐│ [Image] Coffee │ ACC-GRN-101 │ 0         │ 20        │ Nov 25   │
│ │ Grinder Elite  │             │           │ (PO-5678) │ 2025     │
│ │                │             │ Actions   │           │          │
│ │                │             │ [Create PO] [Notify Me]          │
│─────────────────────────────────────────────────────────────────│
│☐│ [Image] Tea    │ TEA-CHA-003 │ 5         │ 0         │ -        │
│ │ Chamomile      │             │ (5 orders)│           │          │
│ │                │             │ Actions   │           │          │
│ │                │             │ [Create PO] [Cancel Orders]      │
└───────────────────────────────────────────────────────────────────┘
```

**Additional Columns**:
- **Reserved**: Shows backordered items (pending orders)
  - Hover: "5 customers waiting"
- **In Transit**: Incoming stock from POs
  - Shows PO number
- **ETA**: Expected arrival date
- **Actions**: Create PO, Notify Me, Cancel Orders

**Alert**:
If items have reserved quantity (backorders):
```
⚠️ 5 customers are waiting for this item. Consider expedited reordering.
```

---

## Tab 4: Adjustments

**Purpose**: History of all stock adjustments

### Adjustments Table

```
┌───────────────────────────────────────────────────────────────────┐
│ Stock Adjustments History                    [Export] [Filter ▾]  │
├───────────────────────────────────────────────────────────────────┤
│ Date/Time       │ Product     │ Location    │ Type    │ Qty      │
│                 │             │             │         │ Change   │
│─────────────────────────────────────────────────────────────────│
│ Nov 18, 2:30 PM │ Ethiopia    │ Warehouse A │ Remove  │ -20      │
│ Sarah M.        │ Yirgacheffe │             │ Damaged │          │
│                 │ COF-ETH-001 │ 100 → 80    │ Reason  │ [View]   │
│─────────────────────────────────────────────────────────────────│
│ Nov 17, 10:15AM │ French      │ Warehouse A │ Add     │ +50      │
│ John D.         │ Press       │             │ Received│          │
│                 │ EQP-FRP-002 │ 25 → 75     │ PO-5432 │ [View]   │
│─────────────────────────────────────────────────────────────────│
│ Nov 16, 3:45 PM │ Coffee      │ Warehouse B │ Set     │ +5       │
│ System          │ Grinder     │             │ Count   │          │
│                 │ ACC-GRN-101 │ 15 → 20     │ Reconcile│[View]   │
└───────────────────────────────────────────────────────────────────┘
```

**Columns**:
1. **Date/Time**: When adjustment occurred
2. **User**: Who made adjustment (or "System")
3. **Product**: Product name and SKU
4. **Location**: Warehouse
5. **Type**: Add, Remove, Set
6. **Reason**: Brief reason or category
7. **Quantity Change**: +/- change and before → after
8. **Actions**: View detail

**Filters**:
- Date range (last 7 days, 30 days, 90 days, custom)
- Adjustment type (Add, Remove, Set)
- Reason category
- User
- Product/SKU

**View Adjustment Detail**:
Click [View] to see full adjustment record:
```
┌─────────────────────────────────────────────────────────────────┐
│ Adjustment Detail - ADJ-12345                           [×]     │
├─────────────────────────────────────────────────────────────────┤
│ Date: Nov 18, 2025 2:30 PM                                      │
│ User: Sarah M. (sarah@vaztechs.com)                             │
│                                                                 │
│ Product: Ethiopia Yirgacheffe - Whole Bean                     │
│ SKU: COF-ETH-001                                                │
│ Location: Warehouse A                                           │
│                                                                 │
│ Adjustment Type: Remove Stock                                  │
│ Reason: Damaged                                                 │
│ Reference: WH-DMG-2025-118                                      │
│                                                                 │
│ Quantity Before: 100 units                                      │
│ Adjustment: -20 units                                           │
│ Quantity After: 80 units                                        │
│                                                                 │
│ Notes:                                                          │
│ Items damaged during forklift accident. 20 units written off.  │
│ Disposed per company policy.                                    │
│                                                                 │
│ Cost Impact: $500.00 (20 units × $25.00)                       │
│                                                                 │
│ IP Address: 192.168.1.50                                        │
│                                                                 │
│                                              [Print] [Close]    │
└─────────────────────────────────────────────────────────────────┘
```

---

## Tab 5: Transfers

**Purpose**: Track stock transfers between locations

### Transfers Table

```
┌───────────────────────────────────────────────────────────────────┐
│ Stock Transfers                               [Export] [Filter ▾] │
├───────────────────────────────────────────────────────────────────┤
│ Date        │ Product     │ From → To   │ Qty │ Status │ Actions │
│─────────────────────────────────────────────────────────────────│
│ Nov 18      │ Colombia    │ Warehouse A │ 50  │ In     │ [View]  │
│ John D.     │ Supreme     │ → Warehouse B│     │ Transit│ [Receive]│
│             │ COF-COL-005 │             │     │ Track: │         │
│             │             │             │     │ TRK-001│         │
│─────────────────────────────────────────────────────────────────│
│ Nov 17      │ French      │ Warehouse B │ 10  │ Comp-  │ [View]  │
│ Sarah M.    │ Press       │ → Warehouse A│     │ leted  │         │
│             │ EQP-FRP-002 │             │     │ ✓      │         │
│─────────────────────────────────────────────────────────────────│
│ Nov 15      │ Tea         │ Warehouse A │ 25  │ Pending│ [View]  │
│ Mike R.     │ Chamomile   │ → Warehouse C│     │ ⏳     │ [Ship]  │
│             │ TEA-CHA-003 │ Scheduled:  │     │        │         │
│             │             │ Nov 20      │     │        │         │
└───────────────────────────────────────────────────────────────────┘
```

**Transfer Statuses**:
- **Pending**: Scheduled, not yet shipped
- **In Transit**: Shipped, tracking available
- **Completed**: Received at destination
- **Cancelled**: Transfer cancelled

**Actions**:
- **View**: View transfer detail
- **Receive**: Mark transfer as received (for In Transit items)
- **Ship**: Process pending transfer
- **Cancel**: Cancel pending transfer

**Transfer Detail Modal**:
```
┌─────────────────────────────────────────────────────────────────┐
│ Transfer Detail - TRF-12345                             [×]     │
├─────────────────────────────────────────────────────────────────┤
│ Status: In Transit 🚚                                           │
│                                                                 │
│ Product: Colombia Supreme - Bulk                                │
│ SKU: COF-COL-005                                                │
│ Quantity: 50 units                                              │
│                                                                 │
│ From: Warehouse A (New York, NY)                                │
│ To: Warehouse B (Los Angeles, CA)                               │
│                                                                 │
│ Shipped: Nov 18, 2025 by John D.                                │
│ Expected: Nov 22, 2025                                          │
│                                                                 │
│ Carrier: FedEx Ground                                           │
│ Tracking: 1234567890                                            │
│ [Track Shipment]                                                │
│                                                                 │
│ Reason: Rebalancing stock between locations                     │
│                                                                 │
│ Notes:                                                          │
│ Warehouse B running low, transferring excess from A.            │
│                                                                 │
│ Timeline:                                                       │
│ • Nov 18, 2:00 PM - Transfer created                            │
│ • Nov 18, 3:30 PM - Shipped from Warehouse A                    │
│ • Nov 19, 10:00 AM - In transit (Kansas City, MO)              │
│                                                                 │
│                           [Cancel Transfer] [Mark as Received]  │
└─────────────────────────────────────────────────────────────────┘
```

**Receive Transfer**:
When marking as received, confirm quantity received:
```
Quantity Sent: 50
Quantity Received: [50] (editable if discrepancy)
☐ Report discrepancy (if qty differs)
```

---

## Tab 6: Physical Counts

**Purpose**: Conduct and reconcile physical inventory counts

### Physical Counts List

```
┌───────────────────────────────────────────────────────────────────┐
│ Physical Inventory Counts                 [+ New Count] [Export]  │
├───────────────────────────────────────────────────────────────────┤
│ Count ID     │ Date         │ Location    │ Items   │ Status      │
│              │              │             │ Counted │             │
│─────────────────────────────────────────────────────────────────│
│ CNT-2025-011 │ Nov 1, 2025  │ Warehouse A │ 234/300 │ In Progress │
│              │ by Sarah M.  │             │ 78%     │ [Continue]  │
│─────────────────────────────────────────────────────────────────│
│ CNT-2025-010 │ Oct 1, 2025  │ Warehouse A │ 300/300 │ Completed ✓ │
│              │ by John D.   │             │ 100%    │ [View Report]│
│              │              │             │ Adj: 12 │             │
│─────────────────────────────────────────────────────────────────│
│ CNT-2025-009 │ Sep 15, 2025 │ Warehouse B │ 150/150 │ Completed ✓ │
│              │ by Mike R.   │             │ 100%    │ [View Report]│
│              │              │             │ Adj: 5  │             │
└───────────────────────────────────────────────────────────────────┘
```

**Count Statuses**:
- **Scheduled**: Future-dated count
- **In Progress**: Counting underway
- **Completed**: Count finished, adjustments applied
- **Cancelled**: Count cancelled

**Create New Count**:
Click [+ New Count] button:
```
┌─────────────────────────────────────────────────────────────────┐
│ Create Physical Inventory Count                        [×]     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Count Name:                                                     │
│ [November 2025 Full Count                            ]          │
│                                                                 │
│ Location: *                                                     │
│ [Warehouse A                                         ▾]         │
│                                                                 │
│ Count Type:                                                     │
│ ● Full Count (all items)                                        │
│ ○ Partial Count (selected items)                                │
│ ○ Cycle Count (by category)                                     │
│                                                                 │
│ Scheduled Date:                                                 │
│ [Nov 30, 2025                                        ]          │
│                                                                 │
│ Assigned To:                                                    │
│ [Sarah M.                                            ▾]         │
│                                                                 │
│ ☐ Freeze inventory during count (block adjustments)            │
│ ☐ Generate count sheets                                         │
│                                                                 │
│ Instructions:                                                   │
│ [Count all items in Warehouse A. Focus on high-value items.   │
│  Report any damaged goods.                                     ]│
│                                                                 │
│                               [Cancel] [Create Count]           │
└─────────────────────────────────────────────────────────────────┘
```

**Count Types**:
1. **Full Count**: All items in location
2. **Partial Count**: Selected products only
3. **Cycle Count**: By category or zone

### Conduct Physical Count

**Count Interface** (for in-progress counts):
```
┌───────────────────────────────────────────────────────────────────┐
│ Physical Count: CNT-2025-011                                      │
│ Warehouse A | Nov 1, 2025 | Assigned to: Sarah M.                │
│ Progress: 234/300 items (78%)          [Save] [Complete Count]   │
├───────────────────────────────────────────────────────────────────┤
│ Search or Scan: [Enter SKU or scan barcode...                  ] │
├───────────────────────────────────────────────────────────────────┤
│☐│ Product        │ SKU         │ System  │ Counted │ Variance   │
│ │                │             │ Qty     │ Qty     │            │
│─────────────────────────────────────────────────────────────────│
│✓│ [Image] Ethio- │ COF-ETH-001 │ 100     │ [98  ]  │ -2 ⚠️      │
│ │ pia Yirgacheffe│             │         │ ✓Counted│            │
│─────────────────────────────────────────────────────────────────│
│✓│ [Image] French │ EQP-FRP-002 │ 25      │ [25  ]  │ 0 ✓        │
│ │ Press Deluxe   │             │         │ ✓Counted│            │
│─────────────────────────────────────────────────────────────────│
│☐│ [Image] Coffee │ ACC-GRN-101 │ 15      │ [    ]  │ -          │
│ │ Grinder Elite  │             │         │ Not yet │            │
│─────────────────────────────────────────────────────────────────│
│☐│ [Image] Colom- │ COF-COL-005 │ 150     │ [155 ]  │ +5 ⚠️      │
│ │ bia Supreme    │             │         │ ✓Counted│            │
└───────────────────────────────────────────────────────────────────┘
```

**Count Process**:
1. **Scan/Search**: Scan barcode or search for SKU
2. **Enter Count**: Type physical quantity counted
3. **System Compares**: Calculates variance (Counted - System)
4. **Mark Counted**: Checkbox checked automatically
5. **Review Variances**: Items with discrepancies highlighted
6. **Complete Count**: Click "Complete Count" when all items counted

**Variance Indicators**:
- ✓ (Green): Exact match (variance = 0)
- ⚠️ (Orange): Small variance (±5 or < 10%)
- ❌ (Red): Large variance (> 10%)

### Complete Count & Apply Adjustments

**After clicking "Complete Count"**:
```
┌─────────────────────────────────────────────────────────────────┐
│ Complete Physical Count - CNT-2025-011                  [×]     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Count Summary:                                                  │
│ Items Counted: 300                                              │
│ Items Matched: 285 (95%)                                        │
│ Items with Variance: 15 (5%)                                    │
│                                                                 │
│ Variances Requiring Adjustment:                                │
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ SKU         │ Product    │ System │ Counted│ Variance│ Adj? ││
│ │─────────────────────────────────────────────────────────────││
│ │ COF-ETH-001 │ Ethiopia   │ 100    │ 98     │ -2      │ ☑    ││
│ │ COF-COL-005 │ Colombia   │ 150    │ 155    │ +5      │ ☑    ││
│ │ TEA-CHA-003 │ Chamomile  │ 30     │ 28     │ -2      │ ☑    ││
│ │ ...         │ ...        │ ...    │ ...    │ ...     │ ...  ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│ Total Adjustments:                                              │
│ Items to Adjust: 15                                             │
│ Total Units Added: 8                                            │
│ Total Units Removed: 7                                          │
│ Net Change: +1 unit                                             │
│                                                                 │
│ Value Impact: -$125.50                                          │
│                                                                 │
│ ☑ Apply all adjustments automatically                          │
│ ☐ Require manual review for variances > 10%                    │
│                                                                 │
│ Count Notes:                                                    │
│ [2 units of Ethiopia Yirgacheffe found damaged and written off.│
│  5 units of Colombia found in overflow area, not in system.   ]│
│                                                                 │
│                    [Cancel] [Apply Adjustments & Complete]      │
└─────────────────────────────────────────────────────────────────┘
```

**Post-Completion**:
1. Adjustments applied to inventory
2. Count report generated
3. Activity log updated
4. Email summary sent to stakeholders
5. Dashboard metrics updated

---

## Tab 7: Reports

**Purpose**: Generate and view inventory reports

### Reports Dashboard

```
┌───────────────────────────────────────────────────────────────────┐
│ Inventory Reports                                                 │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│ Standard Reports:                                                 │
│                                                                   │
│ ┌──────────────────────┐ ┌──────────────────────┐                │
│ │ 📊 Inventory         │ │ 📈 Stock Movement    │                │
│ │ Valuation Report     │ │ Report               │                │
│ │                      │ │                      │                │
│ │ Current total value  │ │ Inbound, outbound,   │                │
│ │ of all inventory     │ │ and adjustments      │                │
│ │                      │ │                      │                │
│ │ [Generate Report]    │ │ [Generate Report]    │                │
│ └──────────────────────┘ └──────────────────────┘                │
│                                                                   │
│ ┌──────────────────────┐ ┌──────────────────────┐                │
│ │ 🔄 Inventory         │ │ 📉 Slow-Moving       │                │
│ │ Turnover Report      │ │ Items Report         │                │
│ │                      │ │                      │                │
│ │ How fast inventory   │ │ Items with low sales │                │
│ │ sells and replenishes│ │ velocity             │                │
│ │                      │ │                      │                │
│ │ [Generate Report]    │ │ [Generate Report]    │                │
│ └──────────────────────┘ └──────────────────────┘                │
│                                                                   │
│ ┌──────────────────────┐ ┌──────────────────────┐                │
│ │ 🎯 ABC Analysis      │ │ 📦 Stock Forecast    │                │
│ │ Report               │ │ Report               │                │
│ │                      │ │                      │                │
│ │ Classify items by    │ │ Predicted stock needs│                │
│ │ value contribution   │ │ based on trends      │                │
│ │                      │ │                      │                │
│ │ [Generate Report]    │ │ [Generate Report]    │                │
│ └──────────────────────┘ └──────────────────────┘                │
│                                                                   │
│ Custom Report Builder:                                            │
│ [+ Create Custom Report]                                          │
│                                                                   │
│ Recent Reports:                                                   │
│ • Inventory Valuation - Nov 18, 2025                              │
│ • Stock Movement - Nov 15, 2025                                   │
│ • ABC Analysis - Nov 1, 2025                                      │
└───────────────────────────────────────────────────────────────────┘
```

### Report Types

#### 1. Inventory Valuation Report
- **Purpose**: Total value of inventory on hand
- **Calculation**: Sum of (Quantity × Cost) for all items
- **Breakdown**: By location, category, product
- **Format**: PDF, Excel
- **Fields**: Product, SKU, Qty, Cost, Value

#### 2. Stock Movement Report
- **Purpose**: Track inbound, outbound, adjustments
- **Period**: Date range selector
- **Breakdown**: By transaction type
- **Format**: PDF, Excel
- **Fields**: Date, Product, Type, Quantity, Balance

#### 3. Inventory Turnover Report
- **Purpose**: Measure how fast inventory sells
- **Calculation**: (Cost of Goods Sold / Average Inventory)
- **Insights**: High turnover = good, low turnover = overstock
- **Format**: PDF, Excel
- **Fields**: Product, Sales, Avg Inventory, Turnover Ratio

#### 4. Slow-Moving Items Report
- **Purpose**: Identify items with low sales velocity
- **Threshold**: Customizable (e.g., < 1 unit/month)
- **Recommendation**: Discount, bundle, discontinue
- **Format**: PDF, Excel
- **Fields**: Product, Qty, Last Sale Date, Velocity, Value

#### 5. ABC Analysis Report
- **Purpose**: Classify items by value contribution
- **Classification**:
  - **A Items**: 70-80% of value, 10-20% of items (high priority)
  - **B Items**: 15-25% of value, 30% of items (medium priority)
  - **C Items**: 5% of value, 50-60% of items (low priority)
- **Use**: Focus management attention on A items
- **Format**: PDF, Excel

#### 6. Stock Forecast Report
- **Purpose**: Predict future stock needs
- **Method**: Time series analysis, seasonal trends
- **Horizon**: 30, 60, 90 days
- **Recommendation**: Suggested reorder quantities and dates
- **Format**: PDF, Excel

---

## Right Sidebar (Optional)

**Sidebar for Inventory Insights** (300px, collapsible):
```
┌────────────────────────────┐
│ Inventory Insights         │
│ ──────────────────────────│
│ Quick Stats                │
│                            │
│ Total SKUs: 1,234          │
│ Total Units: 45,890        │
│ Total Value: $458,340      │
│                            │
│ Warehouse Breakdown        │
│ ──────────────────────────│
│ Warehouse A: 65%           │
│ ████████████████░░░        │
│                            │
│ Warehouse B: 25%           │
│ ██████░░░░░░░░░░░░         │
│                            │
│ Warehouse C: 10%           │
│ ███░░░░░░░░░░░░░░░         │
│                            │
│ Top Movers (This Week)     │
│ ──────────────────────────│
│ 1. Colombia Supreme (+200) │
│ 2. French Press (-45)      │
│ 3. Filters (+120)          │
│                            │
│ Alerts                     │
│ ──────────────────────────│
│ ⚠️ 47 items low on stock   │
│ ❌ 12 items out of stock   │
│ 🔄 3 transfers in transit  │
│                            │
│ [View All Alerts]          │
└────────────────────────────┘
```

---

## Workflows

### Workflow 1: Adjust Stock for Single Item

1. User navigates to All Items tab
2. Finds product (search or browse)
3. Clicks row Actions menu > "Adjust Stock"
4. Adjustment modal opens
5. Selects adjustment type (Add/Remove/Set)
6. Enters quantity
7. Selects reason from dropdown
8. (Optional) Adds reference number and notes
9. Clicks "Adjust Stock"
10. System validates (e.g., no negative inventory)
11. Adjustment applied
12. Inventory updated in real-time
13. Activity logged
14. Success toast: "Stock adjusted successfully"

### Workflow 2: Transfer Stock Between Warehouses

1. User navigates to All Items tab
2. Finds product with multi-location stock
3. Clicks Actions > "Transfer Stock"
4. Transfer modal opens
5. Selects "From" location (populated with available qty)
6. Selects "To" location
7. Enters quantity to transfer
8. Validates quantity doesn't exceed available
9. Selects transfer date (immediate or scheduled)
10. Enters reason and notes
11. Clicks "Transfer Stock"
12. Transfer record created
13. If immediate: Stock moved instantly
14. If scheduled: Transfer status = Pending
15. Email notifications sent (optional)
16. Activity logged
17. Success toast: "Transfer created successfully"

### Workflow 3: Conduct Physical Count

1. User clicks "Physical Counts" tab
2. Clicks "+ New Count" button
3. Fill out count details:
   - Name
   - Location
   - Type (Full, Partial, Cycle)
   - Date
   - Assigned user
4. Clicks "Create Count"
5. Count created with status = Scheduled
6. On count date, assigned user opens count
7. Clicks "Start Count" (status changes to In Progress)
8. User scans barcodes or searches SKUs
9. Enters physical count for each item
10. System calculates variance
11. Variances highlighted (orange/red)
12. When all items counted, clicks "Complete Count"
13. Review summary of variances
14. Select which variances to adjust
15. Clicks "Apply Adjustments & Complete"
16. Adjustments applied to inventory
17. Count status = Completed
18. Report generated
19. Email summary sent

### Workflow 4: Handle Low Stock Alert

1. System automatically checks inventory levels hourly
2. If Available < Reorder Point: Item flagged
3. Low Stock count badge updated
4. (Optional) Email alert sent to inventory manager
5. User clicks "Low Stock" tab
6. Sees list sorted by urgency (days to stockout)
7. Reviews item: Ethiopia Yirgacheffe
8. Available: 35, Reorder Point: 50
9. Days to stockout: 21 days
10. Suggested reorder qty: 100 units
11. User clicks "Quick Reorder"
12. Purchase order dialog opens (if PO integration exists)
13. PO pre-filled with suggested qty
14. User submits PO
15. PO created
16. "In Transit" column updated with incoming qty
17. When shipment arrives, receiving process updates inventory
18. Low stock alert cleared

### Workflow 5: Reconcile Physical Count Discrepancy

**Scenario**: Physical count shows 98 units, system shows 100

1. During count completion, user sees variance: -2
2. Variance flagged in red/orange
3. User reviews reason for discrepancy
4. Possible causes: Theft, damage, miscount, system error
5. User adds note: "2 units found damaged and discarded"
6. Checks checkbox to apply adjustment
7. Clicks "Apply Adjustments & Complete"
8. System creates adjustment record:
   - Type: Remove Stock
   - Reason: Physical Count Correction
   - Quantity: -2
   - Reference: CNT-2025-011
9. Inventory updated: 100 → 98
10. Count completed
11. Adjustment appears in Adjustments tab
12. Activity log updated

---

## Component Specifications

### Status Badges

**Stock Level Indicators**:
- **Healthy** ✓: Available > Reorder Point
  - Background: `#10B981` (green)
- **Low Stock** ⚠️: Available ≤ Reorder Point
  - Background: `#F59E0B` (orange)
- **Out of Stock** ❌: Available = 0
  - Background: `#EF4444` (red)

**Transfer Status**:
- Pending ⏳: `#F59E0B` (orange)
- In Transit 🚚: `#3B82F6` (blue)
- Completed ✓: `#10B981` (green)
- Cancelled: `#6B7280` (gray)

### Data Table
- **Row Height**: 60px (collapsed), auto (expanded)
- **Font**: 14px body, 12px secondary info
- **Hover**: Light gray background (#F9FAFB)
- **Select**: Checkbox with blue highlight
- **Expand**: Click row or expand icon

### Buttons
- **Primary**: Blue (#3B82F6) - Adjust Stock, Transfer Stock
- **Secondary**: Gray border - Export, Print Labels
- **Destructive**: Red (#EF4444) - Delete, Cancel

---

## Validation Rules

### Stock Adjustment
- **Quantity**: Must be positive integer
- **Remove Stock**: Cannot result in negative inventory
- **Reason**: Required for all adjustments
- **Location**: Required if multi-location

### Stock Transfer
- **From Location**: Must have sufficient available quantity
- **To Location**: Cannot be same as From
- **Quantity**: Must be > 0 and ≤ available
- **Date**: Cannot be in the past

### Reorder Point
- **Value**: Must be ≥ 0
- **Recommendation**: Typically 7-14 days of sales velocity

---

## Accessibility Requirements

### WCAG 2.1 Level AA Compliance

**Keyboard Navigation**:
- Tab through all interactive elements
- Arrow keys to navigate table rows
- Enter to expand row or open modal
- Space to select checkbox
- ESC to close modals

**Screen Reader Support**:
- Table headers announced
- Row data announced with context
- Status badges announced with full text
- Alerts announced with aria-live
- Form labels associated with inputs

**Visual Accessibility**:
- Color coding supplemented with icons and text
- Focus indicators visible (2px blue ring)
- Sufficient contrast (4.5:1 minimum)
- Text scalable to 200%

---

## Performance Requirements

### Load Time Targets
- **Initial Page Load**: <2 seconds
- **Tab Switch**: <500ms
- **Search/Filter**: <1 second
- **Export CSV**: <10 seconds for 10,000 rows
- **Adjustment Modal**: <300ms

### Optimization
- Paginate table at 25 rows per page
- Virtual scrolling for large datasets
- Lazy load images
- Debounce search input (300ms)
- Cache inventory data (5 minutes)

---

## Business Rules Enforced

### Inventory Management
- **BR-IT-001**: Inventory cannot go negative
- **BR-IT-002**: All adjustments must have reason
- **BR-IT-003**: Reserved inventory allocated to orders
- **BR-IT-004**: Available = On Hand - Reserved
- **BR-IT-005**: All inventory movements logged
- **BR-IT-006**: Physical counts required quarterly

### Multi-Warehouse
- **BR-MW-001**: Stock transfers tracked with audit trail
- **BR-MW-002**: Each location has separate stock counts
- **BR-MW-003**: Transfer cannot exceed available quantity

---

## Error States

### Insufficient Stock
```
Toast (Red):
❌ Cannot adjust stock
Removing 50 units would result in negative inventory.
Available: 25 units
```

### Transfer Failed
```
Toast (Red):
❌ Transfer failed
Insufficient stock at Warehouse A. Available: 25, Requested: 50
```

### Permission Denied
```
Modal:
⚠️ Permission Denied
You don't have permission to adjust inventory.
Contact your administrator.
```

---

## Success States

### Stock Adjusted
```
Toast (Green):
✓ Stock adjusted successfully
Ethiopia Yirgacheffe: 100 → 80 units (-20)
```

### Transfer Created
```
Toast (Green):
✓ Transfer created successfully
50 units Colombia Supreme: Warehouse A → Warehouse B
```

### Count Completed
```
Toast (Green):
✓ Physical count completed
300 items counted, 15 adjustments applied
[View Report]
```

---

## Technical Specifications

### API Endpoints (Examples)

**Get Inventory List**:
```
GET /api/admin/inventory?location=all&status=all&page=1
Response: {
  items: [...],
  total: 1234,
  page: 1,
  pages: 50
}
```

**Adjust Stock**:
```
POST /api/admin/inventory/adjust
Body: {
  sku: "COF-ETH-001",
  location: "warehouse-a",
  type: "remove",
  quantity: 20,
  reason: "damaged",
  notes: "Forklift accident"
}
Response: { success: true, inventory: {...} }
```

**Transfer Stock**:
```
POST /api/admin/inventory/transfer
Body: {
  sku: "COF-COL-005",
  fromLocation: "warehouse-a",
  toLocation: "warehouse-b",
  quantity: 50,
  date: "immediate",
  reason: "rebalancing"
}
Response: { success: true, transfer: {...} }
```

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial comprehensive screen design |

---

## Related Screens

- **ADMIN-PROD-001**: Products List (View products)
- **ADMIN-PROD-002**: Products Create/Edit (Edit product details)
- **ADMIN-ORD-001**: Orders List (View reserved inventory)
- **ADMIN-REP-001**: Reports Center (Generate inventory reports)

---

## Summary

The **Inventory Management** screen (ADMIN-INV-001) provides comprehensive inventory tracking and control across single or multiple warehouse locations.

**Key Features**:
- **Real-Time Stock Visibility**: Monitor inventory levels across all locations
- **Multi-Warehouse Support**: Track and allocate inventory per warehouse
- **Stock Adjustments**: Add, remove, or set inventory with audit trail
- **Stock Transfers**: Move inventory between locations
- **Low Stock Alerts**: Proactive notifications for items below reorder point
- **Physical Counts**: Conduct and reconcile inventory audits
- **Reserved Inventory**: See stock allocated to pending orders
- **Inventory Reports**: Valuation, turnover, ABC analysis, forecasting
- **Complete Audit Trail**: All movements logged with user, reason, timestamp

**Design Specifications**:
- ~45 pages of detailed specifications
- 7 tabs covering all inventory operations
- Robust filtering and search capabilities
- Bulk operations for efficiency
- Multi-warehouse support with per-location tracking
- WCAG 2.1 AA accessibility compliant
- High complexity, estimated 6-8 hours design time

This screen is essential for inventory managers, warehouse teams, and operations to maintain accurate stock levels and optimize inventory performance.