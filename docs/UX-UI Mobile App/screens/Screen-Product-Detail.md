# Product Detail Screen

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-PROD-001
- **Primary Use Case(s)**: UC-003 (View Product Details), UC-004 (Add Items to Cart)
- **Business Requirements**: BR-PC-001 to BR-PC-006, BR-PM-001 to BR-PM-006, BR-IT-001, BR-IT-004, BR-IT-005
- **User Types**: Guest, Customer, B2B User
- **Access Level**: Public (some features require authentication)

## Screen Purpose
Display comprehensive product information to help users make informed purchase decisions. Shows product images, pricing, variants, specifications, reviews, and related products. Enables adding products to cart or wishlist and supports different product types (physical, digital, service, subscription).

## User Stories
- As a shopper, I want to see detailed product information so that I can make an informed purchase decision
- As a customer, I want to view high-quality product images so that I can see exactly what I'm buying
- As a shopper, I want to select product variants (size, color) so that I get the exact product I want
- As a user, I want to read customer reviews so that I can learn from others' experiences
- As a shopper, I want to see related products so that I can discover alternatives or complementary items
- As a B2B buyer, I want to see volume pricing so that I can understand bulk purchase discounts

## Screen Layout Structure

### Header
- **Back Button**: Navigate to previous screen
- **Share Icon**: Share product via social/messaging apps
- **Wishlist Icon**: Heart outline (unfilled) or filled (if saved)
- **More Menu**: Three-dot menu (Report, Add to list, etc.)
- **Title**: Product name (appears on scroll, hidden initially)

### Main Content Area
**Image Gallery** (Top):
- Full-width image carousel
- Swipeable horizontally
- Page indicators/dots
- Pinch to zoom capability
- Thumbnail strip below (optional)
- Video badge if product has video

**Product Title & Rating**:
- Product name (2-3 lines max)
- Star rating with review count
- Brand name (tappable link)
- Badge indicators (New, Sale, Best Seller, etc.)

**Pricing Section**:
- Current price (large, bold)
- Original price (strikethrough if discounted)
- Discount percentage badge
- "Save $XX" indicator
- Volume pricing tiers (B2B)
- Subscription pricing (if applicable)

**Variant Selection** (if applicable):
- Color selector: Color swatches
- Size selector: Size chips (S, M, L, XL)
- Material/Type dropdowns
- Selected variant shown clearly
- Out-of-stock variants disabled

**Availability & Stock**:
- Availability status (In Stock, Low Stock, Out of Stock)
- Stock quantity (if low or B2B)
- Estimated delivery date
- Store pickup availability (if applicable)
- Pre-order status (if applicable)

**Quantity Selector**:
- Minus button
- Quantity input/display
- Plus button
- Max quantity validation

**Action Buttons**:
- **Add to Cart** (Primary CTA, full width)
- **Buy Now** (Express checkout, optional)
- **Add to Wishlist** (Secondary button or icon)

**Product Highlights** (Expandable Cards):
- **Description** (expandable)
- **Features & Specifications** (expandable)
- **Shipping & Returns** (expandable)
- **Size Guide** (for apparel, expandable with chart)

**Reviews Section**:
- Overall rating summary
- Rating distribution bar chart
- Filter by rating
- Sort reviews (Most helpful, Recent)
- Individual review cards
- "Write a Review" CTA

**Related Products**:
- Horizontal scrollable carousel
- "You May Also Like" section
- "Frequently Bought Together" section
- "Similar Products" section

**Recommended Products**:
- Personalized recommendations
- "Customers Also Viewed"
- Algorithm-based suggestions

### Footer/Bottom Bar
- **Sticky Add to Cart** (appears on scroll):
  - Price display
  - Add to Cart button
  - Quantity selector

## Components Hierarchy
```
ProductDetailScreen
├── Header Component
│   ├── Back Button
│   ├── Share Icon
│   ├── Wishlist Icon
│   └── More Menu Icon
├── Scrollable Content
│   ├── Image Gallery Component
│   │   ├── Main Image Carousel
│   │   │   └── Image Item (repeated)
│   │   ├── Page Indicators
│   │   └── Thumbnail Strip (optional)
│   ├── Product Info Section
│   │   ├── Product Title
│   │   ├── Rating Stars Component
│   │   ├── Review Count
│   │   └── Brand Link
│   ├── Badge Component (conditional)
│   │   └── Sale/New/BestSeller Badge
│   ├── Pricing Component
│   │   ├── Current Price
│   │   ├── Original Price (strikethrough)
│   │   ├── Discount Badge
│   │   └── Volume Pricing (B2B)
│   ├── Variant Selector Component
│   │   ├── Color Swatch Selector
│   │   ├── Size Chip Selector
│   │   └── Material Dropdown
│   ├── Availability Component
│   │   ├── Stock Status
│   │   ├── Delivery Estimate
│   │   └── Pickup Option
│   ├── Quantity Selector Component
│   │   ├── Minus Button
│   │   ├── Quantity Display
│   │   └── Plus Button
│   ├── Action Buttons Section
│   │   ├── Add to Cart Button
│   │   ├── Buy Now Button (optional)
│   │   └── Add to Wishlist Button
│   ├── Expandable Info Sections
│   │   ├── Description Accordion
│   │   ├── Specifications Accordion
│   │   ├── Shipping Accordion
│   │   └── Size Guide Accordion
│   ├── Reviews Section Component
│   │   ├── Rating Summary Card
│   │   ├── Rating Distribution Chart
│   │   ├── Filter/Sort Controls
│   │   ├── Review Card (repeated)
│   │   └── Write Review Button
│   ├── Related Products Carousel
│   │   └── Product Card (repeated)
│   └── Recommended Products Carousel
│       └── Product Card (repeated)
└── Sticky Bottom Bar (conditional)
    ├── Price Display
    ├── Quantity Selector
    └── Add to Cart Button
```

## Screen States

### Default State
- All product information loaded and displayed
- First variant selected by default (if applicable)
- Quantity set to 1
- Add to Cart button enabled
- Wishlist icon shows saved status
- Images fully loaded
- Reviews section collapsed initially

### Loading State
- Skeleton screen for product info
- Loading shimmer on image placeholders
- Loading indicators for reviews
- Action buttons disabled
- Progressive image loading (blur-up)

### Empty State
- If no reviews: "No reviews yet. Be the first to review!"
- If no related products: Hide section
- If no images: Show placeholder image

### Error State
- Image load failure: Show placeholder with retry button
- Price unavailable: "Price currently unavailable, contact support"
- Add to cart failed: Toast with error message and retry
- Network error: Banner at top with retry option

### Success State (After Action)
- Add to cart success:
  - Toast notification: "Added to cart"
  - Cart badge updates
  - "View Cart" or "Checkout" quick action
  - Haptic feedback
- Add to wishlist:
  - Heart icon fills with animation
  - Toast: "Added to wishlist"
- Share completed: Toast confirming share action

## Interactive Elements

| Element | Type | Action | Destination/Result |
|---------|------|--------|-------------------|
| Back Button | Button | Tap | Navigate back to previous screen |
| Share Icon | Icon Button | Tap | Open system share sheet |
| Wishlist Icon | Icon Button | Tap | Add/remove from wishlist, update icon |
| More Menu | Icon Button | Tap | Show action sheet (Report, Add to list) |
| Image | Swipeable | Swipe Left/Right | Navigate through image gallery |
| Image | Gesture | Pinch | Zoom in/out on image |
| Image | Tap | Tap | Open full-screen image viewer |
| Brand Name | Link | Tap | Navigate to Brand Products Screen |
| Color Swatch | Button | Tap | Select color variant, update images |
| Size Chip | Button | Tap | Select size variant |
| Variant Dropdown | Dropdown | Tap | Show options, select variant |
| Minus Button | Button | Tap | Decrease quantity (min 1) |
| Plus Button | Button | Tap | Increase quantity (validate max) |
| Quantity Input | Input | Tap/Edit | Manual quantity entry |
| Add to Cart | Button (Primary) | Tap | Add product to cart, show success |
| Buy Now | Button (Secondary) | Tap | Add to cart and go to checkout |
| Add to Wishlist | Button | Tap | Save to wishlist (requires login) |
| Accordion Header | Button | Tap | Expand/collapse content section |
| Size Guide Link | Link | Tap | Open size chart modal |
| Rating Summary | Card | Tap | Scroll to reviews section |
| Filter Reviews | Dropdown | Tap | Filter reviews by star rating |
| Sort Reviews | Dropdown | Tap | Sort reviews by criteria |
| Write Review | Button | Tap | Navigate to Write Review Screen |
| Related Product Card | Card | Tap | Navigate to that product's detail |
| Pull Down | Gesture | Pull-to-refresh | Reload product data |

## Data Requirements

### Data to Display
- Product ID, SKU, name, brand
- Product images (URLs, alt text)
- Pricing (current, original, discount %)
- Variant options (colors, sizes, materials)
- Available quantities per variant
- Inventory status
- Product description (HTML/markdown)
- Specifications (key-value pairs)
- Shipping information
- Return policy
- Delivery estimates
- Reviews (rating, text, author, date, helpful count)
- Overall rating statistics
- Related product IDs
- Digital product: File format, size, license type
- Service product: Duration, availability slots, location
- Subscription: Billing frequency, trial period

### Data to Collect (if input screen)
- Selected variant (color, size, material)
- Selected quantity
- Wishlist addition (user action)
- Review filter/sort preferences
- Product view analytics (time spent, scrolled sections)
- Image interaction (which images viewed, zoom usage)

### Data Validation Rules
- Quantity must be positive integer, max based on stock
- Variant combination must be valid (e.g., color + size exists)
- Out-of-stock variants cannot be selected
- Digital products: Quantity typically fixed at 1
- Service products: Quantity may represent seats/appointments
- B2B: Minimum order quantity validation
- Price must be greater than zero (unless free)

## Navigation

### Entry Points
- Product card tap from any product listing screen
- Search result tap
- Deep link from external source (URL, QR code)
- Push notification for price drop/back in stock
- Related products tap from another product detail screen
- Wishlist item tap
- Order history "Reorder" or "Buy Again" tap
- Barcode scan result
- Voice search result

### Exit Points
- Back button → Previous screen (product list, search, home)
- Brand name tap → Brand Products Screen
- Add to Cart → Stay on screen (toast notification)
- Buy Now → Checkout Screen
- Write Review → Write Review Screen
- Related product tap → New Product Detail Screen (replace)
- Cart icon (header) → Shopping Cart Screen
- Share action → System share sheet (returns to this screen)
- Wishlist (if not logged in) → Login Screen (with return intent)

### Navigation Patterns
- **Back Navigation**: Android back button or iOS swipe-back gesture
- **Deep Linking**: Supports product/[SKU] or product/[slug] URLs
- **Breadcrumb Logic**: Maintains navigation stack for "back" behavior
- **Scroll to Section**: Tapping rating jumps to reviews section
- **Modal Overlays**: Size guide, image viewer open as modals

## Responsive Behavior (for Mobile App)

### Mobile (<576px - Small Phones)
- Image carousel full width
- Single column layout
- Variant selectors wrap to multiple rows if needed
- Sticky add to cart appears after scrolling past main CTA
- Review cards full width

### Tablet (576px-992px - Landscape)
- Image gallery 50% width (left), info 50% (right) in landscape
- Variant selectors inline in one row
- Reviews in 2-column grid
- Related products show more items per row

### Desktop (992px+ - Web Version)
- Not applicable for mobile app
- Refer to Web App Product Detail Page

## Platform-Specific Considerations

### Mobile App Specific
- **Pull-to-refresh**: Reload product data
- **Swipe gestures**: Image gallery horizontal swipe
- **Pinch-to-zoom**: Image zoom capability
- **Haptic feedback**: On add to cart, variant selection
- **Native sharing**: iOS Share Sheet, Android Intent Chooser
- **3D Touch (iOS)**: Peek and pop for related products
- **Camera integration**: AR product preview (for furniture, decor)
- **Long-press**: Product image to save to camera roll
- **Status bar**: Transparent over image, becomes opaque on scroll
- **Safe area**: Respect notches and nav bars
- **Dark mode**: Adjust colors for dark theme

### Web App Specific
- N/A for this mobile screen

### Admin Panel Specific
- N/A

## Accessibility Requirements
- **Screen reader announcements**:
  - "Product name, price, rating X stars from Y reviews"
  - "Color selector, currently selected: Red"
  - "Add to cart button"
  - "Review by [Name], rated X stars, [Review text]"
- **Keyboard navigation**: Tablet mode should support keyboard nav
- **Focus management**: Focus on "Add to Cart" when variant selected
- **Color contrast requirements**: All text minimum 4.5:1
- **Touch target sizes**: All buttons minimum 44x44pt

## Performance Considerations
- **Load time targets**: Product info <2s, images progressive load
- **Image optimization**:
  - Main images: WebP, 1200px max, lazy load
  - Thumbnails: 200px, eager load
  - High-res for zoom: Load on demand
- **Animation performance**: 60fps for carousel swipes
- **Data pagination/lazy loading**:
  - Reviews: Load 10 at a time
  - Related products: Load 20
- **Cache strategy**:
  - Product data: 30 min cache
  - Images: Persistent cache until updated
  - Reviews: 5 min cache
- **API efficiency**: Single API call for all product data
- **Memory management**: Release off-screen images

## Related Screens
- [Shopping Cart Screen](Screen-Shopping-Cart.md) - Add to cart destination
- [Login Screen](Screen-Login.md) - For wishlist/review actions
- [Product Listing Screen](Screen-Product-Listing.md) - Back navigation
- [Search Results Screen](Screen-Search-Results.md) - Entry point
- [Checkout Screen](Screen-Checkout.md) - Buy Now destination
- [Write Review Screen](Screen-Write-Review.md) - Review CTA
- [Image Viewer Screen](Screen-Image-Viewer.md) - Full-screen images
- [Size Guide Modal](Screen-Size-Guide-Modal.md) - Size chart
- [Brand Products Screen](Screen-Brand-Products.md) - Brand link
- [AR Preview Screen](Screen-AR-Preview.md) - AR view for applicable products

## Design Notes
- **Product Type Variations**:
  - **Digital Products**: Hide shipping, show file format, instant delivery
  - **Services**: Show calendar/time slot selector, hide shipping
  - **Subscriptions**: Show billing frequency, trial period, recurring price
  - **Bundles**: Show "What's included" section with component list
- **B2B Enhancements**:
  - Volume pricing table
  - Bulk order form
  - Request quote button for large quantities
  - Lead time for custom orders
- Image gallery should support video (first item can be video)
- Use progressive image loading (blur-up technique)
- Related products algorithm based on category, tags, user behavior
- Reviews should show verified purchase badge
- Consider implementing "Ask a Question" feature
- Low stock warning: "Only 3 left in stock!"
- Pre-order products: Show expected ship date
- Out of stock: Email notification signup option
- Color swatches should show color name on selection
- Size guide should be product-category specific

## Wireframe Reference
- Mobile App Wireframes, Section 3.1: Product Detail Screen
- Component Library: Image Carousel, Variant Selector, Quantity Stepper, Review Card
- Interaction Patterns: Add to Cart Flow, Variant Selection, Wishlist Toggle
