# Product Detail Page (PDP)

## Screen Metadata
- **Platform**: Web App
- **Screen ID**: WEB-PROD-001
- **Primary Use Case(s)**: UC-003 (View Product Details), UC-004 (Add Items to Cart)
- **Business Requirements**: BR-PC-001 to BR-PC-006, BR-PM-001 to BR-PM-006, BR-IT-001
- **User Types**: Guest, Customer, B2B User
- **Access Level**: Public (enhanced features for authenticated users)

## Screen Purpose
Display comprehensive product information in a desktop-optimized layout. Provide detailed product images, specifications, reviews, and related products to facilitate informed purchase decisions. Support variant selection, quantity configuration, and seamless add-to-cart functionality.

## User Stories
- As a shopper, I want to see large, detailed product images so that I can examine the product closely
- As a customer, I want to read comprehensive product specifications so that I can ensure it meets my needs
- As a user, I want to see what other customers think so that I can make an informed decision
- As a shopper, I want to compare similar products so that I can choose the best option
- As a B2B buyer, I want to see volume pricing so that I can understand bulk discounts

## Screen Layout Structure

### Header
- **Main Navigation Bar**: Logo, categories, search, cart, account (sticky)
- **Breadcrumb Navigation**: Home > Category > Subcategory > Product Name
- **Trust Badges Bar**: Free shipping, secure checkout, return policy icons

### Main Content Area
**Two-Column Layout** (Desktop):

**Left Column (60%)** - Product Images:
- **Main Image Display**:
  - Large product image (800x800px or larger)
  - Zoom on hover (2x magnification)
  - Click to open lightbox gallery
  - Badge overlays (Sale, New, Low Stock)
- **Thumbnail Gallery**:
  - Vertical or horizontal thumbnail strip
  - 5-8 thumbnails visible
  - Scroll for more
  - Video thumbnail indicated
  - 360° view thumbnail (if available)

**Right Column (40%)** - Product Information:
- **Product Title** (H1, large)
- **Rating & Reviews Summary**:
  - Star rating (clickable to scroll to reviews)
  - Review count "(1,234 reviews)"
  - "Write a review" link
- **Brand Name** (linked to brand page)
- **SKU/Item Number** (small, gray text)
- **Pricing Section**:
  - Current price (large, prominent)
  - Original price (strikethrough if on sale)
  - Discount percentage badge
  - "Save $XX" message
  - B2B volume pricing table (collapsible)
  - Subscription pricing options (if applicable)
- **Short Description** (2-3 sentences)
- **Variant Selectors**:
  - Color: Color swatches with labels
  - Size: Size chips (S, M, L, XL, etc.)
  - Other attributes: Dropdowns
  - Selected variant SKU updates
- **Availability Section**:
  - In Stock / Low Stock / Out of Stock
  - Stock quantity (if B2B or low stock)
  - Estimated delivery date
  - Store pickup availability checker
- **Quantity Selector**:
  - Minus button, input field, plus button
  - Min/max quantity labels
  - Bulk order link (B2B)
- **Action Buttons** (large, prominent):
  - **Add to Cart** (primary button, full width or large)
  - **Add to Wishlist** (heart icon button or secondary button)
  - **Buy Now** (secondary button, express checkout)
  - **Compare** (checkbox or button)
- **Product Highlights** (bullet points):
  - Key features (3-5 items)
  - Icons with short descriptions
- **Shipping Information**:
  - Free shipping threshold
  - Estimated delivery date range
  - Shipping calculator (zip code input)
- **Return Policy**:
  - 30-day return window
  - Link to full return policy
- **Trust Signals**:
  - Secure checkout badge
  - Warranty information
  - Authenticity guarantee

### Full-Width Sections Below (Tabbed or Stacked):

**Detailed Information Tabs**:
1. **Description Tab**:
   - Long-form product description
   - Rich text with images
   - Formatted sections
2. **Specifications Tab**:
   - Technical specifications table
   - Dimensions, weight, materials
   - Product-specific attributes
3. **Shipping & Returns Tab**:
   - Detailed shipping information
   - Return process and policy
   - International shipping options
4. **FAQs Tab** (optional):
   - Common product questions
   - Expandable accordion items

**Reviews Section**:
- **Review Summary**:
  - Overall rating (large)
  - Star distribution histogram
  - Percentage recommended
- **Review Filters**:
  - Filter by star rating
  - Verified purchase only
  - Sort: Most helpful, Recent, Highest/Lowest rating
- **Review Cards**:
  - Star rating
  - Review title
  - Review text
  - Reviewer name and date
  - Verified purchase badge
  - Helpful votes (thumbs up count)
  - Photos uploaded by reviewers
  - "Helpful" / "Not helpful" buttons
- **Pagination**: Load more or page numbers
- **Write Review Button**: Prominent CTA

**Related Products Section**:
- **You May Also Like** carousel
- **Frequently Bought Together** section
- **Recently Viewed** products
- Product cards with image, name, price, quick add

### Footer
- Standard site footer (sitemap, links, newsletter signup)

### Sticky/Fixed Elements
- **Sticky Add to Cart Bar** (appears on scroll down):
  - Product image thumbnail
  - Product name
  - Selected variant
  - Price
  - Add to Cart button
  - Compact layout

## Components Hierarchy
```
ProductDetailPage
├── Header Component
│   ├── Main Navigation
│   ├── Breadcrumb Navigation
│   └── Trust Badges Bar
├── Main Content Container (2-column grid)
│   ├── Left Column (60%)
│   │   ├── Main Image Display Component
│   │   │   ├── Product Image (zoomable)
│   │   │   └── Badge Overlays
│   │   ├── Thumbnail Gallery Component
│   │   │   └── Thumbnail (repeated)
│   │   └── Lightbox Gallery (modal)
│   └── Right Column (40%)
│       ├── Product Header Section
│       │   ├── Product Title
│       │   ├── Rating Summary Component
│       │   ├── Brand Link
│       │   └── SKU Display
│       ├── Pricing Component
│       │   ├── Current Price
│       │   ├── Original Price (conditional)
│       │   ├── Discount Badge
│       │   └── Volume Pricing Table (B2B, conditional)
│       ├── Short Description
│       ├── Variant Selector Component
│       │   ├── Color Swatch Selector
│       │   ├── Size Chip Selector
│       │   └── Attribute Dropdowns
│       ├── Availability Component
│       │   ├── Stock Status
│       │   ├── Delivery Estimate
│       │   └── Pickup Checker
│       ├── Quantity Selector Component
│       │   ├── Minus Button
│       │   ├── Quantity Input
│       │   └── Plus Button
│       ├── Action Buttons Section
│       │   ├── Add to Cart Button
│       │   ├── Add to Wishlist Button
│       │   ├── Buy Now Button
│       │   └── Compare Checkbox
│       ├── Product Highlights List
│       ├── Shipping Info Section
│       └── Return Policy Section
├── Tabbed Content Section (full width)
│   ├── Tab Navigation
│   └── Tab Content (conditional)
│       ├── Description Content
│       ├── Specifications Table
│       ├── Shipping & Returns Content
│       └── FAQs Accordion
├── Reviews Section
│   ├── Review Summary Component
│   ├── Review Filters & Sort
│   ├── Review Card (repeated)
│   │   ├── Star Rating
│   │   ├── Review Title
│   │   ├── Review Text
│   │   ├── Reviewer Info
│   │   ├── Verified Badge
│   │   ├── Review Photos
│   │   └── Helpful Voting Buttons
│   ├── Pagination Component
│   └── Write Review Button
├── Related Products Section
│   ├── You May Also Like Carousel
│   ├── Frequently Bought Together
│   └── Recently Viewed Carousel
├── Footer Component
└── Sticky Add to Cart Bar (conditional)
    ├── Product Thumbnail
    ├── Product Name
    ├── Variant Display
    ├── Price
    └── Add to Cart Button
```

## Screen States

### Default State
- All product information loaded
- First image displayed in main view
- First variant selected (if applicable)
- Quantity set to 1
- Add to Cart enabled (if in stock)
- Description tab active
- Reviews loaded (first page)
- Related products displayed

### Loading State
- Skeleton loader for product info
- Progressive image loading (blur-up)
- Loading placeholders for reviews
- Disabled action buttons
- Tab content loading indicators

### Empty State
- No reviews: "Be the first to review this product"
- No related products: Hide section
- No images: Generic placeholder image

### Error State
- Image load fail: Placeholder with retry
- Price error: "Price unavailable, contact us"
- Add to cart failed: Error toast with retry
- Reviews load error: "Unable to load reviews" with retry

### Success State (After Action)
- **Add to Cart**:
  - Success toast: "Added to cart" with view cart/checkout CTAs
  - Cart count badge updates
  - Mini cart drawer opens (optional)
  - Recommended products shown in toast/drawer
- **Add to Wishlist**:
  - Heart icon fills
  - Toast: "Added to wishlist"
  - Login prompt if guest
- **Share**:
  - Share modal opens with options
  - Copy link success message

## Interactive Elements

| Element | Type | Action | Destination/Result |
|---------|------|--------|-------------------|
| Breadcrumb Link | Link | Click | Navigate to category/subcategory page |
| Main Image | Image | Hover | Show 2x zoom |
| Main Image | Image | Click | Open lightbox gallery |
| Thumbnail | Image Button | Click | Update main image |
| Video Thumbnail | Button | Click | Play video in main view |
| 360° View Thumbnail | Button | Click | Launch 360° viewer |
| Rating Stars | Link | Click | Scroll to reviews section |
| Brand Name | Link | Click | Navigate to brand page |
| Color Swatch | Button | Click | Select color variant, update images |
| Size Chip | Button | Click | Select size variant |
| Attribute Dropdown | Dropdown | Change | Select variant attribute |
| Minus Button | Button | Click | Decrease quantity (min 1) |
| Plus Button | Button | Click | Increase quantity (validate max) |
| Quantity Input | Input | Change | Manually enter quantity |
| Add to Cart | Button (Primary) | Click | Add product to cart, show success |
| Buy Now | Button | Click | Add to cart, navigate to checkout |
| Add to Wishlist | Button | Click | Save to wishlist (login if needed) |
| Compare Checkbox | Checkbox | Click | Add to comparison list |
| Bulk Order Link | Link | Click | Open bulk order modal |
| Shipping Calculator | Input + Button | Enter zip, click | Calculate shipping cost/time |
| Tab Header | Button | Click | Switch active tab |
| FAQ Accordion | Button | Click | Expand/collapse FAQ item |
| Review Filter | Dropdown/Checkbox | Change | Filter reviews by criteria |
| Sort Reviews | Dropdown | Change | Re-sort reviews |
| Helpful Button | Button | Click | Vote review helpful |
| Write Review | Button | Click | Open review form modal or page |
| Related Product Card | Card | Click | Navigate to that product's page |
| Sticky Add to Cart | Button | Click | Add product to cart from sticky bar |
| Size Guide Link | Link | Click | Open size guide modal |

## Data Requirements

### Data to Display
- Product ID, SKU, slug
- Product name, brand
- Product images (multiple URLs, alt text)
- Product video URL (if applicable)
- Pricing (current, original, discount %)
- Variant options (colors, sizes, materials with availability)
- Stock status and quantity
- Product description (HTML)
- Specifications (key-value pairs)
- Shipping information
- Return policy
- Delivery estimates
- Product highlights/features
- Reviews (rating, text, author, date, helpful count, photos)
- Overall rating statistics
- Related product IDs
- Recently viewed (from user session/cookies)
- B2B volume pricing tiers
- Subscription options (if applicable)

### Data to Collect (if input screen)
- Selected variant (color, size, etc.)
- Quantity selected
- Wishlist action (analytics)
- Comparison checkbox (analytics)
- Review filter/sort selections
- Review helpful votes
- Zip code for shipping calculator
- Product view analytics (time, sections viewed, images clicked)

### Data Validation Rules
- Quantity: Positive integer, max based on stock
- Variant combination must be valid and in stock
- Price must be greater than zero
- Out-of-stock variants disabled
- Zip code: Valid format for shipping calculation

## Navigation

### Entry Points
- Product card click from listing page
- Search result click
- Direct URL (SEO link)
- Breadcrumb navigation
- Related product click from another PDP
- Wishlist item click
- Order history "Buy Again"
- Deep link from email/marketing

### Exit Points
- Breadcrumb → Category/subcategory page
- Brand name → Brand page
- Add to Cart (stay on page) → Mini cart opens or toast shown
- Buy Now → Checkout page
- Write Review → Review form (modal or separate page)
- Related product → Another PDP
- Size Guide → Modal (returns to page)
- Back button → Previous page (browser history)

### Navigation Patterns
- **Breadcrumb navigation**: Always visible at top
- **Back button**: Browser back button behavior
- **Deep linking**: Clean URLs (product-slug)
- **URL updates**: Variant selection updates URL query params (shareable)

## Responsive Behavior (for Web App)

### Mobile (<576px)
- Single column layout
- Image gallery: Full width carousel
- Thumbnails: Horizontal scroll below main image
- Product info: Stacked vertically below images
- Sticky add to cart bar at bottom
- Tabs convert to accordions
- Reviews: Full width cards
- Related products: 2 per row

### Tablet (576px-992px)
- Two-column layout (images 55%, info 45%)
- Smaller image sizes
- Tabs remain as tabs
- Reviews: 2-column grid
- Related products: 3 per row

### Desktop (992px+)
- Two-column layout (images 60%, info 40%)
- Large images with zoom
- Full tabbed interface
- Reviews: 2-3 column grid
- Related products: 4-5 per row
- Sticky add to cart bar appears on scroll

## Platform-Specific Considerations

### Mobile App Specific
- Refer to Mobile App Product Detail Screen

### Web App Specific
- **SEO Optimization**:
  - Structured data (Schema.org Product)
  - Open Graph tags for social sharing
  - Optimized meta descriptions
  - Canonical URLs
- **Browser Features**:
  - URL updates on variant selection (shareable links)
  - Browser back button support
  - Right-click image to save/copy
  - Keyboard navigation (tab through elements)
- **Performance**:
  - Lazy load images below fold
  - Preload main image
  - Defer non-critical JavaScript
  - Critical CSS inline
- **Accessibility**:
  - Full keyboard navigation
  - Skip links to main content
  - ARIA labels on interactive elements
  - Alt text on all images

### Admin Panel Specific
- N/A (this is customer-facing)

## Accessibility Requirements
- **Screen reader announcements**:
  - "Product detail page for [Product Name]"
  - "Price: $XX, was $YY, save $ZZ"
  - "Color selected: Red", "Size selected: Medium"
  - "Product is in stock, ships in X days"
  - "Add to cart button"
  - Image alt text: Full product description
- **Keyboard navigation**:
  - Tab order: Breadcrumb → Images → Variants → Quantity → Add to Cart → Details → Reviews
  - Enter key activates buttons
  - Arrow keys navigate image gallery
  - Escape closes modals
- **Focus management**:
  - Visible focus indicators on all interactive elements
  - Focus trap in modals (lightbox, size guide)
  - Focus returns to trigger element when modal closes
- **Color contrast requirements**:
  - All text: Minimum 4.5:1
  - Interactive elements: Minimum 3:1
- **Touch target sizes**:
  - All clickable elements: Minimum 44x44px

## Performance Considerations
- **Load time targets**: First Contentful Paint <1.5s, Time to Interactive <3s
- **Image optimization**:
  - WebP format with JPEG fallback
  - Responsive images (srcset for multiple sizes)
  - Main image: Eager loading
  - Thumbnails and below-fold: Lazy loading
  - Zoom images: Load on hover/interaction
- **Animation performance**: 60fps for smooth interactions
- **Data pagination/lazy loading**:
  - Reviews: 10 per page
  - Related products: 20 initially
- **Cache strategy**:
  - Product data: CDN cache for 1 hour
  - Images: Long-term CDN cache
  - User-specific data (wishlist): Session cache
- **API efficiency**: Single API call for product data on load

## Related Screens
- [Product Listing Page](Screen-Product-Listing-Page.md) - Category browsing
- [Shopping Cart Page](Screen-Shopping-Cart-Page.md) - Add to cart destination
- [Checkout Page](Screen-Checkout-Page.md) - Buy Now destination
- [Brand Page](Screen-Brand-Page.md) - Brand link destination
- [Size Guide Modal](Screen-Size-Guide-Modal.md) - Size chart overlay
- [Review Form Page](Screen-Review-Form-Page.md) - Write review
- [Comparison Page](Screen-Comparison-Page.md) - Product comparison
- [Login Page](Screen-Login-Page.md) - For wishlist/review (if guest)

## Design Notes
- **Product Type Variations**:
  - **Digital**: Hide shipping, show file format and size, instant delivery message
  - **Service**: Show calendar picker, hide shipping, display duration and location
  - **Subscription**: Show billing frequency selector, trial period info, recurring price
  - **Bundle**: Show "What's included" expandable section with component list
- **B2B Enhancements**:
  - Volume pricing table (quantity tiers)
  - Bulk order form link
  - Request quote button (large quantities)
  - NET payment terms display
  - Corporate pricing indicator
- **SEO Best Practices**:
  - Unique product URLs (slug-based)
  - Structured data markup
  - Rich snippets (price, availability, ratings)
  - Optimized product title and description
- **Conversion Optimization**:
  - Trust signals prominently displayed
  - Clear CTA buttons (high contrast)
  - Social proof (reviews, ratings, "X people viewed this")
  - Urgency indicators ("Only 3 left", "10 people have this in cart")
  - Exit intent detection (offer discount before leaving)
- **Image Gallery**:
  - Support 360° product viewer
  - AR preview for furniture/decor (WebXR)
  - Video autoplay on hover (muted)
  - High-resolution zoom (2x-3x)
- **Reviews**:
  - Verified purchase badges increase trust
  - Photo reviews prioritized
  - Recent reviews shown first by default
  - Filter by star rating, verified only
  - Sort by most helpful, recent, rating

## Wireframe Reference
- Web App Comprehensive Guide, Section 3: Product Detail Page Wireframes
- Component Library: Image Gallery, Variant Selector, Quantity Stepper, Review Card, Sticky Bar
- Interaction Patterns: Image Zoom, Variant Selection, Add to Cart Flow
