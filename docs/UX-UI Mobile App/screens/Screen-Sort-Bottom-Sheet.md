# Sort Bottom Sheet

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-PROD-SORT-001
- **Primary Use Case(s)**: UC-001 (Browse Product Catalog)
- **Business Requirements**: BR-PC-001
- **User Types**: Guest, Customer, B2B User
- **Access Level**: Public

## Screen Purpose
Modal bottom sheet for selecting product sort order. Provides quick access to common sorting options for product lists.

## User Stories
- As a shopper, I want to sort by price so that I can find the cheapest or most expensive items
- As a customer, I want to sort by rating so that I can see the best-reviewed products first
- As a user, I want to sort by newest so that I can discover recent additions

## Screen Layout Structure

### Sheet Header
- Title: "Sort By"
- Close button

### Sort Options (Radio List)
- Recommended (default)
- Price: Low to High
- Price: High to Low
- Newest Arrivals
- Customer Rating
- Best Selling
- Name: A-Z
- Name: Z-A

### Footer
- Apply button (primary)

## Components Hierarchy
```
SortBottomSheet
├── Sheet Header
│   ├── Title
│   └── Close Button
├── Sort Options List
│   └── Radio Option (repeated)
│       ├── Radio Button
│       ├── Sort Label
│       └── Selected Indicator
└── Footer
    └── Apply Button
```

## Screen States

### Default
- "Recommended" selected
- All options visible

### Selection Changed
- New option selected (radio)
- Previous selection cleared
- Apply button enabled

## Interactive Elements

| Element | Type | Action | Result |
|---------|------|--------|--------|
| Close Button | Icon Button | Tap | Dismiss without applying |
| Sort Option | Radio Button | Tap | Select sort option |
| Apply Button | Button | Tap | Apply sort, close sheet, refresh products |

## Data Requirements

### Data to Display
- Available sort options
- Currently selected sort

### Data to Collect
- Selected sort option
- Sort preference analytics

## Platform-Specific Considerations

### Mobile App Specific
- Smooth sheet animation
- Drag to dismiss
- Quick apply (tap to apply and close)

## Accessibility Requirements
- Screen reader: "Sort options. Currently sorted by X"
- Radio group semantics
- Selected option announced

## Performance Considerations
- Instant UI update
- Product list refresh on apply

## Related Screens
- [Product Listing Screen](Screen-Product-Listing.md)
- [Search Results Screen](Screen-Search-Results.md)

## Design Notes
- Remember last sort preference
- Quick dismiss after selection (optional)
- Show currently active sort on icon badge

## Wireframe Reference
- Mobile App Wireframes, Section 5.2: Sort Sheet
