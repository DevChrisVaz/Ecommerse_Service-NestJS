# Home Screen (Logged In)

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-HOME-002
- **Primary Use Case(s)**: UC-001 (Browse Product Catalog), UC-002 (Search Products), UC-006 (Customer Login)
- **Business Requirements**: BR-PC-001 to BR-PC-006, BR-PM-002, BR-CS-001 to BR-CS-005
- **User Types**: Authenticated Customer (B2C)
- **Access Level**: Authenticated

## Screen Purpose
Personalized home screen for logged-in customers, displaying customized product recommendations, order tracking, personalized deals, and quick access to account features. Enhances user experience through personalization based on browsing history, past purchases, and customer segment.

## User Stories
- As a logged-in customer, I want to see personalized recommendations so that I can discover products relevant to my interests
- As a returning customer, I want to quickly reorder previous purchases so that I can save time
- As a customer, I want to track my current orders so that I know when they will arrive
- As a loyal customer, I want to see exclusive deals so that I can benefit from my membership
- As a customer, I want quick access to my wishlist so that I can easily purchase saved items

## Screen Layout Structure

### Header
- **Greeting**: "Hi, [Customer First Name]"
- **Loyalty Tier Badge**: (if applicable) Gold/Silver/Bronze icon
- **Location Selector**: City/region with dropdown
- **Notification Bell**: With badge count for unread notifications
- **Cart Icon**: With item count badge

### Main Content Area
**Order Status Card** (if active orders exist):
- Card showing most recent active order
- Order number and product thumbnail
- Delivery progress bar
- Estimated delivery date
- "Track Order" CTA button
- "View All Orders" link

**Quick Actions Row**:
- Grid of icon buttons (4-5 items):
  - Reorder (repeat last order)
  - Wishlist (heart icon with count)
  - Track Orders
  - Scan Barcode
  - Your Subscriptions (if applicable)

**Search Bar**:
- Prominent search input with icon
- Placeholder: "What are you looking for today?"
- Voice search icon
- Barcode scanner icon
- Recent search suggestions dropdown

**Personalized Recommendations Section**:
- "Recommended for You" header
- Horizontal scrollable carousel
- Product cards tailored to user preferences
- Based on browsing history and purchases

**Continue Shopping Section**:
- "Recently Viewed" products
- Horizontal scrollable carousel
- Quick "Add to Cart" on cards

**Exclusive Deals for You**:
- Personalized promotions based on customer segment
- Banner or card layout
- Member-exclusive badges
- Countdown timer for limited offers

**Category Shortcuts**:
- Personalized category suggestions
- Based on frequently browsed categories
- Visual category tiles (2 columns)
- Category image and label

**Reorder Section**:
- "Buy Again" header
- Horizontal carousel of previously purchased products
- One-click reorder button
- "See All" link to order history

**New Arrivals in Your Favorites**:
- New products in preferred categories
- Grid layout (2 columns)
- "New" badges

**Flash Sales Section**:
- Limited-time deals
- Countdown timer
- Urgency messaging ("Only 2 hours left!")
- "Shop Now" CTAs

**Trending in [Location]**:
- Popular products in user's area
- Horizontal carousel
- Social proof ("X people bought this today")

**Subscription Reminders** (if applicable):
- Next delivery date
- Modify subscription link
- View subscription details

### Footer/Bottom Navigation
- **Tab Bar** (5 items):
  - Home (selected)
  - Shop (categories icon)
  - Search (magnifying glass)
  - Cart (shopping cart with badge)
  - Account (user icon)

## Components Hierarchy
```
HomeScreen (Logged In)
├── Header Component
│   ├── Greeting Text
│   ├── Loyalty Badge
│   ├── Location Selector Dropdown
│   ├── Notification Bell with Badge
│   └── Cart Icon with Badge
├── Main Content (Scrollable)
│   ├── Active Order Card Component
│   │   ├── Order Thumbnail
│   │   ├── Order Number
│   │   ├── Progress Bar
│   │   ├── Delivery Date
│   │   └── Track Order Button
│   ├── Quick Actions Grid
│   │   └── Quick Action Button (repeated)
│   │       ├── Icon
│   │       └── Label
│   ├── Search Bar Component
│   │   ├── Search Input
│   │   ├── Voice Search Button
│   │   ├── Barcode Scanner Button
│   │   └── Suggestions Dropdown
│   ├── Recommendations Carousel
│   │   ├── Section Header
│   │   └── Product Card (repeated)
│   │       ├── Product Image
│   │       ├── Wishlist Icon
│   │       ├── Product Name
│   │       ├── Price Display
│   │       └── Add to Cart Button
│   ├── Recently Viewed Carousel
│   │   ├── Section Header
│   │   └── Product Card (repeated)
│   ├── Exclusive Deals Section
│   │   ├── Section Header
│   │   ├── Deal Card (repeated)
│   │   │   ├── Banner Image
│   │   │   ├── Member Badge
│   │   │   ├── Countdown Timer
│   │   │   └── Shop Now Button
│   │   └── View All Link
│   ├── Personalized Categories Grid
│   │   ├── Section Header
│   │   └── Category Card (repeated)
│   │       ├── Category Image
│   │       └── Category Label
│   ├── Buy Again Carousel
│   │   ├── Section Header
│   │   └── Product Card with Reorder Button (repeated)
│   ├── New Arrivals Grid
│   │   ├── Section Header
│   │   └── Product Card with New Badge (repeated)
│   ├── Flash Sales Section
│   │   ├── Section Header with Timer
│   │   └── Product Card (repeated)
│   ├── Trending Local Section
│   │   ├── Section Header
│   │   └── Product Card with Social Proof (repeated)
│   └── Subscription Reminder Card (conditional)
│       ├── Next Delivery Info
│       ├── Product Thumbnail
│       └── Modify Link
└── Bottom Navigation Bar
    ├── Home Tab (Active)
    ├── Shop Tab
    ├── Search Tab
    ├── Cart Tab
    └── Account Tab
```

## Screen States

### Default State
- Greeting shows user's first name
- Active order card displays if orders in progress
- All personalized sections loaded with relevant content
- Quick actions enabled
- Search bar ready for input
- All carousels populated with personalized products

### Loading State
- Skeleton screens for order card
- Loading shimmer on product carousels
- Placeholder for personalized sections
- Quick actions visible but data loading
- Progressive loading (priority sections first)

### Empty State
- No active orders: Hide order status card
- No previous purchases: Hide "Buy Again" section
- No recently viewed: Hide that section
- Fallback to general recommendations
- Prompt to browse categories

### Error State
- Personalization service failure: Fall back to general recommendations
- Order status unavailable: Show cached data with warning
- Network error banner at top with retry
- Individual section errors don't block entire screen

### Success State (After Action)
- Product added to cart: Toast notification with undo
- Reorder successful: Confirmation toast with view cart option
- Wishlist updated: Heart icon animation and toast
- Search initiated: Navigate to search results

## Interactive Elements

| Element | Type | Action | Destination/Result |
|---------|------|--------|-------------------|
| Greeting/Name | Text | Tap | Navigate to Profile Screen |
| Loyalty Badge | Badge | Tap | Navigate to Loyalty Program Screen |
| Location Selector | Dropdown | Tap | Show location picker modal |
| Notification Bell | Icon Button | Tap | Navigate to Notifications Screen |
| Cart Icon | Icon Button | Tap | Navigate to Shopping Cart Screen |
| Track Order Button | Button | Tap | Navigate to Order Tracking Screen |
| View All Orders | Link | Tap | Navigate to Order History Screen |
| Quick Action Button | Button | Tap | Navigate to respective screen |
| Search Bar | Input Field | Tap | Navigate to Search Screen |
| Voice Search | Icon Button | Tap | Open voice input modal |
| Barcode Scanner | Icon Button | Tap | Open camera scanner screen |
| Product Card | Card | Tap | Navigate to Product Detail Screen |
| Wishlist Icon | Icon Button | Tap | Add/remove from wishlist |
| Add to Cart (Quick) | Button | Tap | Add product to cart, show toast |
| Reorder Button | Button | Tap | Add previous order to cart |
| Deal Banner | Card/Banner | Tap | Navigate to promotional collection |
| Category Card | Card/Button | Tap | Navigate to Category Products Screen |
| See All Link | Link | Tap | Navigate to full list/history |
| Modify Subscription | Link | Tap | Navigate to Subscription Management Screen |
| Pull Down | Gesture | Pull-to-refresh | Reload personalized content |
| Bottom Nav Item | Tab Button | Tap | Navigate to respective screen |

## Data Requirements

### Data to Display
- User first name, loyalty tier
- Active orders (order number, status, delivery date)
- Recently viewed products
- Personalized recommendations (based on ML algorithm)
- Previous purchases for reorder
- Exclusive member deals
- Frequently browsed categories
- New arrivals in preferred categories
- Location-based trending products
- Subscription information (if applicable)
- Cart item count
- Notification count
- Wishlist item count

### Data to Collect
- Screen view analytics
- Section scroll depth
- Product card interactions
- Quick action usage
- Search queries
- Reorder actions
- Personalization feedback (implicit)

### Data Validation Rules
- User must be authenticated
- Order data must be current (real-time or near real-time)
- Personalization data refreshed based on user activity
- Location must be valid
- Recommendations algorithm validates product availability

## Navigation

### Entry Points
- Successful login from Login Screen
- Tab bar "Home" button from any screen
- App resume (if already logged in)
- Deep link with authentication
- Push notification tap (returns to home after viewing)

### Exit Points
- Tap category → Category Products Screen
- Tap product → Product Detail Screen
- Tap search → Search Screen
- Tap track order → Order Tracking Screen
- Tap notification bell → Notifications Screen
- Tap cart → Shopping Cart Screen
- Tap bottom nav Shop → Category Browser Screen
- Tap bottom nav Search → Search Screen
- Tap bottom nav Cart → Shopping Cart Screen
- Tap bottom nav Account → Profile Screen
- Tap wishlist quick action → Wishlist Screen
- Tap subscription reminder → Subscription Management Screen

### Navigation Patterns
- Bottom tab navigation always visible
- Swipe down pulls to refresh personalized content
- Back button (Android) exits app or shows exit confirmation
- Deep linking supported for promotional campaigns
- State restoration on app resume

## Responsive Behavior (for Mobile App)

### Mobile (<576px - Small Phones)
- Single column layout
- Category grid: 2 columns
- Product carousels: 1.5 products visible with peek
- Quick actions: 4 items in 2x2 grid
- Compact spacing
- Order card full width

### Tablet (576px-992px)
- Wider content area
- Category grid: 3-4 columns
- Product carousels: 2.5-3 products visible
- Quick actions: 5 items in single row
- More generous spacing
- Order card with more details visible

## Platform-Specific Considerations

### Mobile App Specific
- **Pull-to-refresh**: Refreshes all personalized content
- **Haptic feedback**: On quick actions and important interactions
- **Push notifications**: Order updates, personalized deals
- **App Clips/Instant Apps**: Quick access to tracked orders
- **Home screen widgets**: Order status, deals, quick reorder
- **Spotlight search integration**: Recent products searchable
- **3D Touch/Haptic Touch**: Quick actions on app icon
- **Biometric authentication**: Quick login return
- **Background refresh**: Updates order status, new deals
- **Location services**: For trending local products
- **Dark mode**: Adaptive color scheme

## Accessibility Requirements
- **Screen reader announcements**:
  - "Welcome back, [Name]. You have X items in cart and Y notifications."
  - "Active order: Order number X, estimated delivery [date]"
  - "Recommended products for you, showing X items"
  - Product cards announce name, price, and actions
- **Keyboard navigation**: Tab support for external keyboard users
- **Focus management**: Logical focus order through sections
- **Color contrast**: All text meets WCAG 2.1 AA (4.5:1)
- **Touch targets**: Minimum 44x44pt for all interactive elements
- **Dynamic type**: All text scales with system font size
- **VoiceOver/TalkBack**: Full support with semantic labels

## Performance Considerations
- **Load time targets**: <2 seconds for initial personalized render
- **Image optimization**:
  - WebP format with fallbacks
  - Lazy loading for below-fold content
  - Progressive image loading
  - Thumbnail sizes optimized for carousel
- **Personalization**:
  - Cache personalization data
  - Background refresh of recommendations
  - Fallback to cached data on slow networks
- **Infinite scroll**: For trending products section
- **Memory management**: Release off-screen carousel images
- **Background processing**: Pre-load likely next screens
- **Cache strategy**:
  - Personalized recommendations: 1 hour cache
  - Order status: Real-time with 30s cache
  - Static content: Session cache

## Related Screens
- [Login Screen](Screen-Login.md) - Authentication entry point
- [Profile Screen](Screen-Profile.md) - Account management
- [Product Detail Screen](Screen-Product-Detail.md) - Product selection
- [Search Screen](Screen-Search.md) - Product search
- [Shopping Cart Screen](Screen-Shopping-Cart.md) - Cart management
- [Order Tracking Screen](Screen-Order-Tracking.md) - Order status
- [Order History Screen](Screen-Order-History.md) - Past purchases
- [Wishlist Screen](Screen-Wishlist.md) - Saved products
- [Notifications Screen](Screen-Notifications.md) - Alerts and updates
- [Subscription Management Screen](Screen-Subscription-Management.md) - Recurring orders
- [Category Browse Screen](Screen-Category-Browse.md) - Product categories
- [Home Screen Logged Out](Screen-Home-LoggedOut.md) - Pre-authentication version

## Design Notes
- Personalization engine should learn from:
  - Browsing history (recently viewed, time spent)
  - Purchase history (frequency, categories, brands)
  - Wishlist additions
  - Cart additions (even if not purchased)
  - Search queries
  - Customer segment and loyalty tier
- Order status card priority:
  - Show most recent "in-transit" order
  - If multiple, prioritize nearest delivery date
  - Auto-dismiss when delivered (after 24 hours)
- Quick actions should be configurable:
  - Default set based on most common actions
  - Can be personalized based on user behavior
- Exclusive deals logic:
  - Tier-based (loyalty program)
  - First-time purchase incentives
  - Category-specific based on browsing
  - Re-engagement offers (if inactive)
- Reorder functionality:
  - One-click for exact same order
  - Smart reorder: Update quantities based on typical timing
  - Handle discontinued products gracefully
- Sections should intelligently hide:
  - Buy Again: Requires at least 1 previous purchase
  - Subscriptions: Only if customer has active subscriptions
  - Flash Sales: Only if active flash sales exist
- Pull-to-refresh updates:
  - Order status
  - Personalized recommendations
  - Deals and promotions
  - Trending products
- Performance optimization:
  - Lazy load sections as user scrolls
  - Pre-fetch likely navigation targets
  - Cache personalization API responses
  - Use CDN for product images

## Wireframe Reference
- Mobile App Wireframes, Section 2.2: Home Screen (Logged In)
- Component Library: Order Status Card, Quick Actions Grid, Personalized Carousel, Loyalty Badge
- Personalization Patterns: Recommendation Algorithm, User Segmentation
