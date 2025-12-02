# Home Screen (Logged Out)

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-HOME-001
- **Primary Use Case(s)**: UC-001 (Browse Product Catalog), UC-002 (Search Products)
- **Business Requirements**: BR-PC-001 to BR-PC-006, BR-PM-002
- **User Types**: Guest, Unauthenticated User
- **Access Level**: Public

## Screen Purpose
This is the landing screen for first-time and logged-out users. It provides product discovery, search functionality, and encourages account creation while allowing guest browsing. The screen showcases featured products, promotional banners, and easy navigation to product categories.

## User Stories
- As a guest user, I want to browse featured products so that I can discover interesting items without logging in
- As a new visitor, I want to understand the value proposition so that I can decide whether to create an account
- As a guest shopper, I want to search for products so that I can quickly find what I need
- As a potential customer, I want to see promotions and deals so that I can take advantage of special offers

## Screen Layout Structure

### Header
- **Logo/Brand**: Centered or left-aligned app logo
- **Location Selector**: City/region with dropdown (for local availability)
- **Account Icon**: Shows "Sign In" CTA
- **Cart Icon**: With item count badge (if guest has items)

### Main Content Area
**Welcome Banner** (Dismissible):
- Promotional banner for new users
- "Sign Up & Get 20% Off" CTA
- Image-based with overlay text

**Search Bar**:
- Prominent search input with icon
- Placeholder: "Search products..."
- Voice search icon
- Barcode scanner icon

**Category Grid**:
- Visual category tiles (2 columns)
- Category image and label
- Tap to navigate to category

**Featured Products Section**:
- Horizontal scrollable carousel
- Product cards with image, name, price
- "New Arrivals" badge
- Heart icon for wishlist (prompts login)

**Deals & Promotions Section**:
- Banner or card-based layout
- Countdown timer for flash sales
- "Shop Now" CTA buttons

**Shop by Brand**:
- Horizontal scrollable brand logos
- Tap to view brand products

**Trending Products**:
- Grid layout (2 columns)
- Vertical scroll
- Infinite scroll loading

**Personalized Recommendations** (if enabled):
- "Popular in [Location]"
- Algorithm-based suggestions

### Footer/Bottom Navigation
- **Tab Bar** (5 items):
  - Home (selected)
  - Shop (categories icon)
  - Search (magnifying glass)
  - Cart (shopping cart with badge)
  - Account (user icon)

## Components Hierarchy
```
HomeScreen (Logged Out)
├── Header Component
│   ├── Logo/Brand
│   ├── Location Selector Dropdown
│   ├── Sign In Button
│   └── Cart Icon with Badge
├── Main Content (Scrollable)
│   ├── Welcome Banner Component
│   │   ├── Background Image
│   │   ├── Promotional Text
│   │   └── Sign Up CTA Button
│   ├── Search Bar Component
│   │   ├── Search Input
│   │   ├── Voice Search Button
│   │   └── Barcode Scanner Button
│   ├── Category Grid Component
│   │   └── Category Card (repeated)
│   │       ├── Category Image
│   │       └── Category Label
│   ├── Featured Products Carousel
│   │   └── Product Card (repeated)
│   │       ├── Product Image
│   │       ├── Wishlist Icon
│   │       ├── Product Name
│   │       └── Price Display
│   ├── Deals Section Component
│   │   ├── Banner Image
│   │   ├── Countdown Timer
│   │   └── Shop Now Button
│   ├── Brand Carousel Component
│   │   └── Brand Logo (repeated)
│   └── Trending Products Grid
│       └── Product Card (repeated)
└── Bottom Navigation Bar
    ├── Home Tab (Active)
    ├── Shop Tab
    ├── Search Tab
    ├── Cart Tab
    └── Account Tab
```

## Screen States

### Default State
- Shows all sections with sample/featured content
- Search bar ready for input
- All interactive elements enabled
- Bottom navigation visible
- Welcome banner displayed (if not dismissed)

### Loading State
- Skeleton screens for product carousels
- Loading shimmer effect on grids
- Search bar disabled during initial load
- Category grid shows placeholder cards
- Pull-to-refresh indicator at top

### Empty State
- Rare on home screen
- If no featured products: "Check back soon for new products"
- Fallback banner if promotional content fails to load
- Default categories always shown

### Error State
- Network error banner at top
- "Unable to load content" message
- Retry button
- Cached content shown if available
- Critical sections (search, categories) remain functional

### Success State (After Action)
- Product added to cart: Toast notification "Added to cart" with undo option
- Wishlist action (requires login): Redirect to login screen with return intent

## Interactive Elements

| Element | Type | Action | Destination/Result |
|---------|------|--------|-------------------|
| Sign In Button | Button | Tap | Navigate to Login Screen |
| Location Selector | Dropdown | Tap | Show location picker modal |
| Search Bar | Input Field | Tap | Navigate to Search Screen |
| Voice Search Icon | Button | Tap | Open voice input modal |
| Barcode Scanner Icon | Button | Tap | Open camera scanner screen |
| Category Card | Card/Button | Tap | Navigate to Category Products Screen |
| Product Card | Card | Tap | Navigate to Product Detail Screen |
| Wishlist Icon | Icon Button | Tap | Prompt login or add to wishlist |
| Add to Cart (Quick) | Button | Tap | Add product to cart, show toast |
| Deals Banner | Card/Banner | Tap | Navigate to Deals Collection Screen |
| Brand Logo | Image Button | Tap | Navigate to Brand Products Screen |
| Welcome Banner Close | Icon Button | Tap | Dismiss banner, save preference |
| Pull Down | Gesture | Pull-to-refresh | Reload home content |
| Bottom Nav Item | Tab Button | Tap | Navigate to respective screen |

## Data Requirements

### Data to Display
- User location (for personalization)
- Featured product list (IDs, names, images, prices)
- Category list (IDs, names, images)
- Promotional banners (images, text, CTAs, links)
- Trending products (based on analytics)
- Brand list (logos, names)
- Flash sale timer data
- Cart item count (if guest cart exists)

### Data to Collect (if input screen)
- Search queries (when user types)
- Location selection (if changed)
- Category/product tap analytics
- Banner interaction metrics
- Scroll depth tracking

### Data Validation Rules
- Location must be from valid city list
- Search queries: minimum 1 character
- Product prices displayed in user's currency
- Promotional content must have valid date ranges

## Navigation

### Entry Points
- App launch (first screen for logged-out users)
- Logout from any screen returns here
- Tab bar "Home" button from any screen
- Deep link from external source (opens this first for logged-out)
- Back navigation from category/search screens

### Exit Points
- Tap category → Category Products Screen
- Tap product → Product Detail Screen
- Tap search → Search Screen
- Tap sign in → Login Screen
- Tap bottom nav Shop → Category Browser Screen
- Tap bottom nav Search → Search Screen
- Tap bottom nav Cart → Shopping Cart Screen
- Tap bottom nav Account → Login/Account Screen
- Tap brand → Brand Products Screen
- Tap deals banner → Promotional Collection Screen

### Navigation Patterns
- Bottom tab navigation always visible
- Swipe down pulls to refresh
- Scroll up hides welcome banner (auto-dismiss after scroll)
- Back button (Android) or swipe (iOS) not applicable (root screen)
- Deep linking supported for promotional campaigns

## Responsive Behavior (for Mobile App)

### Mobile (<576px - Small Phones)
- Search bar full width with stacked icons below
- Category grid: 2 columns with smaller images
- Product cards: 2 per row in grid sections
- Featured carousel: 1.5 products visible (peek next)
- Reduced padding for more content visibility
- Banner images: Mobile-optimized aspect ratio (16:9)

### Tablet (576px-992px)
- Search bar with icons inline
- Category grid: 3-4 columns
- Product cards: 3 per row in grid sections
- Featured carousel: 2.5 products visible
- Increased padding for better spacing
- Banner images: Wider aspect ratio (21:9)

### Desktop (992px+ - If Web Version)
- Not applicable for mobile app
- App redirects to web version on desktop browsers

## Platform-Specific Considerations

### Mobile App Specific
- **Pull-to-refresh**: Standard mobile gesture for content refresh
- **Swipe gestures**: Horizontal swipe on carousels for navigation
- **Haptic feedback**: Light tap feedback on button presses
- **Status bar**: Transparent or light background
- **Safe area insets**: Respect notch/dynamic island (iOS), navigation bar (Android)
- **Dark mode support**: All colors adjust to dark theme if enabled
- **Push notification prompt**: "Allow notifications for deals" banner (iOS)
- **App Clips (iOS)**: Quick access to specific product categories
- **Widgets**: Home screen widget shows featured deals
- **3D Touch/Haptic Touch (iOS)**: Quick actions on product cards

### Accessibility Features
- **VoiceOver/TalkBack**: "Home screen. Featured products and categories."
- **Dynamic Type**: All text scales with system font size
- **Contrast**: Minimum 4.5:1 for text on backgrounds
- **Touch targets**: Minimum 44x44pt for all interactive elements
- **Alternative text**: All images have descriptive alt text
- **Semantic labels**: "Search for products button", "Add to wishlist button"
- **Focus order**: Logical top-to-bottom, left-to-right
- **Screen reader announcements**: New content loaded, cart updated

## Accessibility Requirements
- **Screen reader announcements**:
  - "Welcome to [App Name]. Browse featured products and deals."
  - Product cards: "Product name, price, add to wishlist, add to cart"
  - Banner: "Sign up and get 20% off your first order"
- **Keyboard navigation**: N/A (touch-based mobile app)
- **Focus management**: Focus moves to search when search icon tapped
- **Color contrast requirements**: All text meets WCAG 2.1 AA (4.5:1)
- **Touch target sizes**: All buttons minimum 44x44pt (iOS), 48x48dp (Android)

## Performance Considerations
- **Load time targets**: <2 seconds for initial render
- **Image optimization**: WebP format, lazy loading below fold
- **Animation performance**: 60fps for scrolling and transitions
- **Data pagination/lazy loading**: Infinite scroll for trending products
- **Cache strategy**: Featured products cached for 1 hour
- **Network efficiency**: Bundle API calls on initial load
- **Memory management**: Release carousel images not in viewport
- **Background fetch**: Pre-load trending products for faster display

## Related Screens
- [Login Screen](Screen-Login.md) - When user taps sign in
- [Search Screen](Screen-Search.md) - When user taps search bar
- [Product Detail Screen](Screen-Product-Detail.md) - When user taps product
- [Category Products Screen](Screen-Category-Products.md) - When user taps category
- [Shopping Cart Screen](Screen-Shopping-Cart.md) - When user taps cart icon
- [Home Screen Logged In](Screen-Home-LoggedIn.md) - After user logs in

## Design Notes
- Welcome banner should be persistent but dismissible (don't show again option)
- Location detection should request permission with clear explanation
- Guest cart persists for 7 days or until checkout
- Promotional content should rotate based on time of day
- Category images should be consistent aspect ratio
- Product images should be optimized for mobile (max 800px width)
- Consider A/B testing different home layouts for conversion
- Flash sale timer should update in real-time
- Skeleton screens match final layout to prevent jank

## Wireframe Reference
- Refer to Mobile App Wireframes document, Section 2.1: Home Screen (Logged Out)
- Component Library reference: Search Bar, Product Card, Category Card, Bottom Navigation
