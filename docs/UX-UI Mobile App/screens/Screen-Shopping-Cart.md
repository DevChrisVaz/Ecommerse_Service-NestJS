# Shopping Cart Screen

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-CART-001
- **Primary Use Case(s)**: UC-005 (Manage Shopping Cart), UC-010 (Apply Promo Code)
- **Business Requirements**: BR-SC-001 to BR-SC-006, BR-PM-002, BR-PM-004, BR-PR-001 to BR-PR-006
- **User Types**: Guest, Customer, B2B User
- **Access Level**: Public (enhanced features for authenticated users)

## Screen Purpose
Display and manage items added to the shopping cart. Allow users to update quantities, remove items, apply promo codes, view pricing breakdowns, and proceed to checkout. Support cart persistence, save for later functionality, and promotional pricing display.

## User Stories
- As a shopper, I want to see all items in my cart so that I can review before purchasing
- As a user, I want to update item quantities so that I can buy the right amount
- As a shopper, I want to apply promo codes so that I can get discounts on my order
- As a customer, I want to save items for later so that I can purchase them another time
- As a user, I want to see the total price breakdown so that I understand what I'm paying
- As a shopper, I want to remove unwanted items so that I only buy what I need
- As a B2B buyer, I want to see volume discounts so that I can understand my bulk savings

## Screen Layout Structure

### Header
- **Title**: "Shopping Cart" or "Cart (X items)"
- **Back Button**: Return to previous screen
- **Clear Cart Icon**: Option to empty entire cart (with confirmation)
- **Edit Mode Toggle**: Switch to multi-select for bulk actions

### Main Content Area
**Cart Empty State** (if no items):
- Empty cart illustration
- "Your cart is empty" message
- "Start Shopping" CTA button
- Recommended products section

**Cart Items List** (if items present):
- Scrollable vertical list
- Individual cart item cards

**Cart Item Card** (per item):
- Product thumbnail image (left)
- Product details (right):
  - Product name (tappable to product detail)
  - Variant info (Color, Size, etc.)
  - SKU or item number
  - Price per unit
  - Stock status if low
- Quantity selector:
  - Minus button
  - Quantity display
  - Plus button
- Line total price (quantity × unit price)
- Remove button (trash icon or swipe action)
- Save for Later button

**Saved for Later Section** (collapsible):
- Separator: "Saved for Later (X items)"
- Saved item cards (simplified)
- "Move to Cart" button per item
- Remove button per item

**Promotional Section**:
- Promo code input field
- "Apply" button
- Applied promo codes display (with remove option)
- Suggested promotions: "You may qualify for free shipping"

**Price Summary Card** (sticky or bottom):
- Subtotal (sum of all items)
- Discount (if promo applied)
- Estimated Shipping
- Estimated Tax
- **Total** (large, bold)
- Savings badge (if discounts applied)

**Recommendations** (optional):
- "Frequently Bought Together" section
- "You May Also Like" horizontal carousel
- Quick add buttons for suggestions

### Footer/Bottom Bar
- **Continue Shopping** button (secondary)
- **Proceed to Checkout** button (primary, full width or prominent)
- Secure checkout badge/icon

## Components Hierarchy
```
ShoppingCartScreen
├── Header Component
│   ├── Back Button
│   ├── Title (Cart Count)
│   ├── Clear Cart Icon
│   └── Edit Mode Toggle
├── Scrollable Content
│   ├── Empty State Component (conditional)
│   │   ├── Empty Illustration
│   │   ├── Empty Message
│   │   ├── Start Shopping Button
│   │   └── Recommended Products Carousel
│   ├── Cart Items List (conditional)
│   │   └── Cart Item Card (repeated)
│   │       ├── Product Image
│   │       ├── Product Info Section
│   │       │   ├── Product Name (link)
│   │       │   ├── Variant Details
│   │       │   ├── SKU Display
│   │       │   └── Unit Price
│   │       ├── Stock Status (conditional)
│   │       ├── Quantity Selector Component
│   │       │   ├── Minus Button
│   │       │   ├── Quantity Display
│   │       │   └── Plus Button
│   │       ├── Line Total Price
│   │       ├── Remove Button
│   │       └── Save for Later Button
│   ├── Saved for Later Section (collapsible)
│   │   ├── Section Header
│   │   └── Saved Item Card (repeated)
│   │       ├── Product Image
│   │       ├── Product Info
│   │       ├── Move to Cart Button
│   │       └── Remove Button
│   ├── Promo Code Section
│   │   ├── Promo Input Field
│   │   ├── Apply Button
│   │   ├── Applied Codes Display
│   │   └── Suggested Promotions
│   ├── Price Summary Card
│   │   ├── Subtotal Row
│   │   ├── Discount Row (conditional)
│   │   ├── Shipping Row
│   │   ├── Tax Row
│   │   ├── Divider
│   │   ├── Total Row (prominent)
│   │   └── Savings Badge (conditional)
│   └── Recommendations Section (optional)
│       ├── Section Title
│       └── Product Carousel
│           └── Product Card (repeated)
└── Footer/Sticky Bottom Bar
    ├── Continue Shopping Button
    ├── Proceed to Checkout Button
    └── Secure Checkout Icon
```

## Screen States

### Default State
- Cart items displayed with current quantities
- Price summary calculated and shown
- Promo code input ready
- Checkout button enabled (if cart not empty)
- All interactive elements functional

### Loading State
- Skeleton cards for cart items
- Loading indicator while fetching cart data
- Disabled checkout button during load
- Price summary shows loading placeholders

### Empty State
- Empty cart illustration displayed
- "Your cart is empty" message
- "Start Shopping" CTA button
- Recommended products section shown
- No price summary displayed

### Error State
- Network error: "Unable to load cart" banner with retry
- Price update failed: Show last known price with warning
- Promo code error: Inline error message below input
- Quantity update failed: Revert to previous quantity, show toast
- Remove item failed: Item remains, show error toast

### Success State (After Action)
- Item removed: Toast "Removed from cart" with undo option
- Item moved to saved: Toast "Saved for later"
- Promo applied: Success message, updated totals, confetti animation
- Quantity updated: Smooth number transition, updated line total
- Item restored (undo): Slide-in animation, toast "Item restored"

## Interactive Elements

| Element | Type | Action | Destination/Result |
|---------|------|--------|-------------------|
| Back Button | Button | Tap | Navigate to previous screen |
| Clear Cart Icon | Icon Button | Tap | Show confirmation modal, clear all items |
| Edit Mode Toggle | Toggle Button | Tap | Enable multi-select mode for bulk actions |
| Product Image | Image | Tap | Navigate to Product Detail Screen |
| Product Name | Link | Tap | Navigate to Product Detail Screen |
| Minus Button | Button | Tap | Decrease quantity (min 1), update total |
| Plus Button | Button | Tap | Increase quantity (validate stock), update |
| Quantity Input | Input Field | Tap/Edit | Manual quantity entry, validate |
| Remove Button | Button | Tap | Remove item from cart, show undo toast |
| Cart Item Card | Card | Swipe Left (iOS/Android) | Reveal delete/save actions |
| Save for Later | Button | Tap | Move item to saved section |
| Saved Item Card | Card | Tap | View product details |
| Move to Cart | Button | Tap | Move saved item back to active cart |
| Promo Code Input | Input Field | Type | Enter promo code |
| Apply Button | Button | Tap | Validate and apply promo code |
| Remove Promo (X) | Icon Button | Tap | Remove applied promo, recalculate |
| Suggested Promo | Card/Link | Tap | Auto-apply suggested promotion |
| Recommended Product | Card | Tap | Navigate to Product Detail Screen |
| Quick Add (Recommendation) | Button | Tap | Add product to cart from recommendation |
| Continue Shopping | Button | Tap | Navigate to Home or previous category |
| Proceed to Checkout | Button (Primary) | Tap | Navigate to Checkout Screen (or Login) |
| Pull Down | Gesture | Pull-to-refresh | Reload cart data, validate items |

## Data Requirements

### Data to Display
- Cart ID (session or user cart)
- List of cart items:
  - Product ID, SKU, name, brand
  - Variant selection (color, size, etc.)
  - Product image URL
  - Unit price (current)
  - Quantity
  - Availability status
  - Line total (unit price × quantity)
- Saved for later items (if any)
- Applied promo codes (code, discount amount, description)
- Pricing breakdown:
  - Subtotal
  - Discounts
  - Estimated shipping (or "Calculated at checkout")
  - Estimated tax (or "Calculated at checkout")
  - Grand total
- Cart age (for guest carts expiring soon)
- Volume discount information (B2B)
- Minimum order value warnings

### Data to Collect (if input screen)
- Promo code entered by user
- Quantity changes
- Items removed
- Items saved for later
- Items moved from saved to cart
- Checkout initiation (analytics)
- Recommendations viewed/added

### Data Validation Rules
- Quantity must be positive integer
- Quantity must not exceed available stock
- Promo codes validated against:
  - Existence and active status
  - Usage limits
  - Expiration dates
  - Minimum purchase requirements
  - Customer eligibility
  - Cart contents eligibility
- Cart total must meet minimum order value (if applicable)
- B2B: Validate against credit limits

## Navigation

### Entry Points
- Bottom navigation Cart tab from any screen
- "Add to Cart" success toast "View Cart" action
- "Go to Cart" from product detail
- Mini cart overlay/drawer "View Cart" link
- Deep link from abandoned cart email
- Push notification for cart reminder

### Exit Points
- Back button → Previous screen (maintains navigation stack)
- Product image/name tap → Product Detail Screen
- Continue Shopping → Home Screen or last browsing location
- Proceed to Checkout → Checkout Screen (or Login if guest)
- Recommended product tap → Product Detail Screen
- Clear cart confirmation → Stays on cart (now empty)

### Navigation Patterns
- **Back Navigation**: Returns to shopping context (product, category, etc.)
- **Bottom Tab**: Cart tab always accessible, shows badge count
- **Checkout Flow**: If logged in → Checkout, if guest → Login or Guest Checkout option
- **Deep Linking**: Supports cart URL (but requires authentication)

## Responsive Behavior (for Mobile App)

### Mobile (<576px - Small Phones)
- Single column cart items
- Product image: 80x80px
- Quantity selector inline with product info
- Price summary sticky at bottom
- Checkout button full width
- Swipe actions for remove/save

### Tablet (576px-992px)
- Product image: 120x120px
- Price summary in sidebar (portrait) or right column (landscape)
- Two-column layout for saved items
- More visible recommendations (2-3 per row)

### Desktop (992px+ - Web Version)
- Refer to Web App Shopping Cart Page

## Platform-Specific Considerations

### Mobile App Specific
- **Pull-to-refresh**: Reload cart data, re-validate items
- **Swipe actions**: Swipe left to reveal Remove/Save for Later
- **Haptic feedback**: On quantity change, item removal
- **Offline mode**: Show cached cart, disable checkout until online
- **Cart badge**: Bottom nav tab shows item count
- **Push notifications**: Cart abandonment reminder
- **Quick actions**: 3D Touch on cart tab to "View Cart" or "Checkout"
- **Widgets**: Cart summary widget for home screen
- **Dark mode**: Full support for all elements

### Accessibility Requirements
- **Screen reader announcements**:
  - "Shopping cart. X items"
  - "Product name, variant info, quantity X, price $XX, total $XX"
  - "Quantity decreased to X", "Quantity increased to X"
  - "Item removed from cart. Undo available"
  - "Promo code applied. You saved $XX"
  - "Proceed to checkout button"
- **Keyboard navigation**: Full keyboard support on tablets
- **Focus management**: After item removal, focus moves to next item or checkout button
- **Color contrast**: All text minimum 4.5:1, interactive elements 3:1
- **Touch targets**: All buttons minimum 44x44pt
- **Dynamic Type**: Text scales with system font size

## Performance Considerations
- **Load time targets**: Cart data <1 second
- **Animation performance**: 60fps for quantity updates, item removal
- **Real-time updates**: Debounce quantity input (500ms) before API call
- **Optimistic UI**: Update UI immediately, sync with server in background
- **Image optimization**: Cart item images max 200px, WebP format
- **Cache strategy**: Cart data cached for 5 minutes, invalidate on changes
- **API efficiency**: Batch updates when multiple items changed
- **Memory**: Release images of removed items immediately

## Related Screens
- [Product Detail Screen](Screen-Product-Detail.md) - Tap product to view details
- [Checkout Screen](Screen-Checkout.md) - Proceed to checkout
- [Login Screen](Screen-Login.md) - If guest proceeding to checkout
- [Home Screen](Screen-Home-LoggedIn.md) - Continue shopping destination
- [Order Confirmation Screen](Screen-Order-Confirmation.md) - After successful checkout
- [Saved for Later Screen](Screen-Saved-For-Later.md) - View all saved items (optional separate screen)

## Design Notes
- **Cart Persistence**:
  - Guest carts: 7 days persistence with device storage
  - Logged-in users: 30 days persistence server-side
  - Cart merge on login: Combine guest + user carts
- **Promo Code Behavior**:
  - Auto-apply best promotion if multiple qualify
  - Stacking rules (BR-PR-002): Display which promos stack
  - Show potential savings: "Add $X more for free shipping"
- **Out of Stock Handling**:
  - Flag items no longer available
  - Suggest alternatives in-place
  - Prevent checkout if cart has unavailable items
- **Price Updates**:
  - Highlight price increases (yellow/orange)
  - Celebrate price decreases (green)
  - Show "Price changed" badge
- **Volume Discounts (B2B)**:
  - Show tiered pricing: "Buy 10+ and save 15%"
  - Encourage quantity increase to next tier
- **Undo Functionality**:
  - 10-second window to undo item removal
  - Toast notification with "Undo" action
- **Cart Limits**:
  - Maximum 100 unique items (configurable)
  - Maximum 999 quantity per item
- **Abandoned Cart Recovery**:
  - Push notification after 2 hours
  - Email reminder after 24 hours
- **Security**:
  - Cart data encrypted in storage
  - Server-side price validation
  - Promo code abuse prevention

## Wireframe Reference
- Mobile App Wireframes, Section 4.1: Shopping Cart Screen
- Component Library: Cart Item Card, Quantity Stepper, Promo Code Input, Price Summary Card
- Interaction Patterns: Swipe to Delete, Quantity Update, Promo Application, Undo Action
- User Flows: Cart to Checkout Flow, Promo Code Application Flow
