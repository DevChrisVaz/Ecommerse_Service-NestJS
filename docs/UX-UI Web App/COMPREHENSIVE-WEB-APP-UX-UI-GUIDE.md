# Comprehensive Web App UX/UI Implementation Guide

## Document Information
- **Version**: 2.0
- **Date**: November 18, 2025
- **Platform**: Responsive Web Application
- **Consolidates**: Component Library, User Flows, Wireframes, Interaction Patterns, Accessibility
- **Status**: Complete Stack-Agnostic Design Specification

---

## TABLE OF CONTENTS

1. [Component Specifications](#1-component-specifications)
2. [Key User Flows](#2-key-user-flows)
3. [Wireframe Layouts](#3-wireframe-layouts)
4. [Interaction Patterns](#4-interaction-patterns)
5. [Accessibility Implementation](#5-accessibility-implementation)

---

## 1. COMPONENT SPECIFICATIONS

### 1.1 Buttons

**Primary Button**:

**Visual Specifications**:
- Minimum height: 48px
- Padding: 12px horizontal, 32px vertical
- Background color: #1976D2 (Primary Blue)
- Text color: #FFFFFF
- Border radius: 4px
- Font size: 16px
- Font weight: 600 (Semibold)
- Border: None
- Cursor: Pointer

**States**:

**Default State**:
- Background: #1976D2
- No shadow

**Hover State**:
- Background: #1565C0 (darker blue)
- Shadow: 0 2px 8px rgba(25, 118, 210, 0.3)
- Transition: All properties 200ms ease

**Active/Pressed State**:
- Transform: scale(0.98)
- Duration: 100ms

**Disabled State**:
- Opacity: 0.38
- Cursor: not-allowed
- No hover effects

**Loading State**:
- Display spinner/loading indicator
- Text hidden or dimmed
- Disabled interaction

**Size Variants**:
- **Small**: 36px height, 12px/24px padding
- **Medium**: 48px height, 12px/32px padding (default)
- **Large**: 56px height, 16px/40px padding

### 1.2 Navigation Bar

**Desktop Header**:

**Structure**:
```
┌────────────────────────────────────────────────────┐
│ [Logo] [Nav Items] [Search] [Cart] [Account]      │
└────────────────────────────────────────────────────┘
```

**Layout Requirements**:
- Height: 64px
- Background: White (#FFFFFF)
- Border bottom: 1px solid #E0E0E0
- Padding: 0 24px
- Sticky positioning at top

**Components (Left to Right)**:
1. **Logo**:
   - Dimensions: 120px x 40px
   - Links to homepage
   - Left-aligned

2. **Main Navigation**:
   - Horizontal list
   - Item spacing: 24px
   - Font size: 16px
   - Font weight: 500
   - Hover: Underline or color change

3. **Search Bar**:
   - Width: 400px (desktop), flexible on smaller screens
   - Height: 40px
   - Border: 1px solid #CBD5E1
   - Border radius: 8px
   - Placeholder: "Search products..."
   - Icon: Search icon (left or right positioned)

4. **Utility Icons**:
   - Wishlist icon (heart)
   - Cart icon with badge (shows item count)
   - Account icon/avatar
   - Spacing: 16px between icons
   - Icon size: 24x24px

**Sticky Header Behavior**:
- **Scroll Down**: Hide header (slides up)
- **Scroll Up**: Show header (slides down)
- **Threshold**: After scrolling past 100px
- **Animation**: 300ms ease transition
- **Always Visible**: Search and cart remain accessible

**Mega Menu Specifications**:

**Trigger**: Hover over category item (desktop), click on mobile

**Layout**:
```
┌────────────────────────────────────────────────┐
│ Category 1      Category 2      Category 3     │
│ • Subcategory  • Subcategory  • Subcategory    │
│ • Subcategory  • Subcategory  • Subcategory    │
│ • Subcategory  • Subcategory  • Subcategory    │
│ [View All]     [View All]     [View All]       │
│                                                │
│ [Featured Image] [Promotional Banner]          │
└────────────────────────────────────────────────┘
```

**Visual Specifications**:
- Columns: 3-4 columns
- Width: Full viewport width or max 1200px
- Background: White
- Shadow: 0 4px 12px rgba(0,0,0,0.1)
- Padding: 24px
- Appear animation: Fade in + slide down (200ms)
- Category images: 100x100px
- Subcategory font size: 14px
- Link spacing: 12px vertical

### 1.3 Product Card

**Standard Product Card**:

**Layout Structure**:
```
┌──────────────────────┐
│  [Product Image]     │ ← 1:1 aspect ratio
│  [Wishlist Button]   │ ← Top right overlay
│  [Badge/Tag]         │ ← Top left (Sale, New)
├──────────────────────┤
│  Product Name        │ ← 2 lines max, ellipsis
│  Brand Name          │ ← 1 line, gray text
│  ★★★★☆ (1,234)     │ ← Rating & review count
│  $149.99 $199.99    │ ← Current & original price
│  [Add to Cart]       │ ← Full width button
└──────────────────────┘
```

**Dimensions**:
- Card width: Flexible (grid-based)
- Image aspect ratio: 1:1 (square)
- Card padding: 16px
- Border: 1px solid #E0E0E0
- Border radius: 8px
- Background: White

**Elements**:

**Product Image**:
- Aspect ratio: 1:1
- Object fit: Cover
- Lazy loading required
- Fallback image if not available

**Wishlist Button**:
- Position: Absolute top-right
- Margin: 12px from edges
- Size: 36x36px
- Background: White with opacity
- Icon: Heart outline (unfilled) / filled (favorited)
- Shadow: 0 2px 4px rgba(0,0,0,0.1)

**Badge/Tag**:
- Position: Absolute top-left
- Margin: 12px from edges
- Padding: 4px 8px
- Font size: 12px
- Font weight: 600
- Border radius: 4px
- Colors:
  - Sale: Red background (#EF4444), white text
  - New: Blue background (#1976D2), white text
  - Low Stock: Orange background (#FF9800), white text

**Product Name**:
- Font size: 16px
- Font weight: 500
- Line height: 1.4
- Max lines: 2
- Text overflow: Ellipsis
- Color: #212121

**Brand Name**:
- Font size: 14px
- Font weight: 400
- Color: #757575
- Margin top: 4px

**Rating**:
- Star icons: 16x16px
- Star color filled: #FFA000 (amber)
- Star color empty: #E0E0E0
- Review count in parentheses
- Font size: 14px
- Color: #757575

**Price**:
- Current price font size: 18px
- Current price font weight: 700
- Current price color: #212121
- Original price font size: 14px
- Original price color: #757575
- Original price decoration: line-through
- Spacing: 8px between prices

**Add to Cart Button**:
- Width: 100%
- Height: 40px
- Margin top: 12px
- Follows primary button styling

**Hover State**:
- Card elevation: Raise by 4px (transform: translateY(-4px))
- Shadow: 0 8px 24px rgba(0,0,0,0.12)
- Transition: 200ms ease
- Show "Quick View" button overlay (desktop only)

**Responsive Grid**:

**Mobile (< 768px)**:
- 1 column
- Gap: 16px

**Tablet (768px - 991px)**:
- 2 columns
- Gap: 20px

**Desktop (992px - 1399px)**:
- 4 columns
- Gap: 24px

**Large Desktop (1400px+)**:
- 5 columns
- Gap: 24px

### 1.4 Filter Sidebar

**Desktop Sidebar (Persistent)**:

**Layout**:
```
┌─────────────────────┐
│ Filters       Clear │
├─────────────────────┤
│                     │
│ Price Range         │
│ [━━━●━━━━━━━]      │
│ $0        $1000     │
│                     │
│ Brand               │
│ ☑ Nike (124)       │
│ ☐ Adidas (87)      │
│ ☐ Puma (45)        │
│ + Show more         │
│                     │
│ Size                │
│ [S] [M] [L] [XL]   │
│                     │
│ Color               │
│ ○ ○ ○ ○ ○          │
│                     │
│ Rating              │
│ ☐ ★★★★★ & up      │
│ ☐ ★★★★☆ & up      │
│ ☐ ★★★☆☆ & up      │
│                     │
│ [Apply Filters]     │
└─────────────────────┘
```

**Specifications**:
- Width: 260px
- Background: White
- Border right: 1px solid #E0E0E0
- Padding: 24px
- Fixed positioning (scrolls with page)

**Filter Groups**:
- Spacing between groups: 24px
- Group title font size: 16px
- Group title font weight: 600
- Group title margin bottom: 12px

**Price Range Slider**:
- Track height: 4px
- Track color: #E0E0E0
- Track active color: #1976D2
- Thumb size: 16x16px
- Thumb color: #1976D2
- Thumb border: 2px white
- Value display: Below slider, both ends

**Checkbox Filters**:
- Checkbox size: 18x18px
- Label font size: 14px
- Item count: Gray text in parentheses
- Spacing: 12px between items
- "Show more" link expands collapsed items

**Size Chips**:
- Dimensions: 44x44px (square)
- Border: 1px solid #CBD5E1
- Border radius: 4px
- Font size: 14px
- Selected state: Background #1976D2, white text
- Spacing: 8px between chips

**Color Swatches**:
- Dimensions: 32x32px (circular)
- Border: 2px solid transparent
- Selected state: Border color #1976D2
- Spacing: 8px between swatches

**Apply Button**:
- Sticky at bottom of sidebar
- Full width
- Follows primary button styling

**Mobile Filter (Bottom Sheet)**:

**Trigger**: "Filter" button in toolbar

**Behavior**:
- Slides up from bottom
- Covers 80% of viewport height
- Backdrop: Semi-transparent black (rgba(0,0,0,0.5))
- Close: Swipe down, tap backdrop, or close button

**Header**:
- Height: 56px
- Title: "Filters"
- Close button: Top right
- Background: White
- Border bottom: 1px solid #E0E0E0

**Content**:
- Scrollable area
- Same filter groups as desktop
- Padding: 16px

**Footer**:
- Sticky at bottom
- Two buttons side by side:
  - "Clear All" (Secondary button, left)
  - "Apply Filters" (Primary button, right)
- Spacing: 12px gap

### 1.5 Shopping Cart Summary

**Desktop (Sidebar)**:

**Layout**:
```
┌─────────────────────────┐
│ Order Summary           │
├─────────────────────────┤
│                         │
│ Subtotal (3 items)      │
│                $329.97  │
│                         │
│ Shipping                │
│                  $9.99  │
│                         │
│ Tax                     │
│                 $27.20  │
│                         │
│ Discount (SAVE20)   [×] │
│                -$65.99  │
│                         │
├─────────────────────────┤
│ Total                   │
│                $301.17  │
├─────────────────────────┤
│                         │
│ [Promo Code]   [Apply]  │
│                         │
│ [Proceed to Checkout]   │
│                         │
│ 🔒 Secure checkout      │
└─────────────────────────┘
```

**Specifications**:
- Width: 360px
- Background: #F9FAFB
- Border: 1px solid #E0E0E0
- Border radius: 8px
- Padding: 24px
- Sticky positioning (follows scroll)

**Typography**:
- Section title: 18px, weight 600
- Line items: 14px, weight 400
- Line item values: 14px, weight 500, right-aligned
- Total label: 18px, weight 700
- Total value: 24px, weight 700

**Spacing**:
- Between line items: 16px
- Before total section: 24px (with border-top)
- Before promo code: 24px
- Before checkout button: 16px

**Promo Code Input**:
- Input + Button side by side
- Input width: 70%
- Button width: 28%
- Gap: 2%
- Height: 40px

**Checkout Button**:
- Full width
- Height: 48px
- Follows primary button styling
- Icon: Optional arrow or lock icon

**Security Badge**:
- Centered text
- Icon: Lock icon
- Font size: 12px
- Color: #64748B
- Margin top: 12px

---

## 2. KEY USER FLOWS

### 2.1 Product Browse to Purchase (Desktop)

**Flow Diagram**:
```
Homepage
  ↓ (Hover "Categories" nav item)
Mega Menu Appears
  ↓ (Click "Laptops" subcategory)
Product Listing Page (Laptops)
  - 4-column grid
  - Persistent filter sidebar (left)
  - Sort dropdown (top right)
  - Breadcrumbs (top)
  ↓ (Apply filters: Brand=Dell, Price=$500-$1000)
Filtered Results (47 products)
  ↓ (Hover product card)
Quick View button appears
  ↓ (Click "Quick View" OR click product)

Option A: Quick View Modal
  - Product images carousel
  - Key specs
  - Variant selection
  - Add to Cart button
  ↓ (Add to cart)
  [Cart icon badge updates: +1]
  [Toast notification: "Added to cart"]
  ↓ (Click "View Cart" in toast)

Option B: Product Detail Page
  - Full product information
  - Larger images with zoom
  - Complete reviews
  - Related products
  - Detailed specs
  ↓ (Select variant, quantity)
  ↓ (Click "Add to Cart")

Shopping Cart Page
  - List of cart items
  - Quantity adjustments
  - Remove items
  - Promo code input
  - Order summary (sidebar)
  ↓ (Click "Proceed to Checkout")

Checkout Page (Single-page option)
  Left Column:
    1. Shipping Address
    2. Shipping Method
    3. Payment Information
    4. Review Items
  Right Column:
    - Order summary (sticky)
  ↓ (Fill all fields)
  ↓ (Click "Place Order")

Order Confirmation Page ✓
  - Order number
  - Order details
  - Delivery estimate
  - "Track Order" link
  - "Continue Shopping" button
```

### 2.2 Search Flow (Desktop)

**Flow Diagram**:
```
Any Page
  ↓ (Click search bar or press /)
Search Bar Focused
  ↓ (Type "wireless headphones")
Autocomplete Dropdown Appears (after 2 characters)
  ┌─────────────────────────────────────┐
  │ Suggestions:                        │
  │ • wireless headphones               │
  │ • bluetooth wireless headphones     │
  │ • wireless noise cancelling         │
  │                                     │
  │ Categories:                         │
  │ • Audio (234 products)             │
  │ • Electronics (1,456 products)     │
  │                                     │
  │ Products:                           │
  │ [Image] Wireless Headphones XL     │
  │         $149.99  ★★★★☆ (1,234)    │
  │ [Image] Noise Cancelling Pro       │
  │         $299.99  ★★★★★ (892)      │
  └─────────────────────────────────────┘
  ↓ (Click suggestion OR press Enter)

Search Results Page
  - Query in search bar
  - Result count ("47 products for 'wireless headphones'")
  - Applied filters shown as chips
  - Filter sidebar (left)
  - Product grid (main)
  - Sort options (top)
  ↓ (Refine search with filters)
Updated Results
  ↓ (Click product)
Product Detail Page
```

**Autocomplete Specifications**:
- Trigger: After 2+ characters typed
- Debounce: 300ms delay
- Max suggestions: 5 query suggestions
- Max categories: 3 category matches
- Max products: 2-3 product previews
- Keyboard navigation: Arrow keys to navigate, Enter to select
- Clear button: X icon to clear search
- Recent searches: Show last 3-5 searches
- No results state: "No results found. Try different keywords."

### 2.3 Checkout Flow (Mobile - Multi-Step)

**Flow Diagram**:
```
Shopping Cart (Mobile)
  ↓ (Tap "Checkout" button)
Checkout Step 1: Shipping Address
  - Saved addresses (if registered)
  - "Add New Address" button
  - OR Address form
  ↓ (Select/enter address)
  ↓ (Tap "Continue to Shipping")

Checkout Step 2: Shipping Method
  - Standard ($9.99, 5-7 days)
  - Express ($19.99, 2-3 days)
  - Next Day ($29.99, 1 day)
  ↓ (Select method)
  ↓ (Tap "Continue to Payment")

Checkout Step 3: Payment
  - Saved payment methods (if registered)
  - "Add New Card" button
  - OR Card form
  - CVV input for saved cards
  ↓ (Select/enter payment)
  ↓ (Tap "Continue to Review")

Checkout Step 4: Review Order
  - Shipping address [Edit]
  - Shipping method [Edit]
  - Payment method [Edit]
  - Order items summary
  - Price breakdown
  - Terms checkbox
  ↓ (Check terms)
  ↓ (Tap "Place Order")

[Processing overlay shows]
  ↓ (2-5 seconds)
Order Confirmation ✓
```

**Progress Indicator**:
- Visual: Step dots or progress bar
- Position: Top of page
- Steps: Shipping → Payment → Review
- Current step: Highlighted
- Completed steps: Checkmark icon
- Future steps: Dimmed

### 2.4 Guest vs Registered User Checkout

**Guest Checkout** (Additional Steps):
1. Email + phone collection (before shipping)
2. "Create account" checkbox (optional)
3. No saved addresses/payment methods
4. Order lookup by email + order number

**Registered User** (Streamlined):
1. Auto-logged in (if session active)
2. Saved addresses pre-loaded
3. Saved payment methods available
4. Express checkout option (1-click)
5. Order automatically in history

---

## 3. WIREFRAME LAYOUTS

### 3.1 Homepage (Desktop)

**Layout**:
```
┌─────────────────────────────────────────────────────────────────┐
│ [Logo] Categories▼ Deals New  [Search Bar...]  🛒(3) Login     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ┌───────────────────────────────────────────────────────────┐  │
│ │                                                           │  │
│ │              Hero Banner / Carousel                      │  │
│ │        (Auto-rotating, 5 slides, 1920x600px)            │  │
│ │                      ● ○ ○ ○ ○                          │  │
│ └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│ Shop by Category                                   [View All →]│
│ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐       │
│ │[Image] │ │[Image] │ │[Image] │ │[Image] │ │[Image] │       │
│ │Electron│ │Fashion │ │Home    │ │Sports  │ │Beauty  │       │
│ │2.5K    │ │4.2K    │ │1.8K    │ │3.1K    │ │987     │       │
│ └────────┘ └────────┘ └────────┘ └────────┘ └────────┘       │
│                                                                 │
│ Trending Products                                  [View All →]│
│ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐       │
│ │[Image] │ │[Image] │ │[Image] │ │[Image] │ │[Image] │       │
│ │Product │ │Product │ │Product │ │Product │ │Product │       │
│ │$99.99  │ │$149.99 │ │$79.99  │ │$199.99 │ │$59.99  │       │
│ │★★★★☆  │ │★★★★★  │ │★★★☆☆  │ │★★★★☆  │ │★★★★★  │       │
│ └────────┘ └────────┘ └────────┘ └────────┘ └────────┘       │
│                                                                 │
│ Featured Deals - Today Only!                                    │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ 50% OFF Electronics | Free Shipping | Flash Sale Ends: 4:32 ││
│ │ [Image Grid of 6 products]                                  ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│ New Arrivals                                                    │
│ (4-column grid continues...)                                    │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│ Footer: 4 columns (Shop | Help | Account | Company) + Social   │
└─────────────────────────────────────────────────────────────────┘
```

**Specifications**:

**Hero Banner**:
- Dimensions: 1920x600px (desktop), responsive scaling
- Auto-rotate: 5 seconds per slide
- Navigation: Dot indicators, arrow buttons
- Pause on hover
- CTA button: Positioned bottom-left or center

**Category Cards**:
- Layout: Horizontal scrolling or 5 columns
- Card size: 200x200px
- Image: 160x160px
- Category name: Below image, centered
- Product count: Below name, gray text

**Product Sections**:
- Section title: 24px, weight 700
- "View All" link: Top right, 14px
- Product grid: 5 columns (desktop)
- Spacing: 24px gap

### 3.2 Product Listing Page (Desktop)

**Layout**:
```
┌─────────────────────────────────────────────────────────────────┐
│ [Header with navigation and search]                            │
├─────────────────────────────────────────────────────────────────┤
│ Home > Electronics > Computers > Laptops                        │
├───────┬─────────────────────────────────────────────────────────┤
│Filter │ Laptops (247 products)   Sort: [Relevance ▼]     [⊞][≡]│
│───────│─────────────────────────────────────────────────────────│
│Price  │ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐       │
│$0-$500│ │ [Image] │ │ [Image] │ │ [Image] │ │ [Image] │       │
│       │ │ ♡  -30% │ │ ♡  NEW  │ │ ♡       │ │ ♡  SALE │       │
│Brand  │ │         │ │         │ │         │ │         │       │
│☑ Dell │ │ Product │ │ Product │ │ Product │ │ Product │       │
│☐ HP   │ │ Name 1  │ │ Name 2  │ │ Name 3  │ │ Name 4  │       │
│☐ Apple│ │ Brand   │ │ Brand   │ │ Brand   │ │ Brand   │       │
│       │ │ ★★★★☆  │ │ ★★★★★  │ │ ★★★☆☆  │ │ ★★★★☆  │       │
│Rating │ │ $999.99 │ │ $1499   │ │ $799.99 │ │ $599.99 │       │
│☑ 4+★  │ │ $1299   │ │         │ │         │ │ $799.99 │       │
│☐ 3+★  │ │[Add]    │ │[Add]    │ │[Add]    │ │[Add]    │       │
│       │ └─────────┘ └─────────┘ └─────────┘ └─────────┘       │
│More   │ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐       │
│filters│ │   ...   │ │   ...   │ │   ...   │ │   ...   │       │
│▼      │ └─────────┘ └─────────┘ └─────────┘ └─────────┘       │
│       │                                                         │
│       │ [Load More Products] or [Pagination: 1 2 3 ... 12]     │
└───────┴─────────────────────────────────────────────────────────┘
```

**Specifications**:

**Page Header**:
- Category title: 28px, weight 700
- Product count: 16px, gray text
- Sort dropdown: Right-aligned
- View toggle: Grid/List icons

**Filter Sidebar**:
- Width: 260px
- Collapsible on mobile
- Applied filters: Chips above product grid

**Product Grid**:
- Columns: 4 (desktop), 2 (tablet), 1 (mobile)
- Gap: 24px
- Card: Follows standard product card spec

**Pagination**:
- Position: Bottom center
- Current page: Highlighted, disabled
- Ellipsis for skipped pages
- Previous/Next buttons

### 3.3 Product Detail Page (Desktop)

**Layout**:
```
┌─────────────────────────────────────────────────────────────────┐
│ [Header]                                                        │
├─────────────────────────────────────────────────────────────────┤
│ Home > Laptops > Gaming Laptops > Dell Gaming Laptop G15       │
├──────────────────────────┬──────────────────────────────────────┤
│                          │  Dell Gaming Laptop G15              │
│   ┌────────────────────┐ │  by Dell                             │
│   │                    │ │  ★★★★☆ 4.5 (892 reviews)            │
│   │  Main Product      │ │                                      │
│   │  Image             │ │  $1,299.99  $1,499.99 (13% off)     │
│   │                    │ │                                      │
│   │  (Zoom on hover)   │ │  ✓ In Stock (24 available)          │
│   │                    │ │  🚚 Free shipping on orders >$50     │
│   └────────────────────┘ │  ↩️ Free returns within 30 days      │
│   [Thumb][Thumb][Thumb]  │                                      │
│                          │  Color: Space Gray              [▼]  │
│   [View 360°]  [AR View] │  ○ Space Gray  ○ Silver  ○ Black    │
│                          │                                      │
│                          │  Storage: 512GB                 [▼]  │
│                          │  [256GB] [512GB] [1TB] [2TB]        │
│                          │                                      │
│                          │  RAM: 16GB                      [▼]  │
│                          │  [8GB] [16GB] [32GB] [64GB]         │
│                          │                                      │
│                          │  Quantity  [-] [1] [+]              │
│                          │                                      │
│                          │  [Add to Cart]  [Add to Wishlist]  │
│                          │  [Buy Now (Express Checkout)]       │
│                          │                                      │
│                          │  Financing Options Available ▼       │
├──────────────────────────┴──────────────────────────────────────┤
│                                                                 │
│ [Tabs: Description | Specifications | Reviews | Q&A]           │
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Description Tab Content                                     ││
│ │                                                             ││
│ │ High-performance gaming laptop with latest Intel processor ││
│ │ and NVIDIA RTX graphics. Perfect for gaming and content    ││
│ │ creation. Features RGB keyboard, 144Hz display...          ││
│ │                                                             ││
│ │ Key Features:                                               ││
│ │ • Intel Core i7 11th Gen                                   ││
│ │ • NVIDIA GeForce RTX 3060                                  ││
│ │ • 15.6" FHD 144Hz Display                                  ││
│ │ • 512GB NVMe SSD                                           ││
│ │ • 16GB DDR4 RAM                                            ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│ You May Also Like                                               │
│ [4 related product cards in horizontal scroll]                 │
│                                                                 │
│ Recently Viewed                                                 │
│ [4 recently viewed product cards]                              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Specifications**:

**Image Gallery**:
- Main image: 600x600px (desktop)
- Thumbnails: 80x80px
- Thumbnail spacing: 12px
- Zoom on hover (desktop)
- Lightbox on click
- Image carousel on mobile

**Product Information**:
- Title: 24px, weight 700
- Brand: 16px, clickable link
- Rating: Stars + review count link
- Price: Current 32px weight 700, Original 20px strikethrough
- Stock status: Icon + text
- Shipping info: Icon + text, green color

**Variant Selection**:
- Dropdown or swatch buttons
- Selected state clearly indicated
- Disable unavailable options
- Update price based on selection

**Quantity Selector**:
- Minus/Plus buttons: 32x32px
- Input field: 48px width, centered text
- Min: 1, Max: Stock available
- Disable minus at min, plus at max

**Action Buttons**:
- Add to Cart: Full width, primary button
- Add to Wishlist: Secondary button or icon button
- Buy Now: Secondary button, express checkout

**Tabs**:
- Tab list: Horizontal, sticky below header
- Tab height: 48px
- Active tab: Underline or background
- Tab content: Full width, padding 24px

**Related Products**:
- Horizontal scroll (mobile)
- 4 columns (desktop)
- Standard product card

### 3.4 Shopping Cart (Desktop)

**Layout**:
```
┌─────────────────────────────────────────────────────────────────┐
│ [Header]                                                        │
├─────────────────────────────────────────────────────────────────┤
│ Shopping Cart (3 items)                                         │
├────────────────────────────────────┬────────────────────────────┤
│                                    │ Order Summary              │
│ ┌────────────────────────────────┐ │ ─────────────────────────  │
│ │[Image]│Product Name 1          │ │ Subtotal (3 items) $329.97│
│ │       │Brand, Size: M, Blue    │ │ Shipping            $9.99 │
│ │       │[-][2][+]        $159.98│ │ Tax                $27.20 │
│ │       │☐ Save for later    [×]│ │ Discount (SAVE20) -$65.99 │
│ └────────────────────────────────┘ │ ─────────────────────────  │
│ ───────────────────────────────────│ Total             $301.17 │
│ ┌────────────────────────────────┐ │                            │
│ │[Image]│Product Name 2          │ │ [Promo Code...]   [Apply] │
│ │       │Brand, Size: L          │ │                            │
│ │       │[-][1][+]         $89.99│ │ [Proceed to Checkout]     │
│ │       │☐ Save for later    [×]│ │                            │
│ └────────────────────────────────┘ │ 🔒 Secure Checkout        │
│ ───────────────────────────────────│ PayPal Express Available   │
│ ┌────────────────────────────────┐ │                            │
│ │[Image]│Product Name 3          │ │ Need Help?                │
│ │       │Brand                   │ │ • Shipping Info           │
│ │       │[-][1][+]         $80.00│ │ • Returns Policy          │
│ │       │☐ Save for later    [×]│ │ • Contact Support         │
│ └────────────────────────────────┘ │                            │
│                                    │                            │
│ [Continue Shopping] ←              │                            │
│                                    │                            │
│ You might also like...             │                            │
│ [4 recommended products]           │                            │
└────────────────────────────────────┴────────────────────────────┘
```

**Specifications**:

**Cart Item**:
- Layout: Horizontal (image left, details right)
- Image: 100x100px
- Padding: 16px
- Border bottom: 1px solid #E0E0E0

**Item Details**:
- Product name: 16px, weight 500
- Variant info: 14px, gray
- Price: 18px, weight 600, right-aligned

**Quantity Controls**:
- Inline with product details
- Buttons: 32x32px
- Input: 48px width

**Item Actions**:
- Save for later: Checkbox or link
- Remove: X icon button
- Update on quantity change: Debounced 500ms

**Order Summary**:
- Follows sidebar spec (section 1.5)
- Sticky positioning

**Recommendations**:
- Below cart items
- 4 columns
- Standard product card (smaller)

---

## 4. INTERACTION PATTERNS

### 4.1 Hover Effects

**Product Card Hover**:

**Behavior**:
- Trigger: Mouse enters card area
- Effect: Card lifts (translateY(-4px))
- Shadow: Increases to 0 8px 24px rgba(0,0,0,0.12)
- Transition: 200ms ease all properties
- Additional: "Quick View" button fades in (desktop only)

**Button Hover**:

**Primary Button**:
- Background color: Darkens (#1976D2 → #1565C0)
- Shadow: Adds 0 4px 12px rgba(25, 118, 210, 0.4)
- Transition: All 200ms ease

**Secondary Button**:
- Border color: Changes to primary color
- Text color: Changes to primary color
- Background: Subtle tint rgba(25, 118, 210, 0.04)
- Transition: All 200ms ease

**Navigation Hover**:

**Mega Menu**:
- Trigger: Hover over category nav item
- Delay: 200ms before showing
- Animation: Fade in (opacity 0 → 1) + slide down (translateY(-10px) → 0)
- Duration: 200ms ease
- Backdrop: Optional slight overlay on page content

**Link Hover**:
- Text decoration: Underline
- Color: Slightly lighter or darker
- Transition: 150ms ease

### 4.2 Click/Tap Interactions

**Add to Cart Animation**:

**Behavior**:
1. Product image clones and shrinks
2. Animated path from product to cart icon
3. Cart icon bounces
4. Badge number updates
5. Toast notification appears
6. Duration: 400-600ms total

**Animation Specifications**:
- Clone: Exact copy of product image
- Path: Bezier curve from product to cart
- Scale: 1.0 → 0.2 (shrinks)
- Opacity: 1.0 → 0.0 (fades)
- Cart bounce: Scale 1.0 → 1.2 → 1.0, duration 300ms
- Badge update: Smooth number increment

**Toast Notification**:
- Position: Bottom right (desktop), bottom center (mobile)
- Dimensions: Max 400px width, auto height
- Padding: 16px
- Background: #323232 (dark) or #FFFFFF (light)
- Text color: #FFFFFF (dark) or #212121 (light)
- Border radius: 8px
- Shadow: 0 4px 12px rgba(0,0,0,0.2)
- Duration: 3-5 seconds auto-dismiss
- Actions: Optional "View Cart" button, "Dismiss" X icon
- Animation in: Slide up + fade in, 300ms
- Animation out: Fade out, 200ms

**Wishlist Toggle**:

**Behavior**:
- Icon: Heart outline (unfilled) ⇄ Heart filled
- Color: Gray (#9E9E9E) → Red (#EF4444)
- Animation: Scale 1.0 → 1.3 → 1.0 (heartbeat), 400ms
- Feedback: Toast notification or subtle badge update

**States**:
- Unfavorited: Outline icon, gray
- Favorited: Filled icon, red
- Transition: 200ms ease

### 4.3 Form Interactions

**Real-Time Validation**:

**Trigger**: On blur (field loses focus)

**Visual Indicators**:

**Valid State**:
- Border color: Green (#4CAF50)
- Icon: Checkmark (right side of input)
- Message: None or "Looks good!"

**Invalid State**:
- Border color: Red (#EF4444)
- Icon: Exclamation mark
- Message: Error text below input
- Error text color: Red (#EF4444)
- Error text size: 12px

**Validation Rules**:
- Email: Valid email format (regex)
- Password: Minimum 8 characters, complexity requirements
- Phone: Valid phone format for region
- Credit card: Luhn algorithm, format by card type
- Required fields: Non-empty

**Error Messages**:
- Specific and actionable
- Examples:
  - "Please enter a valid email address"
  - "Password must be at least 8 characters"
  - "This field is required"

**Auto-Save Cart**:

**Behavior**:
- Trigger: Quantity change, item removal, promo code applied
- Debounce: 500ms after last change
- Visual feedback: Subtle saving indicator or spinner
- Success: Update totals, show checkmark briefly
- Error: Show error message, revert changes

**Implementation Pattern**:
- Optimistic updates: Update UI immediately
- Background save: Send to server
- Handle conflicts: Server response overrides if different
- Retry logic: Auto-retry on network failure (3 attempts)

### 4.4 Loading States

**Button Loading**:

**Visual Changes**:
- Disable button interaction
- Text: Hide or dim opacity to 0.5
- Spinner: Show centered spinner icon
- Spinner size: 20x20px
- Spinner color: Matches button text color
- Maintains button dimensions

**Spinner Animation**:
- Rotation: 360° continuous
- Duration: 1000ms
- Easing: Linear
- Icon: Circular spinner or three dots

**Skeleton Screens**:

**Purpose**: Show content structure while loading

**Pattern**:
```
┌─────────────────────┐
│ [████████]          │ ← Skeleton image (gray rectangle)
│ [███████████]       │ ← Skeleton text (gray bars)
│ [█████]             │ ← Skeleton text (shorter)
│ [██████████]        │ ← Skeleton text
└─────────────────────┘
```

**Specifications**:
- Background color: #E0E0E0 or #F0F0F0
- Animation: Shimmer effect (gradient moving left to right)
- Shimmer duration: 1.5s infinite
- Gradient: Linear from #F0F0F0 to #E0E0E0 to #F0F0F0
- Match actual content layout

**Use Cases**:
- Product cards loading
- Page content loading
- List items loading
- Profile information loading

**Page Loading**:

**Initial Load**:
- Show skeleton screens for main content areas
- Progressive rendering: Show content as it loads
- Critical content first: Header, then main content, then secondary

**Infinite Scroll**:
- Loading indicator at bottom
- Spinner or "Loading more..." text
- Smooth content append (no jump)

### 4.5 Modal Interactions

**Quick View Modal**:

**Opening**:
- Trigger: Click "Quick View" button on product card
- Animation: Fade in (opacity 0 → 1) + scale (0.9 → 1.0)
- Duration: 300ms ease
- Backdrop: Semi-transparent black rgba(0,0,0,0.5)
- Body scroll: Disabled when modal open

**Layout**:
```
┌─────────────────────────────────────┐
│ Product Quick View              [×] │
├─────────────────────────────────────┤
│                                     │
│  [Images]    Product Name           │
│  [Carousel]  Brand                  │
│              ★★★★☆ (123)           │
│              $149.99 $199.99        │
│                                     │
│              Color: [○ ○ ○]        │
│              Size: [S M L XL]       │
│              Qty: [-][1][+]         │
│                                     │
│              [Add to Cart]          │
│              [View Full Details]    │
│                                     │
└─────────────────────────────────────┘
```

**Specifications**:
- Max width: 900px
- Max height: 80vh
- Padding: 32px
- Border radius: 12px
- Background: White
- Shadow: 0 20px 60px rgba(0,0,0,0.3)
- Centered on viewport

**Closing**:
- Close button: Top right, 32x32px
- Click backdrop: Closes modal
- Escape key: Closes modal
- Animation: Reverse of opening
- Focus return: Return focus to trigger element

**Focus Management**:
- Trap focus within modal
- First focusable: Close button or first input
- Tab order: Logical flow through modal elements
- Last element tabs to first: Creates loop

**Accessibility**:
- ARIA role: "dialog"
- ARIA label: Product name
- ARIA modal: "true"
- Focus indicator: Visible on all elements

---

## 5. ACCESSIBILITY IMPLEMENTATION

### 5.1 Semantic HTML

**Page Structure**:

**Required Landmarks**:
```html
<header role="banner">
  <!-- Site header, logo, main navigation -->
</header>

<nav role="navigation" aria-label="Main navigation">
  <!-- Primary navigation menu -->
</nav>

<main role="main" id="main-content">
  <!-- Primary page content -->
</main>

<aside role="complementary" aria-label="Filters">
  <!-- Sidebar content, filters, related info -->
</aside>

<footer role="contentinfo">
  <!-- Site footer, links, copyright -->
</footer>
```

**Heading Hierarchy**:
- H1: Page title (one per page)
- H2: Major sections
- H3: Subsections
- H4-H6: Further nested content
- No skipped levels (H1 → H3 is incorrect)

**Lists**:
- Ordered lists `<ol>` for sequential items
- Unordered lists `<ul>` for non-sequential
- Definition lists `<dl>` for term-description pairs

**Forms**:
- Every input has associated `<label>`
- Related inputs grouped in `<fieldset>` with `<legend>`
- Use semantic input types (email, tel, url, date, etc.)

### 5.2 Keyboard Navigation

**Skip Links**:

**Implementation**:
```html
<a href="#main-content" class="skip-link">Skip to main content</a>
```

**Specifications**:
- Position: Absolute, off-screen
- Show on focus: Move to visible position
- Style on focus: High contrast, clear outline
- Location: First element in `<body>`
- Target: Main content area (skip header/nav)

**Visual Design**:
- Background: Primary color (#1976D2)
- Text color: White
- Padding: 8px 16px
- Font size: 14px
- Top position: 0 when focused
- Z-index: 100 (above all content)

**Tab Order**:

**Natural Flow**:
- Top to bottom
- Left to right
- Logical reading order

**Interactive Elements**:
- Links, buttons, form inputs
- Custom interactive elements need `tabindex="0"`
- Non-interactive decorative elements: `tabindex="-1"` or aria-hidden

**Focus Trap in Modals**:

**Behavior**:
- When modal opens: Focus first element
- Tab from last element: Cycles to first
- Shift+Tab from first: Cycles to last
- Escape key: Closes modal
- On close: Return focus to trigger

**Keyboard Shortcuts**:

**Global Shortcuts**:
- `/` : Focus search input
- `Esc` : Close modal/dropdown/overlay
- `?` or `Shift+?` : Show keyboard shortcuts help
- `←/→` : Navigate carousel/gallery

**Product Grid**:
- Arrow keys: Navigate between products
- Enter: Open product detail
- Space: Trigger action (add to cart, etc.)

### 5.3 Screen Reader Support

**ARIA Labels & Descriptions**:

**Inputs**:
```html
<label for="email">Email Address</label>
<input
  type="email"
  id="email"
  aria-required="true"
  aria-invalid="false"
  aria-describedby="email-error email-help"
>
<span id="email-help" class="help-text">
  We'll never share your email
</span>
<span id="email-error" role="alert" style="display: none;">
  Please enter a valid email address
</span>
```

**Buttons**:
```html
<!-- Button with visible text (no aria-label needed) -->
<button>Add to Cart</button>

<!-- Icon button needs label -->
<button aria-label="Add Wireless Headphones to cart">
  <svg><!-- cart icon --></svg>
</button>

<!-- Button with dynamic content -->
<button aria-label="Remove Wireless Headphones from cart">
  <svg><!-- X icon --></svg>
</button>
```

**Images**:
```html
<!-- Informative image -->
<img src="product.jpg" alt="Wireless Headphones XL in black color">

<!-- Decorative image -->
<img src="divider.svg" alt="" role="presentation">

<!-- Complex image (product card) -->
<div role="img" aria-label="Product: Wireless Headphones XL, Price: $149.99, Rating: 4.5 stars">
  <img src="product.jpg" alt="">
  <p>Wireless Headphones XL</p>
  <p>$149.99</p>
  <p>★★★★☆</p>
</div>
```

**Live Regions**:

**Cart Updates**:
```html
<div aria-live="polite" aria-atomic="true" class="sr-only">
  <!-- Announces: "Cart updated: 3 items, total $127.50" -->
</div>
```

**Search Results**:
```html
<div aria-live="polite" aria-atomic="false">
  <p>Showing <span id="result-count">47</span> results for "wireless headphones"</p>
</div>
```

**Alerts (Errors)**:
```html
<div role="alert" aria-live="assertive" class="error-banner">
  Error: Payment was declined. Please try a different payment method.
</div>
```

**Announcements**:

**Pattern for Dynamic Updates**:
- Create temporary live region
- Insert message
- Remove after announcement (1 second delay)
- Use aria-live="polite" for non-urgent
- Use aria-live="assertive" for urgent

**Common Announcements**:
- "Item added to cart"
- "Loading more products"
- "Filters applied, showing X results"
- "Product removed from wishlist"

### 5.4 Color & Contrast

**WCAG AA Compliant Palette**:

**Text Colors**:
- Primary text on white: #212121 (16.1:1 contrast ratio)
- Secondary text on white: #757575 (4.6:1 contrast ratio)
- Disabled text: #BDBDBD (decorative only, don't convey meaning)

**Brand Colors (with White Text)**:
- Primary #1976D2: 4.5:1 contrast ✓
- Primary dark #1565C0: 5.3:1 contrast ✓

**Semantic Colors (with White Text)**:
- Success #2E7D32: 4.5:1 contrast ✓
- Error #C62828: 4.5:1 contrast ✓
- Warning #F57C00: Use with dark text (4.5:1 with #000000) ✓

**UI Elements**:
- Border default #E0E0E0: 3:1 on white ✓
- Border focus #1976D2: High contrast ✓

**Information Not Conveyed by Color Alone**:
- Error states: Icon + color + text
- Success states: Icon + color + text
- Required fields: Asterisk + label text
- Disabled states: Opacity + cursor change
- Links: Underline on hover + color

**Focus Indicators**:

**Specifications**:
- Outline width: 2px
- Outline color: #1976D2 or high contrast to background
- Outline offset: 2px
- Outline style: Solid

**Custom Focus Styles**:
- Buttons: 3px outline + 3px offset + subtle shadow
- Inputs: Border color change + subtle glow
- Cards: Border + shadow increase
- Links: Underline + outline

### 5.5 Testing Checklist

**Automated Testing Tools**:
- axe DevTools browser extension
- Lighthouse accessibility audit
- WAVE browser extension
- Pa11y command-line tool

**Manual Testing**:

**Keyboard Only**:
- [ ] Unplug mouse
- [ ] Tab through all interactive elements
- [ ] Verify visible focus indicators
- [ ] Test all keyboard shortcuts
- [ ] Verify focus trap in modals
- [ ] Test skip links functionality

**Screen Reader Testing**:
- [ ] NVDA (Windows) - Free, most common
- [ ] JAWS (Windows) - Industry standard
- [ ] VoiceOver (Mac) - Built-in
- [ ] TalkBack (Android mobile)
- [ ] Verify all images have alt text
- [ ] Verify form labels announce correctly
- [ ] Test live region announcements
- [ ] Verify heading structure

**Zoom & Scaling**:
- [ ] Test at 200% browser zoom
- [ ] Verify no horizontal scrolling
- [ ] Verify text remains readable
- [ ] Verify layouts don't break

**Visual Testing**:
- [ ] High contrast mode (Windows)
- [ ] Color blindness simulation (protanopia, deuteranopia, tritanopia)
- [ ] Verify color contrast ratios
- [ ] Verify information not conveyed by color alone

**Form Testing**:
- [ ] Verify all inputs have labels
- [ ] Test error message announcements
- [ ] Verify inline validation
- [ ] Test form submission with errors
- [ ] Verify required field indicators

**Modal Testing**:
- [ ] Focus moves to modal on open
- [ ] Focus trapped within modal
- [ ] Escape key closes modal
- [ ] Focus returns to trigger on close
- [ ] Background content inert

**Mobile Accessibility**:
- [ ] Touch target size minimum 44x44px
- [ ] Verify gesture alternatives (swipe has button alternative)
- [ ] Test with mobile screen readers
- [ ] Verify responsive design at various sizes

---

## Revision History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2025-11-17 | Initial comprehensive web app UX/UI guide consolidating all aspects |
| 2.0 | 2025-11-18 | Refactored to stack-agnostic design specification; removed all CSS, JavaScript, HTML implementation code; transformed to visual and behavioral requirements; enhanced component specifications with detailed design tokens |

---

## Implementation Notes

**Component Design Approach**:
- Atomic design methodology (Atoms → Molecules → Organisms → Templates)
- Design tokens for consistency (colors, spacing, typography, shadows)
- Component states clearly defined (default, hover, active, disabled, loading, error)
- Responsive behavior specified for all breakpoints

**Accessibility First**:
- WCAG 2.1 AA compliance mandatory
- Keyboard navigation fully supported
- Screen reader compatibility verified
- Color contrast ratios met for all text
- Focus management properly implemented

**Performance Considerations**:
- Lazy loading for images below fold
- Code splitting by route
- Skeleton screens for perceived performance
- Debounced search and form inputs
- Optimistic UI updates

**Cross-Browser Support**:
- All modern browsers (Chrome, Firefox, Safari, Edge)
- Graceful degradation for older browsers
- Progressive enhancement approach
- Feature detection not browser detection

**Responsive Design**:
- Mobile-first approach
- Breakpoints defined for all device categories
- Touch-friendly sizing on mobile (44x44px minimum)
- Mouse-optimized interactions on desktop (hover states, smaller targets)
