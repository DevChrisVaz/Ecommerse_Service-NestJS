# Filter Bottom Sheet

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-PROD-FILTER-001
- **Primary Use Case(s)**: UC-001 (Browse Product Catalog), UC-002 (Search Products)
- **Business Requirements**: BR-PC-001, BR-PC-006
- **User Types**: Guest, Customer, B2B User
- **Access Level**: Public

## Screen Purpose
Modal bottom sheet for filtering product lists by various criteria including price, brand, category attributes, ratings, and availability.

## User Stories
- As a shopper, I want to filter products by price so that I can find items within my budget
- As a user, I want to filter by brand so that I can shop my preferred brands
- As a customer, I want to see only available items so that I don't waste time on out-of-stock products

## Screen Layout Structure

### Sheet Header
- Title: "Filters"
- Close button (X)
- Reset all link

### Filter Sections (Expandable Accordions)

**Price Range**:
- Dual-handle slider
- Min and max price inputs
- Price range label

**Brands**:
- Search brands input
- Checkbox list
- Show more/less
- Selected count badge

**Categories** (if applicable):
- Checkbox tree
- Subcategory expansion

**Size** (if apparel/shoes):
- Chip/button selectors
- Visual size guide link

**Color**:
- Color swatches
- Multi-select

**Rating**:
- Star rating chips (4+ stars, 3+ stars, etc.)
- Single select

**Availability**:
- In Stock Only toggle
- Include Out of Stock toggle

**Product Attributes** (category-specific):
- Material, Features, etc.
- Checkboxes or dropdowns

### Footer
- Results count: "Show X Products"
- Apply button (primary)
- Reset button (secondary)

## Components Hierarchy
```
FilterBottomSheet
├── Sheet Header
│   ├── Title
│   ├── Close Button
│   └── Reset Link
├── Scrollable Content
│   ├── Price Range Section
│   │   ├── Section Header (expandable)
│   │   ├── Dual Slider
│   │   └── Price Inputs
│   ├── Brand Section
│   │   ├── Section Header
│   │   ├── Brand Search
│   │   └── Checkbox List
│   ├── Size Section
│   │   └── Size Chips
│   ├── Color Section
│   │   └── Color Swatches
│   ├── Rating Section
│   │   └── Rating Chips
│   └── Availability Section
│       └── Toggles
└── Footer
    ├── Results Count
    ├── Apply Button
    └── Reset Button
```

## Screen States

### Default
- All sections collapsed except first
- No filters selected
- Apply shows total results

### Active Filters
- Sections with selections expanded
- Selected items highlighted
- Results count updates live

### Applying
- Brief loading state
- Sheet dismisses
- Product list refreshes

## Interactive Elements

| Element | Type | Action | Result |
|---------|------|--------|--------|
| Close Button | Icon Button | Tap | Dismiss sheet without applying |
| Reset Link | Link | Tap | Clear all selections |
| Section Header | Button | Tap | Expand/collapse section |
| Price Slider | Slider | Drag | Update price range |
| Brand Checkbox | Checkbox | Tap | Select/deselect brand |
| Size Chip | Chip | Tap | Select size |
| Color Swatch | Button | Tap | Select color |
| Rating Chip | Chip | Tap | Select rating filter |
| Toggle | Switch | Tap | Toggle availability |
| Apply Button | Button | Tap | Apply filters, close sheet |
| Reset Button | Button | Tap | Clear filters, keep sheet open |

## Data Requirements

### Data to Display
- Available brands
- Size options (category-specific)
- Color options
- Price range (min/max from products)
- Rating distribution

### Data to Collect
- Selected filters
- Filter combinations
- Most used filters
- Filter application timing

## Platform-Specific Considerations

### Mobile App Specific
- Smooth sheet animation
- Drag to dismiss
- Haptic feedback on selections
- Handle keyboard for price inputs

## Accessibility Requirements
- Screen reader announces filter changes
- Focus management within sheet
- Escape/back dismisses sheet

## Performance Considerations
- Results count updates optimistically
- Debounce price slider changes
- Virtualized brand list if >50 brands

## Related Screens
- [Product Listing Screen](Screen-Product-Listing.md)
- [Search Results Screen](Screen-Search-Results.md)

## Design Notes
- Remember filter state within session
- Show applied filter count on filter icon
- Smart defaults based on user preferences
- Category-specific filters appear dynamically

## Wireframe Reference
- Mobile App Wireframes, Section 5.1: Filter Sheet
