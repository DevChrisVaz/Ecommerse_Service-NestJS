# Product Listing Screen

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-CAT-002
- **Primary Use Case(s)**: UC-001 (Browse Product Catalog), UC-002 (Search Products)
- **Business Requirements**: BR-PC-001 to BR-PC-006, BR-PM-002
- **User Types**: Guest, Customer, B2B User
- **Access Level**: Public

## Screen Purpose
Display filtered and sorted product lists from categories, search results, or collections. Enable users to refine results, compare products, and navigate to product details efficiently.

## User Stories
- As a shopper, I want to view products in a category so that I can browse relevant items
- As a user, I want to filter products so that I can find exactly what I need
- As a customer, I want to sort products so that I can see items by price, rating, or newness
- As a shopper, I want to quickly add products to cart from the list so that I can shop efficiently

## Screen Layout Structure

### Header
- Back Button
- Category/Collection Title
- Search Icon (switch to search)
- Cart Icon with badge
- Filter Icon (opens filter sheet)
- Sort Icon (opens sort sheet)

### Main Content
**Active Filters Bar** (if filters applied):
- Horizontal scrollable chips
- Each filter shown as dismissible chip
- "Clear All" button

**Results Count**: "Showing X products"

**Product Grid/List**:
- Toggle between grid (2 columns) and list view
- Product cards with:
  - Product image
  - Wishlist icon
  - Product name
  - Price (current and original if discounted)
  - Rating stars and review count
  - Discount badge
  - Quick Add to Cart button (grid view)
  - Stock status (if low or out of stock)

**Load More**: Infinite scroll or pagination

**Empty State**: "No products found. Try adjusting filters"

### Bottom Sheet Modals
**Filter Sheet**:
- Price range slider
- Brand checkboxes
- Size checkboxes (if apparel)
- Color swatches
- Rating filter
- Availability toggle
- Category-specific filters
- Apply and Reset buttons

**Sort Sheet**:
- Recommended (default)
- Price: Low to High
- Price: High to Low
- Newest Arrivals
- Customer Rating
- Best Selling
- Alphabetical A-Z

## Components Hierarchy
```
ProductListingScreen
├── Header
│   ├── Back Button
│   ├── Title
│   ├── Search Icon
│   ├── Cart Icon
│   ├── Filter Icon
│   └── Sort Icon
├── Active Filters Bar (conditional)
│   ├── Filter Chip (repeated)
│   └── Clear All Button
├── Results Count
├── View Toggle (Grid/List)
├── Product Grid/List
│   └── Product Card (repeated)
│       ├── Product Image
│       ├── Wishlist Icon
│       ├── Badge (Sale/New)
│       ├── Product Name
│       ├── Rating Component
│       ├── Price Display
│       ├── Stock Status
│       └── Add to Cart Button
├── Load More Indicator
├── Filter Bottom Sheet (modal)
│   ├── Sheet Header
│   ├── Filter Sections (expandable)
│   ├── Apply Button
│   └── Reset Button
└── Sort Bottom Sheet (modal)
    ├── Sheet Header
    └── Sort Options (radio buttons)
```

## Screen States

### Default State
- Products loaded in grid view
- Default sort applied (Recommended)
- No filters active
- Scroll position at top

### Loading State
- Skeleton cards for products
- Loading shimmer effect
- Filter and sort disabled during load

### Filtered State
- Active filters shown in chips bar
- Results count updates
- Products refresh
- Filter icon shows active indicator (badge/color)

### Empty State
- "No products found" message
- Suggestions to modify filters
- "Clear Filters" button
- Browse other categories link

### Error State
- "Unable to load products" message
- Retry button
- Show cached results if available

## Interactive Elements

| Element | Type | Action | Destination/Result |
|---------|------|--------|-------------------|
| Back Button | Icon Button | Tap | Navigate to previous screen |
| Search Icon | Icon Button | Tap | Navigate to Search Screen |
| Filter Icon | Icon Button | Tap | Open Filter Bottom Sheet |
| Sort Icon | Icon Button | Tap | Open Sort Bottom Sheet |
| View Toggle | Toggle Button | Tap | Switch between grid and list view |
| Filter Chip | Chip | Tap (X icon) | Remove filter, refresh results |
| Clear All | Button | Tap | Remove all filters, show all products |
| Product Card | Card | Tap | Navigate to Product Detail Screen |
| Wishlist Icon | Icon Button | Tap | Add/remove from wishlist |
| Add to Cart | Button | Tap | Add to cart, show toast |
| Price Range Slider | Slider | Drag | Filter products by price |
| Filter Checkboxes | Checkbox | Tap | Select/deselect filter |
| Apply Filters | Button | Tap | Close sheet, refresh products |
| Reset Filters | Button | Tap | Clear all filters |
| Sort Option | Radio Button | Tap | Select sort, close sheet, refresh |
| Scroll | Gesture | Scroll Down | Load more products (infinite scroll) |

## Data Requirements

### Data to Display
- Product list (ID, name, image, price, rating)
- Category/collection name
- Available filters (brands, sizes, colors, price range)
- Results count
- Active filters
- Product stock status

### Data to Collect
- Selected filters
- Selected sort option
- View preference (grid/list)
- Product interactions (views, clicks)
- Add to cart actions
- Wishlist additions

### Data Validation Rules
- Price range: Min cannot exceed max
- Filters: Valid combinations only
- Products: Available inventory only (unless "show out of stock" enabled)

## Navigation

### Entry Points
- Category tap from Home or Category Browser
- Search results
- Collection/Deal page
- Brand page
- Filter/refine from Product Detail

### Exit Points
- Product tap → Product Detail Screen
- Search → Search Screen
- Cart → Shopping Cart Screen
- Back → Previous screen
- Filter by Brand → Brand Products

## Responsive Behavior

### Mobile (<576px)
- 2-column grid
- Compact product cards
- Full-width bottom sheets

### Tablet (576px-992px)
- 3-column grid
- Larger product cards
- Side panel for filters (instead of bottom sheet)

## Platform-Specific Considerations

### Mobile App Specific
- Pull-to-refresh to reload products
- Smooth scroll performance (virtualized list)
- Quick add to cart with haptic feedback
- Swipe actions on list view (wishlist, compare)
- Prefetch product detail for likely taps
- Cache product list for back navigation

## Accessibility Requirements
- Screen reader: "Product listing. X products found"
- Product cards announce all info
- Filter sheet: Focus management
- Sort options: Radio group semantics
- Touch targets: 44x44pt minimum

## Performance Considerations
- Initial load: 20-30 products
- Infinite scroll: Load 20 more per scroll
- Image lazy loading
- Virtual scrolling for large lists
- Filter/sort: Optimistic UI updates
- Cache API responses
- Debounce filter changes

## Related Screens
- [Product Detail Screen](Screen-Product-Detail.md)
- [Filter Bottom Sheet](Screen-Filter-Bottom-Sheet.md)
- [Sort Bottom Sheet](Screen-Sort-Bottom-Sheet.md)
- [Shopping Cart Screen](Screen-Shopping-Cart.md)
- [Category Browse Screen](Screen-Category-Browse.md)
- [Search Results Screen](Screen-Search-Results.md)

## Design Notes
- Grid view default for browsing
- List view shows more product details
- Sticky filter/sort bar on scroll
- Show filter count on icon when active
- Remember user view preference
- Quick add shows size selection for apparel
- Out-of-stock items shown at bottom or hidden option
- Infinite scroll preferred over pagination
- Show "Back to top" button after scrolling
- Preserve scroll position on back navigation

## Wireframe Reference
- Mobile App Wireframes, Section 3.2: Product Listing
- Component Library: Product Card, Filter Sheet, Sort Sheet
