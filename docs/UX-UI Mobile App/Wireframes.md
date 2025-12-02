# Mobile App - Wireframes Specification

## Document Information
- **Version**: 1.0
- **Date**: November 17, 2025
- **Platform**: iOS and Android Mobile Applications
- **Format**: Detailed textual wireframe descriptions
- **Status**: Draft

## 1. Introduction

This document provides detailed wireframe descriptions for all key screens in the mobile application. Each wireframe includes layout structure, component placement, content hierarchy, interactive elements, and behavioral annotations.

## 2. Wireframe Notation

```
┌────────────────┐   Container/Box
│   Content      │
└────────────────┘

[Button Text]        Tappable button
[Icon]              Icon button
●●●○○               Status indicator
━━━━━━━━━━━━        Divider line
▼                   Dropdown indicator
[Image]             Image placeholder
```

## 3. Authentication Screens

### 3.1 Splash Screen
```
┌──────────────────────────────────┐
│          Status Bar              │ (System)
├──────────────────────────────────┤
│                                  │
│                                  │
│                                  │
│           [APP LOGO]             │ (Large, centered)
│         ShopApp                  │ (Brand name)
│                                  │
│                                  │
│        [Loading spinner]         │ (Subtle animation)
│                                  │
│                                  │
│                                  │
│                                  │
└──────────────────────────────────┘

Behavior:
- Auto-displays for 2 seconds
- Checks authentication status
- Transitions to Onboarding (first launch) or Home (returning user)
```

### 3.2 Onboarding Carousel (Slide 1 of 3)
```
┌──────────────────────────────────┐
│   [Skip]                    (1/3)│ (Top-right link)
├──────────────────────────────────┤
│                                  │
│                                  │
│       [Illustration Image]       │ (Hero visual)
│      Shopping Experience         │
│                                  │
│                                  │
├──────────────────────────────────┤
│    Shop Thousands of Products    │ (Headline-1, bold)
│                                  │
│   Browse curated collections     │ (Body-1, centered)
│   from top brands worldwide      │
│                                  │
├──────────────────────────────────┤
│         ●○○                      │ (Page indicators)
│                                  │
│         [Next]                   │ (Primary button)
│                                  │
└──────────────────────────────────┘

Interactions:
- Swipe left: Next slide
- Tap [Next]: Next slide
- Tap [Skip]: Jump to Login/Register
- Auto-advance after 5 seconds (optional)
```

### 3.3 Login Screen
```
┌──────────────────────────────────┐
│  [×]                             │ (Close button)
├──────────────────────────────────┤
│                                  │
│      Welcome Back                │ (Headline-1)
│   Sign in to continue            │ (Body-2, grey)
│                                  │
├──────────────────────────────────┤
│  Email Address                   │ (Label)
│  ┌────────────────────────────┐  │
│  │ [📧] ________________  [×] │  │ (Input with icons)
│  └────────────────────────────┘  │
│                                  │
│  Password                        │
│  ┌────────────────────────────┐  │
│  │ [🔒] ________________  [👁]│  │ (Password with toggle)
│  └────────────────────────────┘  │
│                                  │
│  [Forgot Password?]              │ (Link, right-aligned)
│                                  │
│  [Sign In]                       │ (Primary button, full-width)
│                                  │
│  ─────────  or  ─────────        │ (Divider with text)
│                                  │
│  [Continue with Apple]           │ (Social button)
│  [Continue with Google]          │
│  [Continue with Facebook]        │
│                                  │
│  Don't have an account?          │
│  [Create Account]                │ (Link)
│                                  │
│  [Continue as Guest]             │ (Text link, centered)
│                                  │
└──────────────────────────────────┘

States:
- Empty: Placeholder text visible
- Typing: Clear button (×) appears
- Error: Red border, error message below field
- Loading: Button shows spinner

Behavior:
- Validation on blur
- Enable Face ID/Touch ID option after successful login
- "Remember me" persists session
```

## 4. Home & Discovery Screens

### 4.1 Home Dashboard (Logged In)
```
┌──────────────────────────────────┐
│  ═  ShopApp          [🔍] [🛒³] │ (Navigation bar)
├──────────────────────────────────┤
│                                  │ ← Scrollable content starts
│  Good Morning, Sarah! 👋         │ (Personalized greeting)
│                                  │
│  ┌────────────────────────────┐  │
│  │ [Banner Image Carousel]    │  │ (Auto-rotating, 3-5 slides)
│  │    ●●○○                    │  │ (Indicators below)
│  └────────────────────────────┘  │
│                                  │
│  Your Orders                     │ (Section header) [View All →]
│  ┌──────┐ ┌──────┐ ┌──────┐    │
│  │Order │ │Order │ │Order │    │ (Horizontal scroll)
│  │#1234 │ │#1235 │ │#1236 │    │
│  │●●●●○ │ │ ✓    │ │●○○○○ │    │ (Status)
│  └──────┘ └──────┘ └──────┘    │
│                                  │
│  Quick Reorder                   │ (Section header)
│  ┌─────────────────────────────┐ │
│  │[Img] Product Name      [+] │ │ (Reorder row)
│  │      $29.99                │ │
│  ├─────────────────────────────┤ │
│  │[Img] Product Name      [+] │ │
│  │      $49.99                │ │
│  └─────────────────────────────┘ │
│                                  │
│  Recommended for You             │ (Section header)
│  ┌──────┐ ┌──────┐ ┌──────┐    │
│  │[Img] │ │[Img] │ │[Img] │    │ (Product cards,
│  │Name  │ │Name  │ │Name  │    │  horizontal scroll)
│  │$99   │ │$149  │ │$79   │    │
│  └──────┘ └──────┘ └──────┘    │
│                                  │
│  Shop by Category                │ (Section header) [See All →]
│  ┌──────┐ ┌──────┐ ┌──────┐    │
│  │[Img] │ │[Img] │ │[Img] │    │ (Category tiles)
│  │Elect.│ │Fash. │ │Home  │    │
│  └──────┘ └──────┘ └──────┘    │
│                                  │
│  New Arrivals                    │
│  ┌──────┐ ┌──────┐              │
│  │[Img] │ │[Img] │              │ (2-column grid)
│  │      │ │      │              │
│  └──────┘ └──────┘              │
│  ┌──────┐ ┌──────┐              │
│  │[Img] │ │[Img] │              │
│  └──────┘ └──────┘              │
│                                  │ ← Scrollable content ends
├──────────────────────────────────┤
│[🏠] [🛍] [🔍] [🛒³] [👤]        │ (Tab bar navigation)
│Home Shop Search Cart  Account   │
└──────────────────────────────────┘

Layout:
- Padding: 16pt sides
- Section spacing: 24pt vertical
- Card spacing: 12pt horizontal
- Pull-to-refresh enabled

Interactions:
- Swipe banner: Change promotion
- Tap order card: View order details
- Tap [+] reorder: Add to cart instantly
- Tap product: Product detail
- Horizontal scroll: Load more in section
- Tap [See All]: Category page
```

### 4.2 Category Browser
```
┌──────────────────────────────────┐
│  [< Back]  Categories       [🔍]│ (Nav bar)
├──────────────────────────────────┤
│  ┌────────────────────────────┐  │ ← Grid layout
│  │  ┌──────┐    ┌──────┐      │  │
│  │  │[Img] │    │[Img] │      │  │ (2 columns)
│  │  │Elect.│    │Fashion│     │  │
│  │  │2.5K  │    │4.2K   │     │  │ (Item count)
│  │  └──────┘    └──────┘      │  │
│  │                            │  │
│  │  ┌──────┐    ┌──────┐      │  │
│  │  │[Img] │    │[Img] │      │  │
│  │  │Home  │    │Sports │     │  │
│  │  │1.8K  │    │3.1K   │     │  │
│  │  └──────┘    └──────┘      │  │
│  │                            │  │
│  │  ┌──────┐    ┌──────┐      │  │
│  │  │[Img] │    │[Img] │      │  │
│  │  │Beauty│    │Toys   │     │  │
│  │  │987   │    │654    │     │  │
│  │  └──────┘    └──────┘      │  │
│  └────────────────────────────┘  │
│                                  │
├──────────────────────────────────┤
│[🏠] [🛍] [🔍] [🛒³] [👤]        │
└──────────────────────────────────┘

Card Size: (Screen width - 44pt) / 2 per column
Card Components:
- Square image (aspect 1:1)
- Category name (centered, bold)
- Product count (centered, grey)
- Rounded corners (8pt)
- Shadow (subtle)

Tap Behavior:
- Navigate to category detail with subcategories or products
```

## 5. Product Experience Screens

### 5.1 Product Listing (Category Detail)
```
┌──────────────────────────────────┐
│  [<] Electronics  [⋮] [🔍] [🛒³]│ (Nav bar)
├──────────────────────────────────┤
│  Laptops (247 products)          │ (Breadcrumb/Subtitle)
│                                  │
│  ┌────────────────────────────┐  │ (Filter chips row)
│  │ [Brand ▼] [Price ▼] [+]   │  │ (Horizontal scroll)
│  └────────────────────────────┘  │
│                                  │
│  ┌────────────────────────────┐  │ (Active filters)
│  │ Nike × | $50-$100 ×        │  │ (Removable chips)
│  └────────────────────────────┘  │
│                                  │
│  Sort: [Price: Low to High ▼]   │ (Dropdown)
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │ (Divider)
│                                  │ ← Grid starts
│  ┌──────────┐  ┌──────────┐    │
│  │ [Image]  │  │ [Image]  │    │ (Product cards)
│  │ ♡  -30%  │  │ ♡  NEW   │    │ (Heart + badge)
│  │          │  │          │    │
│  │ Product  │  │ Product  │    │ (Name, 2 lines)
│  │ Name 1   │  │ Name 2   │    │
│  │ Brand    │  │ Brand    │    │ (Grey text)
│  │ ★★★★☆4.5 │  │ ★★★★★5.0 │    │ (Rating)
│  │ $79.99   │  │ $149.99  │    │ (Price, bold)
│  │ $99.99   │  │          │    │ (Original, strikethrough)
│  └──────────┘  └──────────┘    │
│                                  │
│  ┌──────────┐  ┌──────────┐    │
│  │ [Image]  │  │ [Image]  │    │
│  │ ♡        │  │ ♡  SALE  │    │
│  │          │  │          │    │
│  │ Product  │  │ Product  │    │
│  │ Name 3   │  │ Name 4   │    │
│  │ Brand    │  │ Brand    │    │
│  │ ★★★☆☆3.8 │  │ ★★★★☆4.2 │    │
│  │ $199.99  │  │ $59.99   │    │
│  └──────────┘  └──────────┘    │
│                                  │
│  (Load more as scrolling...)     │ ← Infinite scroll
│                                  │
├──────────────────────────────────┤
│[🏠] [🛍] [🔍] [🛒³] [👤]        │
└──────────────────────────────────┘

Grid:
- 2 columns
- Gap: 12pt
- Margin: 16pt sides
- Card aspect: 3:4 (image) + info

Interactions:
- Tap [⋮]: Grid/List toggle
- Tap [+]: Open filters sheet
- Tap chip: Edit filter
- Tap × on chip: Remove filter
- Tap dropdown: Sort options menu
- Tap ♡: Toggle favorite
- Tap card: Product detail
- Scroll: Infinite load
- Pull down: Refresh
```

### 5.2 Product Detail Screen
```
┌──────────────────────────────────┐
│  [<]  [♡] [Share] [⋯]           │ (Transparent nav, overlays image)
├──────────────────────────────────┤
│  ┌────────────────────────────┐  │ ← Image gallery (full width)
│  │                            │  │
│  │                            │  │
│  │     [Product Image]        │  │ (Swipeable, 3:4 aspect)
│  │                            │  │
│  │                            │  │
│  │         ●●○○               │  │ (Page indicators)
│  └────────────────────────────┘  │
│                                  │
│  ┌────────────────────────────┐  │ (Thumbnail strip, horizontal scroll)
│  │ [▨][▨][▨][▨][▨]           │  │
│  └────────────────────────────┘  │
│                                  │
│  Premium Wireless Headphones     │ (Product name, Headline-2)
│  by AudioBrand                   │ (Brand, grey, link)
│                                  │
│  ★★★★☆ 4.5 (1,234 reviews)      │ (Rating, tap to expand)
│                                  │
│  $149.99  $199.99                │ (Price, sale price bold)
│  Save $50 (25% off)              │ (Savings, green)
│                                  │
│  [🎁 View in AR]                 │ (Special button if AR available)
│                                  │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │ (Divider)
│                                  │
│  Color: Black                [▼]│ (Expandable selector)
│  ┌────────────────────────────┐  │
│  │ (●)(○)(○)(○)              │  │ (Color swatches)
│  └────────────────────────────┘  │
│                                  │
│  Size: Medium                [▼]│
│  ┌────────────────────────────┐  │
│  │ [S] [M] [L] [XL]          │  │ (Size chips, M selected)
│  └────────────────────────────┘  │
│                                  │
│  Quantity                        │
│  ┌────────────────────────────┐  │
│  │    [-]   [2]   [+]         │  │ (Stepper)
│  └────────────────────────────┘  │
│                                  │
│  ✓ In Stock (24 available)       │ (Stock status, green)
│  🚚 Free shipping on orders >$50 │ (Shipping info)
│  ↩️ Free returns within 30 days  │
│                                  │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  Description                 [▼]│ (Collapsible section)
│  ┌────────────────────────────┐  │
│  │ High-quality wireless...   │  │ (Text, 3 lines preview)
│  │ [Read More]                │  │
│  └────────────────────────────┘  │
│                                  │
│  Specifications              [▼]│
│  Reviews (1,234)             [▼]│
│  Shipping & Returns          [▼]│
│                                  │
│  Related Products                │ (Horizontal scroll)
│  ┌────┐ ┌────┐ ┌────┐          │
│  │[Im]│ │[Im]│ │[Im]│          │
│  └────┘ └────┘ └────┘          │
│                                  │
│  Recently Viewed                 │
│  ┌────┐ ┌────┐ ┌────┐          │
│  │[Im]│ │[Im]│ │[Im]│          │
│  └────┘ └────┘ └────┘          │
│                                  │
├──────────────────────────────────┤
│  $149.99   [Add to Cart]        │ ← Sticky footer
└──────────────────────────────────┘

Sticky Elements:
- Nav bar (transparent → opaque on scroll)
- Price + Add to Cart footer (always visible)

Interactions:
- Swipe images: Navigate gallery
- Pinch image: Zoom in/out
- Tap thumbnail: Jump to image
- Tap color swatch: Change variant
- Tap size chip: Select size
- Tap [+]/[-]: Adjust quantity
- Tap [▼]: Expand section
- Tap [Add to Cart]: Add + show mini cart
- Long press image: Quick zoom
```

## 6. Cart & Checkout Screens

### 6.1 Shopping Cart
```
┌──────────────────────────────────┐
│  [<] Cart (3 items)         [⋯] │ (Nav bar)
├──────────────────────────────────┤
│                                  │ ← Scrollable items
│  ┌────────────────────────────┐  │ ← Cart item card
│  │ [Image] │ Product Name 1   │  │
│  │   80px  │ Brand            │  │
│  │         │ Size: M, Blue    │  │
│  │         │ [-] [1] [+] $99  │  │
│  │         │ ☐ Save for later │  │
│  │         │              [×] │  │ (Remove)
│  └────────────────────────────┘  │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  ┌────────────────────────────┐  │
│  │ [Image] │ Product Name 2   │  │
│  │         │ Brand            │  │
│  │         │ Size: L          │  │
│  │         │ [-] [2] [+] $80  │  │
│  │         │ ☐ Save for later │  │
│  │         │              [×] │  │
│  └────────────────────────────┘  │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  ┌────────────────────────────┐  │
│  │ [Image] │ Product Name 3   │  │
│  │         │ Brand            │  │
│  │         │ No variant       │  │
│  │         │ [-] [1] [+] $149 │  │
│  │         │ ☐ Save for later │  │
│  │         │              [×] │  │
│  └────────────────────────────┘  │
│                                  │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  Promo Code                      │
│  ┌────────────────────────────┐  │
│  │ [Enter code...]    [Apply] │  │
│  └────────────────────────────┘  │
│                                  │
│  You might also like...          │ (Cross-sell)
│  ┌────┐ ┌────┐ ┌────┐          │
│  │[Im]│ │[Im]│ │[Im]│          │
│  └────┘ └────┘ └────┘          │
│                                  │ ← Sticky summary starts
├──────────────────────────────────┤
│  ┌────────────────────────────┐  │ ← Expandable summary
│  │ Order Summary          [▲]│  │
│  ├────────────────────────────┤  │
│  │ Subtotal (3 items)  $328.00│  │
│  │ Shipping            $12.99 │  │
│  │ Tax                 $27.20 │  │
│  │ Discount (SAVE20)  -$65.60 │  │ (Green, removable ×)
│  ├────────────────────────────┤  │
│  │ Total              $302.59 │  │ (Large, bold)
│  │                            │  │
│  │ [Proceed to Checkout]      │  │ (Primary button)
│  └────────────────────────────┘  │
└──────────────────────────────────┘

States:
- Empty cart: Shows empty state with "Continue Shopping"
- Swipe item (iOS): Reveals delete
- Long press (Android): Shows delete option
- Out of stock item: Grey overlay, alert icon

Behaviors:
- Tap quantity +/-: Update instantly (debounced 500ms sync)
- Tap ×: Confirm delete → Show undo snackbar
- Tap Save for later: Move to separate section
- Tap promo code Apply: Validate and apply
- Summary sticky at bottom or collapsible
```

### 6.2 Checkout - Shipping Address
```
┌──────────────────────────────────┐
│  [<] Checkout                    │
├──────────────────────────────────┤
│  ●━━━○━━━○━━━○                   │ (Progress: Step 1 of 4)
│  Address  Ship  Pay  Review      │
│                                  │
│  Shipping Address                │ (Section header)
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  ┌────────────────────────────┐  │ ← Saved address (if registered)
│  │ (●) Home             [Edit]│  │
│  │                            │  │
│  │ John Doe                   │  │
│  │ 123 Main St, Apt 4B        │  │
│  │ New York, NY 10001         │  │
│  │ United States              │  │
│  │ +1 (555) 123-4567          │  │
│  │                            │  │
│  │ ☑ Set as default           │  │
│  └────────────────────────────┘  │
│                                  │
│  ┌────────────────────────────┐  │
│  │ (○) Work             [Edit]│  │
│  │                            │  │
│  │ John Doe                   │  │
│  │ 456 Office Blvd            │  │
│  │ (collapsed until selected) │  │
│  └────────────────────────────┘  │
│                                  │
│  [+ Add New Address]             │ (Secondary button)
│                                  │
│                                  │
│                                  │
├──────────────────────────────────┤
│  Subtotal: $302.59               │ (Summary - sticky)
│  [Continue to Shipping Method]   │
└──────────────────────────────────┘

Guest Flow (No saved addresses):
- Shows full form instead:
  - Full Name *
  - Phone Number *
  - Address Line 1 *
  - Address Line 2
  - City *
  - State/Province * (Dropdown)
  - ZIP/Postal Code *
  - Country * (Dropdown)
  - [Save address for next time] (checkbox)

Validation:
- Real-time validation on blur
- Red border + error message for invalid
- Address autocomplete suggestions appear below field
```

## 7. Account & Profile Screens

### 7.1 Account Dashboard
```
┌──────────────────────────────────┐
│  Account                    [⚙️] │ (Settings icon top-right)
├──────────────────────────────────┤
│  ┌────────────────────────────┐  │ ← Profile header
│  │  [Avatar]  John Doe        │  │
│  │   80px     john@email.com  │  │
│  │            Member since... │  │
│  └────────────────────────────┘  │
│                                  │
│  ┌────────────────────────────┐  │ ← Loyalty info (if applicable)
│  │ Gold Member ⭐              │  │
│  │ 1,250 points ($12.50)      │  │
│  │ [View Rewards]             │  │
│  └────────────────────────────┘  │
│                                  │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  Your Orders              [→]   │ (Menu item with arrow)
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  Addresses                [→]   │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  Payment Methods          [→]   │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  Subscriptions (2)        [→]   │ (Badge shows count)
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  Wishlist                 [→]   │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  Notifications            [→]   │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  Settings                 [→]   │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  Help & Support           [→]   │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  [Sign Out]                      │ (Text button, centered)
│                                  │
├──────────────────────────────────┤
│[🏠] [🛍] [🔍] [🛒³] [👤]        │
└──────────────────────────────────┘

Interactions:
- Tap avatar: Edit profile
- Tap menu item: Navigate to section
- Tap [⚙️]: Settings screen
- Tap [Sign Out]: Confirmation dialog
```

### 7.2 Order History
```
┌──────────────────────────────────┐
│  [<] Your Orders            [🔍]│ (Search orders)
├──────────────────────────────────┤
│  ┌────────────────────────────┐  │ ← Filter tabs
│  │ All | Active | Delivered  │  │ (Horizontal scroll)
│  │       | Returned           │  │
│  └────────────────────────────┘  │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │ ← Order cards
│  ┌────────────────────────────┐  │
│  │ Order #123456              │  │ (Order number, link)
│  │ Nov 15, 2025               │  │ (Date)
│  │                            │  │
│  │ [Img][Img][Img] +2 more    │  │ (Item thumbnails)
│  │                            │  │
│  │ ● Out for Delivery         │  │ (Status badge - animated)
│  │ Expected today by 8 PM     │  │ (Estimate)
│  │                            │  │
│  │ Total: $302.59             │  │ (Amount)
│  │                            │  │
│  │ [Track Order] [View Details]│  │ (Action buttons)
│  └────────────────────────────┘  │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  ┌────────────────────────────┐  │
│  │ Order #123455              │  │
│  │ Nov 10, 2025               │  │
│  │                            │  │
│  │ [Img][Img]                 │  │
│  │                            │  │
│  │ ✓ Delivered Nov 12         │  │ (Completed - green)
│  │                            │  │
│  │ Total: $149.99             │  │
│  │                            │  │
│  │ [Return Items] [Buy Again] │  │
│  └────────────────────────────┘  │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  ┌────────────────────────────┐  │
│  │ Order #123454              │  │
│  │ Nov 3, 2025                │  │
│  │                            │  │
│  │ [Img][Img][Img]            │  │
│  │                            │  │
│  │ ✗ Cancelled                │  │ (Cancelled - grey)
│  │                            │  │
│  │ Total: $89.99              │  │
│  │                            │  │
│  │ [View Details]             │  │
│  └────────────────────────────┘  │
│                                  │
│  (Load more...)                  │ ← Infinite scroll
│                                  │
├──────────────────────────────────┤
│[🏠] [🛍] [🔍] [🛒³] [👤]        │
└──────────────────────────────────┘

States:
- Active orders: Show tracking
- Delivered: Show return/reorder options
- Cancelled: No actions available

Interactions:
- Tap order card: Order details
- Tap [Track Order]: Tracking screen
- Tap [Return Items]: Return flow
- Tap [Buy Again]: Add items to cart
- Pull to refresh: Update order statuses
```

## 8. Special Screens

### 8.1 Filter Bottom Sheet (Android) / Modal (iOS)
```
┌──────────────────────────────────┐
│  ━━━                             │ ← Drag handle (Android)
│  Filters                    [×] │
├──────────────────────────────────┤
│                                  │ ← Scrollable filter options
│  Price Range                 [▼]│ (Expandable section)
│  ┌────────────────────────────┐  │
│  │  $0  [━━●━━━━━━]  $500     │  │ (Range slider)
│  │                            │  │
│  │  Min: $50    Max: $200     │  │ (Current values)
│  └────────────────────────────┘  │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  Brand                       [▼]│
│  ┌────────────────────────────┐  │
│  │  ☑ Nike (124)              │  │ (Checkbox + count)
│  │  ☑ Adidas (87)             │  │
│  │  ☐ Puma (52)               │  │
│  │  ☐ Reebok (31)             │  │
│  │  [Show all brands...]      │  │
│  └────────────────────────────┘  │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  Size                        [▼]│
│  ┌────────────────────────────┐  │
│  │  [S] [M] [L] [XL] [XXL]   │  │ (Toggle chips)
│  └────────────────────────────┘  │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  Color                       [▼]│
│  ┌────────────────────────────┐  │
│  │  (●)(○)(●)(○)(○)(○)(○)   │  │ (Color swatches)
│  │  (○)(○)(○)(○)(○)(○)(○)   │  │ (Selected = checkmark)
│  └────────────────────────────┘  │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  Rating                      [▼]│
│  ┌────────────────────────────┐  │
│  │  ☐ ★★★★★ & up (45)         │  │
│  │  ☐ ★★★★☆ & up (132)        │  │
│  │  ☑ ★★★☆☆ & up (247)        │  │ (Selected)
│  └────────────────────────────┘  │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  Availability                [▼]│
│  ┌────────────────────────────┐  │
│  │  ☑ In Stock Only           │  │
│  │  ☐ Include Pre-orders      │  │
│  └────────────────────────────┘  │
│                                  │
├──────────────────────────────────┤
│  [Clear All]    [Apply (247)]   │ ← Footer buttons
└──────────────────────────────────┘

Height: 70-80% of screen
Behaviors:
- Swipe down (Android): Dismiss
- Tap outside: Dismiss
- Tap [×]: Dismiss without applying
- Tap [Apply]: Apply filters + dismiss
- Tap [Clear All]: Reset all filters
- Tap [▼]: Expand/collapse section
- Real-time count updates as filters change
```

### 8.2 Order Tracking Detail
```
┌──────────────────────────────────┐
│  [<] Order #123456          [⋯] │
├──────────────────────────────────┤
│                                  │
│  Expected Delivery               │ (Header)
│  Today by 8:00 PM                │ (Large, bold)
│                                  │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  Tracking Timeline               │ ← Visual timeline
│                                  │
│  ●━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│  ✓ Order Placed                  │ (Completed - green)
│  Nov 15, 2025 at 2:30 PM         │
│  Order confirmed                 │
│                                  │
│  ●━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│  ✓ Processing                    │
│  Nov 15, 2025 at 4:15 PM         │
│  Payment received                │
│  Items packed                    │
│                                  │
│  ●━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│  ✓ Shipped                       │
│  Nov 16, 2025 at 9:00 AM         │
│  Carrier: FedEx                  │
│  Tracking: 1234567890            │
│  [View on FedEx Site]            │
│                                  │
│  ●━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│  ◐ Out for Delivery             │ (Active - animated)
│  Nov 17, 2025 at 6:30 AM         │
│  Driver: Mike S.                 │
│  Vehicle: Van #42                │
│  [View on Map] 🗺️               │
│                                  │
│  ○ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─    │ (Pending - dashed)
│  ○ Delivered                     │
│  Expected: Today by 8:00 PM      │
│                                  │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │
│                                  │
│  Items in this Order (3)         │ (Collapsible)
│  ┌────────────────────────────┐  │
│  │ [Img] Product Name 1       │  │
│  │       Qty: 1    $99.99     │  │
│  ├────────────────────────────┤  │
│  │ [Img] Product Name 2       │  │
│  │       Qty: 2    $79.98     │  │
│  ├────────────────────────────┤  │
│  │ [Img] Product Name 3       │  │
│  │       Qty: 1    $149.99    │  │
│  └────────────────────────────┘  │
│                                  │
│  Shipping Address            [▼]│
│  ┌────────────────────────────┐  │
│  │ John Doe                   │  │
│  │ 123 Main St, Apt 4B        │  │
│  │ New York, NY 10001         │  │
│  └────────────────────────────┘  │
│                                  │
│  Order Summary               [▼]│
│  ┌────────────────────────────┐  │
│  │ Subtotal        $329.96    │  │
│  │ Shipping         $12.99    │  │
│  │ Tax              $27.44    │  │
│  │ Total           $370.39    │  │
│  └────────────────────────────┘  │
│                                  │
│  [Download Invoice]              │ (Secondary button)
│  [Contact Support]               │
│  [Cancel Order]                  │ (If still allowed)
│                                  │
└──────────────────────────────────┘

Interactive Elements:
- Tap [View on Map]: Full-screen map with live location
- Tap carrier tracking: Opens carrier website
- Tap items: Navigate to product
- Tap [Download Invoice]: PDF download
- Timeline auto-updates (push notifications)
```

## 9. Empty & Error States

### 9.1 Empty Cart
```
┌──────────────────────────────────┐
│  [<] Cart                        │
├──────────────────────────────────┤
│                                  │
│                                  │
│         [Empty Cart Icon]        │ (Large illustration)
│                                  │
│      Your cart is empty          │ (Headline-2)
│                                  │
│   Start adding items to your     │ (Body-1, grey)
│   cart to see them here          │
│                                  │
│                                  │
│  [Start Shopping]                │ (Primary button)
│                                  │
│                                  │
│  Recently Viewed                 │ (If available)
│  ┌────┐ ┌────┐ ┌────┐          │
│  │[Im]│ │[Im]│ │[Im]│          │
│  └────┘ └────┘ └────┘          │
│                                  │
├──────────────────────────────────┤
│[🏠] [🛍] [🔍] [🛒] [👤]         │ (Badge removed)
└──────────────────────────────────┘
```

### 9.2 Network Error
```
┌──────────────────────────────────┐
│  [Offline Banner]                │ ← Persistent banner
│  No internet connection          │
├──────────────────────────────────┤
│                                  │
│                                  │
│      [Error Illustration]        │ (Cloud with X)
│                                  │
│    Unable to Load Content        │ (Headline-2)
│                                  │
│  Please check your internet      │ (Body-1)
│  connection and try again        │
│                                  │
│                                  │
│  [Retry]                         │ (Primary button)
│                                  │
│                                  │
│  [Browse Offline]                │ (Shows cached content)
│                                  │
└──────────────────────────────────┘
```

### 9.3 No Search Results
```
┌──────────────────────────────────┐
│  [<] "wireless headphones"  [×] │
├──────────────────────────────────┤
│                                  │
│                                  │
│      [Search Icon with ?]        │
│                                  │
│   No results found for           │
│   "wireless headphones"          │
│                                  │
│   Try different keywords or      │
│   browse our categories          │
│                                  │
│  Suggestions:                    │
│  • Check spelling                │
│  • Try more general terms        │
│  • Browse categories below       │
│                                  │
│  Popular Searches:               │
│  • wireless earbuds              │
│  • bluetooth headphones          │
│  • noise cancelling              │
│                                  │
│  Shop by Category                │
│  ┌──────┐ ┌──────┐              │
│  │[Img] │ │[Img] │              │
│  │Audio │ │Elect.│              │
│  └──────┘ └──────┘              │
│                                  │
└──────────────────────────────────┘
```

## 10. Layout Measurements & Spacing

### 10.1 Standard Measurements
```yaml
Screen Margins: 16pt sides
Card Padding: 16pt
Card Border Radius: 8pt
Button Height: 48pt
Input Height: 56pt
Tab Bar Height: 49pt (iOS) / 56dp (Android)
Navigation Bar Height: 44pt (iOS) / 56dp (Android)
```

### 10.2 Touch Targets
```yaml
Minimum: 44x44pt (iOS) / 48x48dp (Android)
Button: 48pt height, full width or min 120pt
Icon Button: 44x44pt
Tab Bar Item: Full width of tab, 49pt height
Chip: 32pt height, variable width (min 60pt)
```

### 10.3 Typography Sizing
```yaml
Display: 57pt (special occasions)
Headline 1: 32pt (screen titles)
Headline 2: 24pt (section headers, product names)
Headline 3: 20pt (card titles)
Body 1: 17pt (iOS) / 16sp (Android) - primary text
Body 2: 15pt (iOS) / 14sp (Android) - secondary text
Caption: 12pt - labels, metadata
```

## Revision History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2025-11-17 | Initial comprehensive wireframes for all key screens |

---

**Related Documents:**
- UX/UI Requirements
- Component Library
- User Flows
- Interaction Patterns
