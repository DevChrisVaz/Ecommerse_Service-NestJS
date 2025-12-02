# Search Results Screen

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-SEARCH-002
- **Primary Use Case(s)**: UC-002 (Search Products)
- **Business Requirements**: BR-PC-001 to BR-PC-006
- **User Types**: Guest, Customer, B2B User
- **Access Level**: Public

## Screen Purpose
Display products matching search query with filtering and sorting capabilities. Show relevant results with search refinement options and alternative suggestions if no results found.

## User Stories
- As a shopper, I want to see products matching my search so that I can find what I'm looking for
- As a user, I want to refine search results so that I can narrow down options
- As a customer, I want to see suggested alternatives if no results found
- As a shopper, I want to sort results so that I can find the best match

## Screen Layout Structure

### Header
- Back Button
- Search Bar (showing query, editable)
- Filter Icon
- Sort Icon
- Cart Icon

### Main Content
**Results Summary**: "X results for 'query'"

**Did You Mean?** (if spelling correction available): "Showing results for 'corrected'. Search instead for 'original'?"

**Active Filters** (if applied): Chip bar with active filters

**Product Grid**: Same as Product Listing Screen (2-column grid)

**No Results State**:
- "No results for 'query'"
- Suggestions: Check spelling, try different keywords
- Alternative products
- Browse categories link

## Components Hierarchy
```
SearchResultsScreen
├── Header (same as Product Listing)
├── Results Summary
├── Spelling Suggestion (conditional)
├── Active Filters Bar
├── Product Grid
├── No Results State (conditional)
└── Filter/Sort Sheets (same as Product Listing)
```

## Screen States

### Results Found
- Products displayed
- Filter and sort enabled
- Results count shown

### No Results
- Empty state message
- Suggestions displayed
- Browse alternatives

### Filtering
- Same as Product Listing Screen

## Interactive Elements

Same as Product Listing Screen, plus:

| Element | Type | Action | Destination/Result |
|---------|------|--------|-------------------|
| Search Bar | Input | Tap | Edit search query, show suggestions |
| Spelling Suggestion | Link | Tap | Execute suggested search |
| Original Query Link | Link | Tap | Show original query results |
| Browse Categories | Link | Tap | Navigate to Category Browse |

## Data Requirements

### Data to Display
- Search query
- Product results
- Results count
- Spelling suggestions
- Alternative products
- Filters and sorts

### Data to Collect
- Search queries
- Result clicks
- Filters applied
- Time to first click
- Search refinements
- Zero-result searches

## Navigation

### Entry Points
- Execute search from Search Screen
- Search bar edit from any screen
- Deep link with search query

### Exit Points
- Product tap → Product Detail
- Edit search → Return to Search Screen
- Filter/Sort → Bottom sheets
- Category → Category Products

## Related Screens
- [Search Screen](Screen-Search.md)
- [Product Listing Screen](Screen-Product-Listing.md)
- [Product Detail Screen](Screen-Product-Detail.md)
- [Filter Bottom Sheet](Screen-Filter-Bottom-Sheet.md)

## Design Notes
- Same layout as Product Listing for consistency
- Search bar editable to refine search
- Spell check and suggestions
- Related searches shown for zero results
- Recently viewed section if no results
- Track searches for improving algorithms

## Wireframe Reference
- Mobile App Wireframes, Section 4.2: Search Results
- Component Library: Product Grid, Search Bar
