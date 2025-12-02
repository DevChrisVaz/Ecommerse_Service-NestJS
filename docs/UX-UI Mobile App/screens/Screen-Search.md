# Search Screen

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-SEARCH-001
- **Primary Use Case(s)**: UC-002 (Search Products)
- **Business Requirements**: BR-PC-001 to BR-PC-006
- **User Types**: Guest, Customer, B2B User
- **Access Level**: Public

## Screen Purpose
Enable users to search for products using text, voice, or barcode scanning. Provide search suggestions, recent searches, and trending searches to facilitate product discovery.

## User Stories
- As a shopper, I want to search for products so that I can quickly find what I need
- As a user, I want search suggestions so that I can type less
- As a customer, I want to see my recent searches so that I can quickly repeat searches
- As a shopper, I want voice search so that I can search hands-free

## Screen Layout Structure

### Header
- Back Button
- Search Input (auto-focused)
  - Placeholder: "Search products..."
  - Clear button (X) when text entered
- Voice Search Icon
- Barcode Scanner Icon
- Cancel/Close Button

### Main Content (Before Search)

**Recent Searches** (if user has search history):
- Section header: "Recent"
- List of recent search terms (last 10)
- Clock icon per item
- Delete individual search (swipe or X icon)
- "Clear All" button

**Trending Searches**:
- Section header: "Trending Now"
- List of popular search terms
- Trending up icon per item
- Tappable to execute search

**Popular Categories**:
- "Browse by Category"
- Grid of category shortcuts
- Category name and icon

**Search Suggestions** (as user types):
- Dropdown list below search bar
- Autocomplete suggestions
- Product suggestions with images
- Category suggestions
- Brand suggestions
- Highlighted matching text

### Main Content (After Search Executed)
- Navigate to Search Results Screen

## Components Hierarchy
```
SearchScreen
├── Header
│   ├── Back Button
│   ├── Search Input
│   │   ├── Search Icon
│   │   ├── Input Field
│   │   └── Clear Button
│   ├── Voice Search Icon
│   └── Barcode Icon
├── Content Container
│   ├── Recent Searches Section
│   │   ├── Section Header
│   │   ├── Recent Search Item (repeated)
│   │   │   ├── Clock Icon
│   │   │   ├── Search Term
│   │   │   └── Delete Icon
│   │   └── Clear All Button
│   ├── Trending Searches Section
│   │   ├── Section Header
│   │   └── Trending Item (repeated)
│   │       ├── Trending Icon
│   │       └── Search Term
│   ├── Popular Categories Grid
│   │   ├── Section Header
│   │   └── Category Shortcut (repeated)
│   └── Search Suggestions Dropdown (conditional)
│       └── Suggestion Item (repeated)
│           ├── Suggestion Text
│           └── Arrow Icon
```

## Screen States

### Default State (No Input)
- Search input focused, keyboard shown
- Recent searches displayed (if available)
- Trending searches shown
- Popular categories grid
- Suggestions hidden

### Typing State
- Suggestions dropdown appears
- Real-time autocomplete
- Recent and trending hidden
- Clear button visible

### Voice Search State
- Voice input modal overlay
- Microphone animation
- "Listening..." indicator
- Cancel voice option
- Transcription shown as user speaks

### Barcode Scanner State
- Camera view full screen
- Scan frame overlay
- "Point camera at barcode" instruction
- Cancel scanner option
- Flashlight toggle

### Empty State
- No recent searches: Hide that section
- No suggestions: "No results found"
- No trending: Hide trending section

## Interactive Elements

| Element | Type | Action | Destination/Result |
|---------|------|--------|-------------------|
| Back Button | Icon Button | Tap | Navigate back, dismiss keyboard |
| Search Input | Text Input | Type | Show suggestions, enable search |
| Clear Button | Icon Button | Tap | Clear input text |
| Voice Search Icon | Icon Button | Tap | Open voice search modal |
| Barcode Scanner Icon | Icon Button | Tap | Open camera scanner |
| Search (Keyboard) | Keyboard Action | Tap/Enter | Execute search, navigate to results |
| Recent Search Item | List Item | Tap | Execute search with that term |
| Delete Recent | Icon Button | Tap/Swipe | Remove from recent searches |
| Clear All Recent | Button | Tap | Clear all recent searches |
| Trending Item | List Item | Tap | Execute search with trending term |
| Category Shortcut | Button | Tap | Navigate to Category Products |
| Suggestion Item | List Item | Tap | Execute search or auto-complete |
| Cancel (Voice) | Button | Tap | Close voice modal |
| Cancel (Scanner) | Button | Tap | Close scanner |

## Data Requirements

### Data to Display
- Recent search history (user-specific)
- Trending search terms (global or personalized)
- Popular categories
- Search suggestions (products, categories, brands)
- Autocomplete results

### Data to Collect
- Search queries entered
- Suggestion selections
- Voice search transcriptions
- Barcode scan results
- Search abandonment (typed but didn't search)
- Time to result click

### Data Validation Rules
- Minimum search length: 1 character
- Maximum search length: 100 characters
- Barcode: Valid barcode format
- Voice: Clear audio required

## Navigation

### Entry Points
- Search icon from any screen
- Search bar tap from Home
- Search tab from bottom navigation
- Deep link for search query

### Exit Points
- Execute search → Search Results Screen
- Barcode scan → Product Detail Screen
- Category → Category Products Screen
- Back → Previous screen

## Responsive Behavior

### Mobile (<576px)
- Full-width search bar
- Keyboard takes bottom portion
- Suggestions full width

### Tablet (576px-992px)
- Centered search with max width
- Side-by-side recent and trending
- Larger suggestion dropdown

## Platform-Specific Considerations

### Mobile App Specific
- Auto-focus search input on screen load
- Keyboard type: Search (shows "Search" button)
- Voice search: Native speech recognition
- Barcode scanner: Camera access permission
- Haptic feedback on scan success
- Search persistence across app sessions
- Spotlight search integration (iOS)

## Accessibility Requirements
- Screen reader: "Search screen. Enter product name or scan barcode"
- Search input labeled "Search products"
- Voice search alternative for typing
- Barcode alternative text entry
- Minimum touch targets 44x44pt

## Performance Considerations
- Autocomplete: Debounced API calls (300ms)
- Suggestions: Client-side cache
- Recent searches: Local storage
- Trending: Cached for 1 hour
- Voice recognition: Native APIs
- Scanner: Optimized camera preview

## Related Screens
- [Search Results Screen](Screen-Search-Results.md)
- [Barcode Scanner Screen](Screen-Barcode-Scanner.md)
- [Product Detail Screen](Screen-Product-Detail.md)
- [Category Products Screen](Screen-Product-Listing.md)

## Design Notes
- Auto-focus enables immediate typing
- Suggestions prioritize products over terms
- Recent searches max 10 items
- Voice search for accessibility and convenience
- Barcode scanner for quick product lookup
- Search syncs across devices if logged in
- Popular categories change based on season/promotions
- Fuzzy matching for typos
- Search analytics for improving suggestions

## Wireframe Reference
- Mobile App Wireframes, Section 4.1: Search Screen
- Component Library: Search Bar, Suggestion List, Voice Modal, Scanner View
