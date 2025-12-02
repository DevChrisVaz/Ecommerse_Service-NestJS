# Admin Panel Screen: Products Create/Edit

## Screen Information
- **Screen ID**: ADMIN-PROD-002
- **Screen Name**: Product Create/Edit Form
- **Related Use Case**: UC-016 (Manage Products - Admin)
- **User Role**: Administrator, Store Manager, Content Editor
- **Access Level**: Requires product management permissions
- **Navigation Path**: Dashboard → Products → Add New Product (or Edit Product)

---

## Screen Purpose

The Product Create/Edit screen provides a comprehensive form for creating new products or editing existing ones. It supports:
- All product types (physical, digital, services, bundles)
- Product variants with unlimited combinations
- Rich media upload and management
- Pricing and inventory configuration
- SEO and visibility settings
- Auto-save functionality to prevent data loss

---

## Screen Layout

### Overall Structure
```
┌──────────────────────────────────────────────────────────────────┐
│ Sidebar  │  Header Bar                                           │
│ (260px)  ├───────────────────────────────────────────────────────┤
│          │  [← Back] Add New Product              [Save] [Publish]│
│          │                                                        │
│          │  ┌─────────────────────────┐ ┌───────────────────────┐│
│          │  │                         │ │                       ││
│          │  │  Main Content Area      │ │  Sidebar (Actions)    ││
│          │  │  (Form Sections)        │ │                       ││
│          │  │                         │ │  • Product Status     ││
│          │  │  • Basic Information    │ │  • Visibility         ││
│          │  │  • Product Media        │ │  • Organization       ││
│          │  │  • Pricing              │ │  • Preview            ││
│          │  │  • Inventory            │ │                       ││
│          │  │  • Variants             │ │                       ││
│          │  │  • Shipping             │ │                       ││
│          │  │  • SEO                  │ │                       ││
│          │  │  • Advanced             │ │                       ││
│          │  │                         │ │                       ││
│          │  └─────────────────────────┘ └───────────────────────┘│
│          │                                                        │
│          │  ┌──────────────────────────────────────────────────┐ │
│          │  │ [Discard Changes]           [Save Draft] [Publish]│ │
│          │  └──────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
```

**Layout Specifications**:
- **Main Content**: 65% width (max 900px)
- **Right Sidebar**: 35% width (max 400px)
- Gap between: 24px
- Padding: 24px
- Background: #F8FAFC

---

## Top Action Bar

**Specifications**:
- Position: Sticky top (below header)
- Background: White
- Border bottom: 1px solid #E2E8F0
- Padding: 16px 24px
- Z-index: 100
- Display: Flex (space-between)

**Left Section**:
```
[← Back] Add New Product
```
- **Back Button**:
  - Icon: Left arrow
  - Text: "Back"
  - Color: #64748B
  - Hover: #3B82F6
  - Click: Return to products list (with unsaved changes warning)

- **Title**:
  - Text: "Add New Product" or "Edit: [Product Name]"
  - Font size: 20px
  - Font weight: 600
  - Color: #0F172A

**Right Section**:
```
[Auto-saved at 2:34 PM]  [Preview] [Save Draft] [Publish]
```

- **Auto-save Indicator**:
  - Text: "Auto-saved at [time]" or "Saving..."
  - Font size: 12px
  - Color: #64748B
  - Icon: Checkmark or spinner

- **Preview Button**:
  - Background: White
  - Border: 1px solid #CBD5E1
  - Padding: 8px 16px
  - Icon: Eye icon
  - Opens product preview in new tab

- **Save Draft Button**:
  - Background: White
  - Border: 1px solid #CBD5E1
  - Padding: 8px 16px
  - Color: #475569

- **Publish Button**:
  - Background: #3B82F6
  - Color: White
  - Padding: 8px 24px
  - Font weight: 600
  - For edit mode: "Update" or "Publish Changes"

---

## Main Content Area - Form Sections

### Section 1: Basic Information

```
┌─── Basic Information ──────────────────────────────────────┐
│                                                            │
│ Product Name *                                             │
│ ┌────────────────────────────────────────────────────────┐│
│ │ Wireless Bluetooth Headphones                          ││
│ └────────────────────────────────────────────────────────┘│
│ 0/200 characters                                           │
│                                                            │
│ Description *                                              │
│ ┌────────────────────────────────────────────────────────┐│
│ │ [Rich Text Editor]                                     ││
│ │  B I U  [Link] [Image] [List] [Quote]                 ││
│ │  ───────────────────────────────────────────────────  ││
│ │                                                        ││
│ │  Premium wireless headphones with active noise        ││
│ │  cancellation...                                       ││
│ │                                                        ││
│ └────────────────────────────────────────────────────────┘│
│                                                            │
│ Product Type *                                             │
│ ○ Physical Product  ○ Digital Product  ○ Service          │
│                                                            │
│ ┌──────────────────┬──────────────────┬─────────────────┐ │
│ │ SKU *            │ Barcode (UPC)    │ Brand           │ │
│ │ WHB-2024-001     │ 123456789012     │ AudioTech       │ │
│ └──────────────────┴──────────────────┴─────────────────┘ │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

**Field Specifications**:

**Product Name**:
- Input type: Text
- Required: Yes
- Max length: 200 characters
- Character counter below
- Real-time validation
- Error: "Product name is required"

**Description**:
- Component: Rich text editor
- Required: Yes
- Min height: 200px
- Max height: Expandable
- Features:
  - Bold, Italic, Underline
  - Links (with URL validation)
  - Images (inline upload)
  - Bulleted/numbered lists
  - Blockquote
  - Code blocks
  - Headings (H2, H3, H4)
- Toolbar: Sticky when scrolling

**Product Type**:
- Input type: Radio buttons
- Required: Yes
- Options:
  - Physical Product (default)
  - Digital Product
  - Service
- Affects: Which sections show (shipping for physical, download for digital, booking for service)

**SKU**:
- Input type: Text
- Required: Yes
- Pattern: Alphanumeric, hyphens allowed
- Validation: Must be unique
- Auto-generate option
- Real-time availability check

**Barcode**:
- Input type: Text
- Optional
- Pattern: Numeric
- Validation: UPC/EAN format

**Brand**:
- Input type: Autocomplete dropdown
- Optional
- Can create new brand inline
- Searchable list of existing brands

---

### Section 2: Product Media

```
┌─── Product Media ──────────────────────────────────────────┐
│                                                            │
│ Images                                                     │
│ ┌────────────────────────────────────────────────────────┐│
│ │          Drag images here or click to browse           ││
│ │                   [Upload Icon]                        ││
│ │                                                        ││
│ │        Recommended: 2048x2048px, JPG or PNG            ││
│ │              Maximum size: 10MB per image              ││
│ └────────────────────────────────────────────────────────┘│
│                                                            │
│ Uploaded Images (Drag to reorder)                         │
│ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐                       │
│ │[★] │ │    │ │    │ │    │ │    │                       │
│ │IMG1│ │IMG2│ │IMG3│ │IMG4│ │IMG5│                       │
│ │ × ││ │ × ││ │ × ││ │ × ││ │ × │                       │
│ └────┘ └────┘ └────┘ └────┘ └────┘                       │
│ Primary                                                    │
│                                                            │
│ Product Video (Optional)                                   │
│ ┌────────────────────────────────────────────────────────┐│
│ │ YouTube/Vimeo URL or upload video                      ││
│ └────────────────────────────────────────────────────────┘│
│                                                            │
└────────────────────────────────────────────────────────────┘
```

**Upload Area Specifications**:
- Min height: 200px
- Border: 2px dashed #CBD5E1
- Border radius: 8px
- Background: #F9FAFB
- Hover state: Border #3B82F6, background #EFF6FF
- Drag active: Border solid, background #DBEAFE

**Upload Functionality**:
- Drag and drop support
- Multi-file selection
- File types: JPG, PNG, WebP, GIF
- Max size: 10MB per file
- Max files: 20 images
- Auto-compression option
- Progress bar during upload

**Image Thumbnail Grid**:
- Display: Grid (5 columns)
- Gap: 12px
- Image size: 120x120px
- Border radius: 8px
- Border: 2px solid transparent

**Thumbnail Features**:
- **Star Icon**: Set as primary (featured image)
- **Remove Icon**: X button on hover (top right)
- **Drag Handle**: Grid pattern icon (center)
- **Hover**: Border blue, shadow
- **Primary**: Border #3B82F6, star filled

**Reorder Behavior**:
- Drag thumbnail to new position
- Ghost image during drag
- Drop zones highlighted
- Auto-save order

**Video Upload**:
- YouTube URL validation
- Vimeo URL validation
- Or direct upload (MP4, max 100MB)
- Thumbnail auto-generated
- Preview playback

---

### Section 3: Pricing

```
┌─── Pricing ────────────────────────────────────────────────┐
│                                                            │
│ ┌──────────────┬──────────────────┬────────────────────┐  │
│ │ Price *      │ Compare at Price │ Cost per Item      │  │
│ │ $ 149.99     │ $ 199.99         │ $ 75.00            │  │
│ └──────────────┴──────────────────┴────────────────────┘  │
│                                                            │
│ ☑ Charge tax on this product                              │
│                                                            │
│ Tax Class                                                  │
│ [Standard Rate ▼]                                         │
│                                                            │
│ Pricing Tiers (B2B/Volume Discounts)                      │
│ ┌─────────────────────────────────────────────────────┐   │
│ │ Quantity  │ Price per Unit  │ Discount │ [Actions] │   │
│ ├─────────────────────────────────────────────────────┤   │
│ │ 1-9       │ $149.99        │ 0%       │    ⋮      │   │
│ │ 10-49     │ $139.99        │ 7%       │    ⋮      │   │
│ │ 50+       │ $129.99        │ 13%      │    ⋮      │   │
│ └─────────────────────────────────────────────────────┘   │
│ [+ Add Tier]                                               │
│                                                            │
│ Sale Scheduling (Optional)                                 │
│ ☐ Schedule sale price                                      │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

**Price Fields**:
- **Price** (Required):
  - Input: Number with currency symbol
  - Validation: Must be ≥ 0
  - Format: $X,XXX.XX
  - Real-time profit margin calculation

- **Compare at Price** (Optional):
  - Shows "was" price
  - Must be > Price
  - Displays discount percentage
  - Strikethrough on frontend

- **Cost per Item** (Optional):
  - For internal tracking
  - Not shown to customers
  - Profit margin = (Price - Cost) / Price
  - Display: "Margin: 50%"

**Tax Settings**:
- Checkbox: Charge tax
- Tax class dropdown (Standard, Reduced, Zero-rated)
- Link to tax configuration

**Pricing Tiers Table**:
- Quantity ranges
- Price per unit
- Auto-calculated discount %
- Add/remove tiers
- Validation: No overlapping ranges
- Applies to B2B customers

**Sale Scheduling**:
- Enable checkbox
- Date/time picker (start and end)
- Sale price input
- Auto-activate/deactivate

---

### Section 4: Inventory

```
┌─── Inventory ──────────────────────────────────────────────┐
│                                                            │
│ ☑ Track inventory for this product                        │
│                                                            │
│ ┌─────────────────┬──────────────────┬──────────────────┐ │
│ │ Stock Quantity  │ Low Stock Alert  │ Stock Status     │ │
│ │      145        │        20        │ [In Stock ▼]    │ │
│ └─────────────────┴──────────────────┴──────────────────┘ │
│                                                            │
│ ☑ Continue selling when out of stock (Backorders)         │
│                                                            │
│ Warehouse Location (Multi-warehouse)                       │
│ ┌─────────────────────────────────────────────────────┐   │
│ │ Warehouse      │ Available │ Reserved │ [Actions]  │   │
│ ├─────────────────────────────────────────────────────┤   │
│ │ Main Warehouse │    100    │    5     │     ⋮      │   │
│ │ West Coast     │     45    │    0     │     ⋮      │   │
│ └─────────────────────────────────────────────────────┘   │
│                                                            │
│ Stock Keeping Unit (SKU) per Warehouse                     │
│ ☐ Track SKU separately by location                        │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

**Track Inventory Checkbox**:
- Enables/disables inventory tracking
- When disabled: Shows as "In stock" always
- Useful for services or made-to-order

**Stock Quantity**:
- Input: Number (integer)
- Shows total across warehouses
- Real-time updates
- Cannot be negative

**Low Stock Alert**:
- Threshold number
- Triggers notification
- Shows in dashboard alerts
- Default: 10

**Stock Status**:
- Dropdown: In Stock, Low Stock, Out of Stock, On Backorder
- Auto-updates based on quantity
- Manual override option

**Backorders Checkbox**:
- Allow purchases when out of stock
- Shows "Available on backorder" to customers
- Expected date field appears

**Warehouse Allocation Table**:
- List of all warehouses
- Allocate stock per location
- Reserved column (for pending orders)
- Actions: Adjust, Transfer
- Total must match stock quantity

---

### Section 5: Variants (Product Options)

```
┌─── Product Variants ───────────────────────────────────────┐
│                                                            │
│ This product has multiple options like size or color      │
│ ☐ Enable product variants                                 │
│                                                            │
│ [When enabled - expands to show:]                         │
│                                                            │
│ Variant Options                                            │
│ ┌────────────────────────────────────────────────────────┐│
│ │ Option 1: Size                                         ││
│ │ Values: Small, Medium, Large, XL           [Edit]      ││
│ ├────────────────────────────────────────────────────────┤│
│ │ Option 2: Color                                        ││
│ │ Values: Black, White, Blue, Red            [Edit]      ││
│ └────────────────────────────────────────────────────────┘│
│ [+ Add Another Option]                                     │
│                                                            │
│ Variant Combinations (12 variants)                        │
│ [Generate Variants] [Bulk Edit]                           │
│                                                            │
│ ┌────────────────────────────────────────────────────────┐│
│ │Variant      │SKU       │Price  │Stock│Image│[Actions] ││
│ ├────────────────────────────────────────────────────────┤│
│ │Small/Black  │WH-SM-BK  │$149.99│ 10  │[img]│    ⋮    ││
│ │Small/White  │WH-SM-WH  │$149.99│ 15  │[img]│    ⋮    ││
│ │Small/Blue   │WH-SM-BL  │$149.99│  8  │[img]│    ⋮    ││
│ │Medium/Black │WH-MD-BK  │$149.99│ 20  │[img]│    ⋮    ││
│ │... (8 more variants)                                   ││
│ └────────────────────────────────────────────────────────┘│
│                                                            │
└────────────────────────────────────────────────────────────┘
```

**Enable Variants Checkbox**:
- Toggles variant functionality
- When enabled: Collapses main price/inventory
- Shows variant configuration UI

**Variant Options**:
- Add up to 3 option types (Size, Color, Material, etc.)
- Each option has multiple values
- Edit modal for each option
- Drag to reorder options

**Generate Variants**:
- Button creates all combinations
- Example: 4 sizes × 3 colors = 12 variants
- Inherits base price and settings
- Can be edited individually

**Variant Table**:
- Shows all variant combinations
- Columns:
  - Variant name (option values)
  - SKU (auto-generated or custom)
  - Price (can differ from base)
  - Stock quantity
  - Image (variant-specific)
  - Actions (edit, delete)

**Bulk Edit**:
- Update multiple variants at once
- Adjust prices by percentage
- Set same stock level
- Apply tags

**Variant Row Actions**:
- Edit: Inline editor or modal
- Delete: Remove variant
- Duplicate: Create similar variant
- Set featured: Primary variant

---

### Section 6: Shipping (Physical Products Only)

```
┌─── Shipping ───────────────────────────────────────────────┐
│                                                            │
│ ☑ This is a physical product                              │
│                                                            │
│ ┌──────────────┬──────────────┬──────────────┬──────────┐ │
│ │ Weight (lb)  │ Length (in)  │ Width (in)   │ Height   │ │
│ │    2.5       │     10       │      8       │    4     │ │
│ └──────────────┴──────────────┴──────────────┴──────────┘ │
│                                                            │
│ Shipping Class                                             │
│ [Standard Shipping ▼]                                     │
│ ○ Standard  ○ Express  ○ Heavy Item  ○ Fragile            │
│                                                            │
│ ☐ Free shipping on this product                           │
│                                                            │
│ Shipping Restrictions                                      │
│ ☐ Do not ship to P.O. Boxes                               │
│ ☐ Signature required on delivery                          │
│                                                            │
│ Countries/Regions                                          │
│ ○ Ship to all countries                                   │
│ ○ Ship to specific countries [Select Countries]           │
│ ○ Do not ship internationally                             │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

**Physical Product Checkbox**:
- Auto-checked for physical product type
- Shows/hides shipping section

**Dimensions**:
- Weight: Number input (lb or kg)
- Length, Width, Height: Numbers (in or cm)
- Used for shipping rate calculation
- Volumetric weight calculation

**Shipping Class**:
- Predefined classes
- Affects shipping rates
- Can add custom classes

**Free Shipping**:
- Checkbox override
- Always free for this product
- Even if cart minimum not met

**Restrictions**:
- P.O. Box exclusion
- Signature requirement
- Hazmat designation
- Age verification

**Geographic Shipping**:
- All countries (default)
- Specific countries (multi-select)
- No international shipping

---

### Section 7: SEO & Search

```
┌─── SEO & Search ───────────────────────────────────────────┐
│                                                            │
│ URL Handle                                                 │
│ ┌────────────────────────────────────────────────────────┐│
│ │ /products/wireless-bluetooth-headphones                ││
│ └────────────────────────────────────────────────────────┘│
│ Auto-generated from product name  [Edit]                   │
│                                                            │
│ Meta Title (60 characters recommended)                     │
│ ┌────────────────────────────────────────────────────────┐│
│ │ Wireless Bluetooth Headphones - Premium Audio          ││
│ └────────────────────────────────────────────────────────┘│
│ 52/60 characters                                           │
│                                                            │
│ Meta Description (160 characters recommended)              │
│ ┌────────────────────────────────────────────────────────┐│
│ │ Experience crystal clear sound with our wireless       ││
│ │ Bluetooth headphones featuring active noise            ││
│ │ cancellation and 30-hour battery life.                 ││
│ └────────────────────────────────────────────────────────┘│
│ 145/160 characters                                         │
│                                                            │
│ Search Keywords (comma-separated)                          │
│ ┌────────────────────────────────────────────────────────┐│
│ │ bluetooth, wireless, headphones, audio, music          ││
│ └────────────────────────────────────────────────────────┘│
│                                                            │
│ Preview in Search Results                                  │
│ ┌────────────────────────────────────────────────────────┐│
│ │ 🔗 yourstore.com/products/wireless-bluetooth-headp...  ││
│ │ Wireless Bluetooth Headphones - Premium Audio          ││
│ │ Experience crystal clear sound with our wireless...    ││
│ └────────────────────────────────────────────────────────┘│
│                                                            │
└────────────────────────────────────────────────────────────┘
```

**URL Handle**:
- Auto-generated from product name
- Editable (with validation)
- Must be unique
- Lowercase, hyphens only
- Real-time availability check

**Meta Title**:
- Recommended: 60 characters
- Character counter
- Preview updates live
- Defaults to product name

**Meta Description**:
- Recommended: 160 characters
- Textarea input
- Character counter
- SEO score indicator

**Search Keywords**:
- Comma-separated tags
- Improves internal search
- Not visible to customers
- Suggestions based on category

**Search Preview**:
- Live preview
- Shows how it appears in Google
- URL, title, description
- Truncation indicator

---

### Section 8: Advanced Options

```
┌─── Advanced Options ───────────────────────────────────────┐
│                                                            │
│ Related Products                                           │
│ [Select Products...] ┌──────────────────────────────────┐ │
│                      │ Selected (3):                    │ │
│                      │ • Wireless Earbuds               │ │
│                      │ • Headphone Case                 │ │
│                      │ • Audio Cable                    │ │
│                      └──────────────────────────────────┘ │
│                                                            │
│ Upsell Products (Shown at checkout)                        │
│ [Select Products...]                                       │
│                                                            │
│ Tags                                                       │
│ [Select or Create Tags...]                                 │
│ Selected: #summer2024 #wireless #premium                   │
│                                                            │
│ Custom Fields (Key-Value Pairs)                            │
│ ┌──────────────────┬────────────────────────────────────┐ │
│ │ Field Name       │ Value                       [×]    │ │
│ ├──────────────────┼────────────────────────────────────┤ │
│ │ Warranty         │ 2 years                     [×]    │ │
│ │ Bluetooth Ver.   │ 5.2                         [×]    │ │
│ └──────────────────┴────────────────────────────────────┘ │
│ [+ Add Custom Field]                                       │
│                                                            │
│ Product Condition                                          │
│ ○ New  ○ Refurbished  ○ Used                              │
│                                                            │
│ Age Restriction                                            │
│ ☐ Require age verification (18+)                          │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

**Related Products**:
- Multi-select dropdown
- Shown on product page
- "You may also like" section
- Drag to reorder

**Upsell Products**:
- Similar to related
- Shown at checkout
- "Complete your purchase"
- Increases AOV

**Tags**:
- Multi-select or create new
- Used for filtering/search
- Customer-visible
- Auto-suggestions

**Custom Fields**:
- Key-value pairs
- Unlimited fields
- Displayed in product specs
- Examples: Material, Dimensions, Features

**Product Condition**:
- New (default)
- Refurbished
- Used
- Shown to customers

**Age Restriction**:
- Checkbox for 18+ products
- Verification at checkout
- Compliance requirement

---

## Right Sidebar - Quick Actions

```
┌─── Product Status ──────────────┐
│                                 │
│ Status                          │
│ [Active ▼]                      │
│                                 │
│ Visibility                      │
│ ○ Visible                       │
│ ○ Hidden                        │
│ ○ Schedule                      │
│                                 │
│ Publish Date                    │
│ [Nov 19, 2025 2:30 PM]          │
│                                 │
│ [Set to Draft]                  │
│                                 │
└─────────────────────────────────┘

┌─── Organization ────────────────┐
│                                 │
│ Product Category *              │
│ [Select Category ▼]             │
│ Electronics > Headphones        │
│                                 │
│ Additional Categories           │
│ [+ Add Category]                │
│                                 │
│ Collections                     │
│ [+ Add to Collection]           │
│ • Summer Sale 2024              │
│ • New Arrivals                  │
│                                 │
└─────────────────────────────────┘

┌─── Preview ─────────────────────┐
│                                 │
│ ┌─────────────────────────────┐│
│ │                             ││
│ │    [Product Image]          ││
│ │                             ││
│ │  Wireless Bluetooth...      ││
│ │  $149.99                    ││
│ │                             ││
│ └─────────────────────────────┘│
│                                 │
│ [Preview on Store →]            │
│                                 │
└─────────────────────────────────┘
```

**Product Status**:
- Dropdown: Active, Draft, Archived
- Controls product visibility
- Active: Available for purchase
- Draft: Not visible to customers
- Archived: Historical record

**Visibility**:
- Radio buttons
- Visible: Shows on store
- Hidden: URL accessible only
- Schedule: Set future publish date

**Publish Date**:
- Date/time picker
- Defaults to now
- Schedule for future
- Shows timezone

**Organization**:
- Primary category (required)
- Multi-level category tree
- Additional categories (optional)
- Collections (optional grouping)

**Preview**:
- Thumbnail of product
- Key info (name, price)
- Button opens frontend preview
- Updates as form changes

---

## Bottom Sticky Footer

```
┌────────────────────────────────────────────────────────────┐
│ [Discard Changes]          Auto-saved  [Save Draft] [Publish]│
└────────────────────────────────────────────────────────────┘
```

**Specifications**:
- Position: Sticky bottom
- Background: White
- Border top: 1px solid #E2E8F0
- Padding: 16px 24px
- Box shadow: 0 -4px 6px rgba(0,0,0,0.05)
- Z-index: 100

**Buttons**:

**Discard Changes** (Left):
- Background: White
- Border: 1px solid #E5E7EB
- Color: #64748B
- Confirmation dialog before discard

**Save Draft** (Right):
- Background: White
- Border: 1px solid #CBD5E1
- Color: #475569
- Saves without publishing

**Publish** (Right):
- Background: #3B82F6
- Color: White
- Font weight: 600
- Validation before publish

---

## Interaction Flows

### Flow 1: Create New Physical Product
1. User clicks "Add New Product" from products list
2. Form loads with empty fields
3. User fills basic information:
   - Name: "Wireless Bluetooth Headphones"
   - Type: Physical Product
   - Description: Rich text content
   - SKU: Auto-generated "WBH-2024-001"
4. User uploads 5 product images
5. Sets first image as primary (star icon)
6. User enters pricing:
   - Price: $149.99
   - Compare price: $199.99 (25% off)
   - Cost: $75.00
7. User configures inventory:
   - Track inventory: enabled
   - Quantity: 145
   - Low stock alert: 20
8. User adds shipping details:
   - Weight: 2.5 lb
   - Dimensions: 10 × 8 × 4 in
9. User selects category: Electronics > Headphones
10. Auto-save triggers every 30 seconds
11. User clicks "Publish"
12. Validation runs
13. Success toast: "Product published successfully"
14. Redirect to product detail or list

### Flow 2: Create Product with Variants
1. User creates base product (steps 1-5 from Flow 1)
2. User enables "Product Variants" checkbox
3. Base price/inventory sections collapse
4. User adds variant options:
   - Option 1: Size (Small, Medium, Large, XL)
   - Option 2: Color (Black, White, Blue)
5. User clicks "Generate Variants"
6. System creates 12 variants (4 sizes × 3 colors)
7. Variant table appears with all combinations
8. User bulk edits variants:
   - Sets base price: $149.99 for all
   - Adjusts stock quantities individually
9. User adds variant-specific SKUs:
   - WBH-SM-BK, WBH-SM-WH, etc.
10. User uploads images for color variants
11. User publishes product
12. Success confirmation

### Flow 3: Edit Existing Product
1. User navigates from products list (edit button)
2. Form loads with existing product data
3. Loading state shows while fetching
4. All fields populated
5. User makes changes:
   - Updates price from $149.99 to $129.99
   - Adds new image
6. Auto-save indicator shows "Saving..."
7. After 2 seconds: "Auto-saved at 2:34 PM"
8. User clicks "Update"
9. Changes published immediately
10. Success toast notification
11. Option to stay or return to list

### Flow 4: Save as Draft
1. User partially fills product form
2. Not ready to publish
3. User clicks "Save Draft"
4. Validation runs (relaxed - only requires name)
5. Product saved with status: Draft
6. Success: "Draft saved"
7. User can return later to complete
8. Draft shows in products list with badge

### Flow 5: Discard Changes
1. User editing product
2. Makes several changes
3. User clicks "Discard Changes"
4. Confirmation dialog appears:
   - "Discard unsaved changes?"
   - "This cannot be undone"
   - [Cancel] [Discard]
5. User confirms discard
6. Form resets to last saved state
7. Or returns to products list
8. Toast: "Changes discarded"

---

## Validation Rules

### Required Fields
- Product name
- Product type
- At least one image
- Price (or variant prices)
- SKU
- Category

### Field Validation
- **Product Name**: 3-200 characters
- **SKU**: Unique, alphanumeric
- **Price**: Number ≥ 0
- **Compare Price**: If set, must be > Price
- **Weight/Dimensions**: Numbers > 0
- **Stock**: Integer ≥ 0
- **Email**: Valid format (if used)
- **URL**: Valid format

### Business Rules
- Cannot publish without required fields
- Draft can be saved with minimal info
- SKU uniqueness check (real-time)
- Variant combinations must be unique
- At least one warehouse if multi-location
- Price tiers cannot overlap

---

## Auto-Save Functionality

**Behavior**:
- Triggers: Every 30 seconds
- Only if changes detected
- Runs in background
- No user interruption

**Visual Indicators**:
- "Saving...": Spinner icon, gray text
- "Auto-saved at [time]": Checkmark icon, green text
- "Save failed": X icon, red text, "Retry" button

**Storage**:
- Saved as draft state
- Recoverable if browser crashes
- Persists across sessions
- Conflict resolution if multiple tabs

---

## Error Handling

### Validation Errors
```
┌────────────────────────────────────┐
│ ⚠ Please fix the following errors:│
│                                    │
│ • Product name is required         │
│ • SKU "WBH-001" already exists     │
│ • Price must be greater than $0    │
│ • At least one image required      │
│                                    │
│ [Scroll to First Error]            │
└────────────────────────────────────┘
```
- Appears at top of form
- Lists all errors
- Links scroll to error field
- Red border on error fields
- Inline error messages

### Save Errors
- Toast notification (red)
- "Failed to save product"
- Reason: Network error, server error
- Action: "Try Again" button
- Changes preserved in browser

### Image Upload Errors
- File too large: "Max 10MB per image"
- Invalid format: "JPG, PNG, WebP only"
- Upload failed: "Network error, retry"
- Progress bar shows upload status

---

## Keyboard Shortcuts

- `Ctrl+S`: Save draft
- `Ctrl+Shift+P`: Publish
- `Ctrl+Shift+D`: Discard changes
- `Ctrl+K`: Focus search (if in list)
- `Esc`: Close modals/dialogs
- `Tab`: Navigate between fields

---

## Accessibility

- **Screen Readers**:
  - Form labels properly associated
  - Error messages announced
  - Required fields indicated
  - Section headings (H2, H3)

- **Keyboard Navigation**:
  - Logical tab order
  - All interactive elements accessible
  - Skip links to sections
  - Focus indicators visible

- **ARIA Attributes**:
  - aria-required on required fields
  - aria-invalid on errors
  - aria-describedby for help text
  - role="alert" for errors

- **Color Contrast**:
  - All text meets WCAG AA
  - Error states not color-only
  - Focus indicators high contrast

---

## Performance

- Initial form load: <2 seconds
- Auto-save: <1 second
- Image upload: <5 seconds per image
- Validation: <500ms
- Form submission: <3 seconds
- Rich text editor: <1 second to load

---

## Mobile Considerations

- Minimum width: 768px
- Responsive column layout
- Touch-friendly inputs
- Mobile image upload support
- Simplified on small screens
- Warning on very small screens

---

## Related Screens

- **Screen-Products-List.md**: Return to products list
- **Screen-Inventory-Management.md**: Advanced inventory
- **Screen-Analytics-Reports.md**: Product performance

---

## Business Rules Applied

- BR-PC-001: Unlimited variant support
- BR-PC-002: Multiple categorization
- BR-PC-003: Physical and digital types
- BR-PC-004: Service products
- BR-PC-005: Bundle products (in variants)
- BR-PC-006: Visibility controls
- BR-PM-001: Multiple pricing strategies
- SKU must be unique
- Active products visible to customers
- Draft products only visible to admins

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial comprehensive screen design |
