# Screen: Shopping Cart

## Screen Metadata

| Attribute | Value |
|-----------|-------|
| **Platform** | Web App (Responsive) |
| **Screen ID** | WEB-CART-001 |
| **Screen Name** | Shopping Cart |
| **Related Use Cases** | UC-005 (Manage Shopping Cart), UC-007 (Guest Checkout), UC-008 (Registered User Checkout), UC-010 (Apply Promo Code) |
| **Related Business Requirements** | BR-SC-001 to BR-SC-006, BR-PM-002, BR-PM-004, BR-PR-001 to BR-PR-006, BR-IT-001, BR-IT-002 |
| **User Types** | Guest, Registered Customer, B2B Customer |
| **Access Level** | Public (cart persists for guests via localStorage/cookies) |
| **Priority** | Critical - Key conversion checkpoint |

---

## 1. Screen Purpose

The Shopping Cart screen serves as the pre-checkout review and management interface where customers can:
- **Review all items** selected for purchase
- **Modify quantities** or remove items
- **Apply promotional codes** and view discounts
- **See price breakdown** (subtotal, shipping estimate, tax estimate, total)
- **Save items** for later purchase
- **View related products** for upselling
- **Proceed to checkout** with confidence

This screen is a critical conversion point where cart abandonment is high, so the design focuses on clarity, trust signals, and reducing friction.

---

## 2. User Stories

**As a guest user, I want to:**
- View all items I've added to my cart
- Update quantities or remove items easily
- See the total cost including estimates for shipping and tax
- Apply a promo code if I have one
- Proceed to checkout without creating an account
- Save my cart items even if I leave the site

**As a registered customer, I want to:**
- See my saved cart from my last session
- Move items to wishlist for later
- Apply my loyalty discounts automatically
- See estimated delivery dates
- Save items for later without removing them
- Proceed quickly with saved payment/shipping info

**As a B2B customer, I want to:**
- Add items in bulk quantities
- See contract pricing applied
- View NET payment terms availability
- Share my cart for approval
- See credit limit status
- Export cart for purchase order creation

---

## 3. Screen Layout Structure

### Desktop Layout (≥992px)

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER (Sticky)                                                 │
│ [Logo] Categories▼ Deals New  [Search...]  🛒(3) ♡ Login      │
├─────────────────────────────────────────────────────────────────┤
│ Home > Shopping Cart                                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Shopping Cart (3 items)                      [Continue Shop ←] │
│                                                                 │
├────────────────────────────────────┬────────────────────────────┤
│ CART ITEMS                         │ ORDER SUMMARY              │
│                                    │ ───────────────────────    │
│ ┌────────────────────────────────┐ │ Subtotal (3 items)        │
│ │[Image] Dell Gaming Laptop G15  │ │                  $329.97  │
│ │  100x  Brand: Dell              │ │                           │
│ │  100   Size: 15", RAM: 16GB     │ │ Shipping (Estimated)      │
│ │        Color: Space Gray        │ │                    $9.99  │
│ │                                 │ │                           │
│ │        In Stock ✓               │ │ Tax (Estimated)           │
│ │                                 │ │                   $27.20  │
│ │        [-] [2] [+]    $159.98  │ │                           │
│ │                                 │ │ Discount (SAVE20)    [×] │
│ │        ☐ Save for later    [×]│ │                  -$65.99  │
│ └────────────────────────────────┘ │ ───────────────────────    │
│ ────────────────────────────────── │ Total                     │
│ ┌────────────────────────────────┐ │                  $301.17  │
│ │[Image] Wireless Mouse MX Master│ │                           │
│ │  100x  Brand: Logitech          │ │ [Promo Code...]  [Apply] │
│ │  100   Color: Black             │ │                           │
│ │                                 │ │ ┌──────────────────────┐ │
│ │        In Stock ✓               │ │ │ Proceed to Checkout  │ │
│ │                                 │ │ └──────────────────────┘ │
│ │        [-] [1] [+]     $89.99  │ │                           │
│ │                                 │ │ 🔒 Secure Checkout        │
│ │        ☐ Save for later    [×]│ │ • 30-Day Easy Returns     │
│ └────────────────────────────────┘ │ • Free Shipping Over $50  │
│ ────────────────────────────────── │ • Price Match Guarantee   │
│ ┌────────────────────────────────┐ │                           │
│ │[Image] USB-C Hub 7-in-1        │ │ Need Help?                │
│ │  100x  Brand: Anker             │ │ • Contact Support         │
│ │  100                            │ │ • Chat with Us            │
│ │        In Stock ✓               │ │ • Call: 1-800-XXX-XXXX   │
│ │                                 │ │                           │
│ │        [-] [1] [+]     $80.00  │ └────────────────────────────┘
│ │                                 │
│ │        ☐ Save for later    [×]│
│ └────────────────────────────────┘
│                                    │
│ ────────────────────────────────── │
│ Saved for Later (2 items)          │
│ ┌────────────────────────────────┐ │
│ │[Small]  Product Name            │ │
│ │ Image   $49.99   [Add to Cart] │ │
│ └────────────────────────────────┘ │
│                                    │
│ You might also like...             │
│ ┌──────┐ ┌──────┐ ┌──────┐        │
│ │[IMG] │ │[IMG] │ │[IMG] │        │
│ │$29.99│ │$39.99│ │$19.99│        │
│ └──────┘ └──────┘ └──────┘        │
│                                    │
└────────────────────────────────────┴────────────────────────────┘
```

### Mobile Layout (<768px)

```
┌─────────────────────────┐
│ HEADER (Sticky)         │
│ ☰ [Logo]    🔍 🛒(3) ⋯ │
├─────────────────────────┤
│ ← Back  Shopping Cart   │
├─────────────────────────┤
│                         │
│ Cart (3 items)          │
│                         │
│ ┌─────────────────────┐ │
│ │ [Image]             │ │
│ │ Dell Gaming Laptop  │ │
│ │ Brand: Dell         │ │
│ │ Size: 15", 16GB RAM │ │
│ │ In Stock ✓          │ │
│ │                     │ │
│ │ [-] [2] [+]         │ │
│ │           $159.98   │ │
│ │                     │ │
│ │ Save for later  [×] │ │
│ └─────────────────────┘ │
│                         │
│ ┌─────────────────────┐ │
│ │ [Image]             │ │
│ │ Wireless Mouse MX   │ │
│ │ Brand: Logitech     │ │
│ │ Color: Black        │ │
│ │ In Stock ✓          │ │
│ │                     │ │
│ │ [-] [1] [+]         │ │
│ │            $89.99   │ │
│ │                     │ │
│ │ Save for later  [×] │ │
│ └─────────────────────┘ │
│                         │
│ [Promo Code] [Apply]    │
│                         │
│ ┌─────────────────────┐ │
│ │ Order Summary       │ │
│ │ Subtotal   $329.97  │ │
│ │ Shipping     $9.99  │ │
│ │ Tax         $27.20  │ │
│ │ Discount   -$65.99  │ │
│ │ ─────────────────── │ │
│ │ Total      $301.17  │ │
│ └─────────────────────┘ │
│                         │
│ ┌─────────────────────┐ │
│ │ Proceed to Checkout │ │
│ └─────────────────────┘ │
│ (Sticky at bottom)      │
│                         │
│ 🔒 Secure Checkout      │
│                         │
│ Saved for Later (2)     │
│ [Product cards...]      │
│                         │
│ You might also like     │
│ [Product cards...]      │
│                         │
└─────────────────────────┘
```

---

## 4. Components Hierarchy

### Page Header
1. **Breadcrumb** (Desktop only)
   - Home > Shopping Cart

2. **Page Title**
   - "Shopping Cart" + item count
   - "Continue Shopping" link (back arrow)

### Cart Items Section (Left Column - Desktop)
1. **Cart Item Card** (Repeated for each item)
   - **Product Image** (100x100px)
     - Clickable to product detail
     - Lazy loaded

   - **Product Information**
     - Product name (clickable link)
     - Brand name
     - Selected variant details (size, color, etc.)
     - SKU (optional, small text)

   - **Availability Status**
     - In Stock (green checkmark)
     - Low Stock (orange warning)
     - Out of Stock (red X)
     - Pre-order (blue info icon)

   - **Quantity Selector**
     - Minus button (decrement)
     - Quantity input field
     - Plus button (increment)
     - Max quantity: Stock available or cart limit

   - **Price Display**
     - Unit price (small, gray)
     - Line total (bold, large)
     - Original price (strikethrough if discounted)
     - Discount applied (green text)

   - **Item Actions**
     - "Save for later" checkbox/link
     - Remove button (X icon)
     - Move to wishlist (heart icon)

2. **Divider Line** (between items)

3. **Saved for Later Section** (Collapsible)
   - Title: "Saved for Later (2 items)"
   - Compact product cards
   - "Add to Cart" button per item
   - Remove button

4. **Recommendations Section**
   - Title: "You might also like..."
   - 3-4 related product cards (horizontal scroll on mobile)
   - Based on cart contents or purchase history

### Order Summary Section (Right Column - Desktop / Bottom - Mobile)
1. **Summary Box** (Sticky on desktop)
   - **Line Items**
     - Subtotal (item count in parentheses)
     - Shipping estimate (or "Calculated at checkout")
     - Tax estimate (or "Calculated at checkout")
     - Discount (if applied, with remove button)
     - Separator line
     - **Total** (large, bold font)

   - **Promo Code Section**
     - Input field: "Enter promo code"
     - Apply button
     - Applied codes shown as chips with remove button
     - Error message area (invalid code)

   - **Primary CTA**
     - "Proceed to Checkout" button (full width)
     - Large, prominent, primary color
     - Icon: Lock or arrow

   - **Trust Signals**
     - 🔒 Secure Checkout
     - 30-Day Easy Returns
     - Free Shipping Over $50
     - Price Match Guarantee

   - **Help Links**
     - Need Help?
     - Contact Support
     - Chat with Us
     - Phone number

---

## 5. Screen States

### 5.1 Default State (Items in Cart)
**Characteristics:**
- 1+ items visible in cart
- Order summary shows calculated totals
- All item actions enabled
- "Proceed to Checkout" button active

**Display:**
- Cart items in full detail
- Quantity selectors functional
- Prices update in real-time
- Recommendations visible

### 5.2 Empty Cart State
**Triggers:**
- No items in cart
- All items removed
- New user, never added items

**Display:**
```
┌──────────────────────────────┐
│     Your cart is empty       │
│                              │
│   [Empty Cart Icon]          │
│                              │
│   Looks like you haven't     │
│   added anything yet         │
│                              │
│   [Start Shopping]           │
│                              │
│   Recently Viewed:           │
│   [Product cards...]         │
│                              │
│   Popular Products:          │
│   [Product cards...]         │
└──────────────────────────────┘
```

**Content:**
- Large empty cart icon
- Friendly message
- "Start Shopping" CTA button
- Recently viewed products (if available)
- Popular/trending products

### 5.3 Guest User State
**Characteristics:**
- No account-specific features
- "Sign in for faster checkout" banner
- Basic cart functionality
- Checkout prompts for email/phone

**Additional Elements:**
- Banner: "Sign in to save your cart and checkout faster"
- Benefits list: Faster checkout, order tracking, exclusive deals
- Sign In / Create Account buttons

### 5.4 Registered User State
**Characteristics:**
- Welcome message: "Welcome back, John!"
- Saved addresses/payments mention
- Loyalty points display (if applicable)
- Personalized recommendations

**Additional Elements:**
- "You have 2 saved addresses and 1 saved payment method"
- Express checkout option (if eligible)
- Loyalty points: "Earn 150 points with this purchase"

### 5.5 B2B User State
**Characteristics:**
- Contract pricing displayed
- Bulk quantity options
- NET payment terms indicator
- Approval workflow (if required)

**Additional Elements:**
- "Your company pricing applied"
- "Submit for approval" button (if cart requires approval)
- Credit limit indicator: "Credit available: $10,000"
- Export cart option (CSV, PDF)

### 5.6 Loading State
**During Quantity Update:**
- Quantity selector disabled
- Spinner on item card
- Totals show "Updating..."

**During Promo Code Application:**
- Apply button shows spinner
- Disable promo code input
- Totals show "Calculating..."

**During Remove Item:**
- Item card fades out
- Smooth slide-up animation
- Totals recalculate

**Performance Target:**
- Update response: <300ms
- Animation duration: 200-300ms

### 5.7 Error States

**Item Out of Stock:**
```
┌─────────────────────────────┐
│ [Image] Product Name        │
│                             │
│ ⚠️ Out of Stock             │
│ This item is no longer     │
│ available                   │
│                             │
│ [Remove]  [Find Similar]   │
└─────────────────────────────┘
```

**Price Changed:**
```
┌─────────────────────────────┐
│ [Image] Product Name        │
│                             │
│ ℹ️ Price Updated            │
│ Was $99.99, now $109.99    │
│                             │
│ [OK]      [Remove]         │
└─────────────────────────────┘
```

**Invalid Promo Code:**
```
❌ Invalid promo code "SAVE30"
This code is expired or doesn't apply to your cart
```

**Network Error:**
```
❌ Unable to update cart
Please check your connection and try again
[Retry]
```

### 5.8 Success States

**Item Added to Cart:**
- Toast notification: "Item added to cart"
- Cart icon badge updates
- Option to "View Cart" or "Continue Shopping"

**Promo Code Applied:**
- Success message: "Promo code 'SAVE20' applied! You saved $65.99"
- Green checkmark icon
- Discount line appears in summary

**Quantity Updated:**
- Totals update smoothly
- Brief highlight animation on changed values

---

## 6. Interactive Elements

| Element | Interaction Type | Behavior | Feedback |
|---------|------------------|----------|----------|
| **Product Image** | Click | Navigate to product detail page | None (standard link) |
| **Product Name** | Click | Navigate to product detail page | Underline on hover |
| **Quantity Minus** | Click | Decrement quantity by 1 | Disable at min (1), totals update |
| **Quantity Input** | Type, Blur | Set exact quantity | Validate on blur, update totals |
| **Quantity Plus** | Click | Increment quantity by 1 | Disable at max (stock), totals update |
| **Save for Later** | Click/Check | Move item to "Saved" section | Item slides down to Saved section |
| **Remove Item** | Click | Remove item from cart | Item fades out, totals recalculate, undo option |
| **Move to Wishlist** | Click | Add to wishlist, remove from cart | Heart fills, item removed, toast notification |
| **Promo Code Input** | Type | Enter promo code | None until Apply clicked |
| **Apply Promo** | Click | Validate and apply promo code | Show spinner, success/error message |
| **Remove Promo** | Click (X) | Remove applied promo | Discount line removed, totals update |
| **Proceed to Checkout** | Click | Navigate to checkout page | Button shows loading, page transition |
| **Continue Shopping** | Click | Navigate back to previous page or homepage | None |
| **Saved Item Card** | N/A | Display saved item | Static display |
| **Add to Cart (Saved)** | Click | Move from Saved to Cart | Item moves up to cart section |
| **Sign In Link** | Click | Navigate to login page | None |
| **Recommendation Card** | Click | Navigate to product detail | Card lifts on hover |
| **Help Links** | Click | Open help modal or navigate | Underline on hover |

---

## 7. Data Requirements

### 7.1 Data to Fetch (API Calls)

**Get Cart Contents:**
```
GET /api/v1/cart
(For registered users: Pass auth token)
(For guests: Pass session ID or cart token)

Response:
{
  "cartId": "cart-abc123",
  "userId": "user-456" | null,
  "items": [
    {
      "id": "cart-item-001",
      "product": {
        "id": "prod-001",
        "name": "Dell Gaming Laptop G15",
        "slug": "dell-gaming-laptop-g15",
        "brand": "Dell",
        "images": [
          {"url": "https://cdn.example.com/products/dell-g15-thumb.webp", "alt": "Dell G15"}
        ]
      },
      "variant": {
        "id": "var-001",
        "attributes": [
          {"name": "Size", "value": "15\""},
          {"name": "RAM", "value": "16GB"},
          {"name": "Color", "value": "Space Gray"}
        ],
        "sku": "DELL-G15-15-16-SG"
      },
      "quantity": 2,
      "price": {
        "unit": 79.99,
        "unitOriginal": 99.99,
        "total": 159.98,
        "currency": "USD",
        "discount": 40.02
      },
      "availability": {
        "status": "in_stock",
        "quantity": 24
      },
      "addedAt": "2025-11-19T10:30:00Z"
    }
  ],
  "savedForLater": [
    {
      "id": "saved-item-001",
      "product": {...},
      "variant": {...},
      "savedAt": "2025-11-18T15:00:00Z"
    }
  ],
  "summary": {
    "itemCount": 3,
    "subtotal": 329.97,
    "shipping": 9.99,
    "shippingEstimated": true,
    "tax": 27.20,
    "taxEstimated": true,
    "discount": 65.99,
    "total": 301.17,
    "currency": "USD"
  },
  "promotions": [
    {
      "code": "SAVE20",
      "type": "percentage",
      "value": 20,
      "applied": 65.99,
      "description": "20% off your order"
    }
  ],
  "estimatedDelivery": "2025-11-25",
  "freeShippingThreshold": 50.00,
  "freeShippingProgress": 279.97
}
```

**Recommendations:**
```
GET /api/v1/recommendations/cart?cartId={cartId}

Response:
{
  "recommendations": [
    {
      "id": "prod-105",
      "name": "Laptop Bag",
      "price": 29.99,
      "image": "...",
      "reason": "Customers also bought"
    }
  ]
}
```

### 7.2 Data to Send (User Actions)

**Update Quantity:**
```
PUT /api/v1/cart/items/{itemId}
{
  "quantity": 3
}

Response:
{
  "item": {...},
  "summary": {...}
}
```

**Remove Item:**
```
DELETE /api/v1/cart/items/{itemId}

Response:
{
  "success": true,
  "summary": {...}
}
```

**Save for Later:**
```
POST /api/v1/cart/items/{itemId}/save-for-later

Response:
{
  "success": true,
  "item": {...}
}
```

**Move Saved Item to Cart:**
```
POST /api/v1/cart/items/{itemId}/move-to-cart

Response:
{
  "success": true,
  "item": {...},
  "summary": {...}
}
```

**Apply Promo Code:**
```
POST /api/v1/cart/promotions
{
  "code": "SAVE20"
}

Response:
{
  "success": true,
  "promotion": {
    "code": "SAVE20",
    "type": "percentage",
    "value": 20,
    "applied": 65.99,
    "description": "20% off your order"
  },
  "summary": {...}
}

Error Response (Invalid Code):
{
  "success": false,
  "error": "INVALID_CODE",
  "message": "This promo code is invalid or expired"
}
```

**Remove Promo Code:**
```
DELETE /api/v1/cart/promotions/{code}

Response:
{
  "success": true,
  "summary": {...}
}
```

### 7.3 Local Storage/State Management

**Cart State (Guest Users):**
```javascript
{
  "cartId": "guest-cart-xyz",
  "items": [...],
  "savedForLater": [...],
  "lastUpdated": "2025-11-19T12:00:00Z"
}
```

**Recently Viewed (for empty cart):**
```javascript
{
  "recentlyViewed": ["prod-001", "prod-012", "prod-045"]
}
```

**Session Data:**
- Auth token (if logged in)
- Cart session ID (for guests)

---

## 8. Navigation

### 8.1 Entry Points
- **Product Detail Page** → "Add to Cart" button
- **Product Listing** → "Add to Cart" button (quick add)
- **Header** → Cart icon click
- **Mini Cart Dropdown** → "View Cart" link
- **Toast Notification** → "View Cart" link (after add)
- **Direct URL** → `/cart` (bookmarked, shared)

### 8.2 Exit Points
- **Proceed to Checkout** → Checkout Page (UC-007, UC-008)
- **Continue Shopping** → Previous page or Homepage
- **Product Links** → Product Detail Page
- **Sign In** → Login Page
- **Empty Cart CTA** → Homepage or Category Page
- **Logo** → Homepage
- **Recommendations** → Product Detail Page

### 8.3 Navigation Patterns

**Primary Flow:**
```
Shopping Cart → Review Items → Apply Promo → Proceed to Checkout
```

**Alternative Flows:**
```
Shopping Cart → Continue Shopping → Add More Items → Return to Cart
Shopping Cart → Save Items → Close/Exit → Return Later
Shopping Cart → Sign In → Resume Cart (with saved data)
Shopping Cart → Remove All → Empty State → Browse Products
```

---

## 9. Responsive Behavior

### 9.1 Mobile (<768px)

**Layout Changes:**
- Single column layout
- Order summary moves to bottom (above CTA)
- Sticky "Proceed to Checkout" button at bottom
- Smaller product images (80x80px)
- Quantity selector: Inline buttons
- Simplified item details (fewer lines)
- Promo code: Full-width input + button

**Interaction Changes:**
- Touch-friendly tap targets (44x44px)
- Swipe to delete item (optional)
- Bottom sheet for quantity selector (optional)
- Inline quantity updates (no modal)

**Performance:**
- Lazy load images
- Infinite scroll for recommendations
- Defer non-critical elements

### 9.2 Tablet (768px - 991px)

**Layout Changes:**
- 2-column layout (cart items | summary)
- Summary sidebar (narrower, 300px)
- Medium product images (100x100px)
- Condensed item details

**Interaction:**
- Touch-optimized but supports mouse
- Hover states minimal
- Tap targets: 40x40px

### 9.3 Desktop (≥992px)

**Layout Changes:**
- 2-column layout (cart items 65% | summary 35%)
- Large product images (120x120px)
- Sticky summary sidebar (follows scroll)
- Full item details visible
- Inline editing (no modals)

**Interaction:**
- Rich hover effects
- Keyboard navigation
- Quick actions on hover
- Real-time updates

---

## 10. Platform-Specific Considerations

### 10.1 SEO Optimization

**Meta Tags:**
```html
<title>Shopping Cart | ShopApp</title>
<meta name="description" content="Review your cart and proceed to checkout">
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="https://example.com/cart">
```

**Note:** Cart page typically set to `noindex, nofollow` as it's a user-specific page with no SEO value.

### 10.2 PWA Features

**Offline Capability:**
- Cache cart page shell
- Show cached cart when offline
- Queue cart updates for sync when online
- Display "Offline" banner

**Background Sync:**
- Sync cart changes when connection restored
- Resolve conflicts (server state wins)

### 10.3 Performance Optimization

**Critical Path:**
1. HTML + Critical CSS
2. Header and navigation
3. Cart items (first 3)
4. Order summary
5. Remaining items (lazy load)
6. Recommendations (deferred)

**Image Optimization:**
- WebP with JPEG fallback
- Thumbnail size: 100x100px (desktop), 80x80px (mobile)
- Lazy load below-fold items

**API Optimization:**
- Debounce quantity updates (500ms)
- Optimistic UI updates
- Cache cart data (1 minute)

**Performance Targets:**
- Page load: <1.5s
- Quantity update: <300ms
- Add/remove item: <500ms

---

## 11. Accessibility Requirements (WCAG 2.1 AA)

### 11.1 Semantic HTML

```html
<main role="main" id="main-content">
  <h1>Shopping Cart</h1>
  <p>You have 3 items in your cart</p>

  <section aria-labelledby="cart-items-heading">
    <h2 id="cart-items-heading" class="sr-only">Cart Items</h2>
    <ul role="list">
      <li>
        <article aria-labelledby="item-1-name">
          <img src="..." alt="Dell Gaming Laptop G15">
          <h3 id="item-1-name">Dell Gaming Laptop G15</h3>
          <!-- Item details -->
        </article>
      </li>
    </ul>
  </section>

  <aside role="complementary" aria-labelledby="order-summary-heading">
    <h2 id="order-summary-heading">Order Summary</h2>
    <!-- Summary content -->
  </aside>
</main>
```

### 11.2 Keyboard Navigation

**Requirements:**
- Tab through all interactive elements
- Enter/Space: Activate buttons
- Arrow keys: Adjust quantity (in focused input)
- Delete key: Remove item (with confirmation)

**Focus Management:**
- Focus on quantity input after increment/decrement
- Return focus after item removal
- Focus on error message if present

### 11.3 Screen Reader Support

**ARIA Labels:**
```html
<button aria-label="Remove Dell Gaming Laptop G15 from cart">
  <svg aria-hidden="true"><!-- X icon --></svg>
</button>

<button aria-label="Increase quantity">+</button>
<input type="number" aria-label="Quantity" value="2" min="1" max="10">
<button aria-label="Decrease quantity">-</button>

<button aria-label="Apply promo code">Apply</button>
```

**Live Regions:**
```html
<div aria-live="polite" aria-atomic="true" role="status">
  Cart updated: 3 items, total $301.17
</div>

<div role="alert" aria-live="assertive">
  Promo code "SAVE20" applied. You saved $65.99
</div>
```

---

## 12. Performance Considerations

### 12.1 Cart Persistence

**Registered Users:**
- Cart stored in database
- Sync across devices
- Persist indefinitely (or 30-90 days)

**Guest Users:**
- Cart stored in localStorage
- Fallback to cookies (if localStorage unavailable)
- Expire after 30 days
- Prompt to save/sign in

### 12.2 Real-Time Updates

**Optimistic UI:**
- Update UI immediately
- Send API request in background
- Revert if API fails
- Show inline error message

**Debouncing:**
- Quantity changes: 500ms debounce
- Promo code typing: 300ms debounce

---

## 13. Related Screens

- ← Product Detail Page (continue shopping)
- ← Product Listing Page (continue shopping)
- → Checkout Page (proceed to checkout)
- → Login Page (sign in prompt)
- → Wishlist Page (move to wishlist)
- → Product Detail (product links, recommendations)

---

## 14. Design Notes

### 14.1 Trust Signals
- Security badges (SSL, secure payment)
- Return policy reminder
- Free shipping threshold progress
- Guarantees (price match, satisfaction)

### 14.2 Urgency/Scarcity
- Low stock warnings
- Deal expiration timers (for discounted items)
- Free shipping progress bar

### 14.3 Upselling
- Recommendations: "You might also like"
- Bundle offers: "Buy together and save"
- Free shipping threshold: "Add $X.XX to get free shipping"

---

## 15. Acceptance Criteria

**Functional:**
- ✓ Cart loads with all saved items
- ✓ Quantity updates work correctly
- ✓ Remove item functions (with undo option)
- ✓ Save for later moves items correctly
- ✓ Promo codes apply and validate
- ✓ Totals calculate correctly
- ✓ Proceed to checkout navigates correctly
- ✓ Cart persists across sessions (guests and registered)

**Performance:**
- ✓ Page load <1.5s
- ✓ Quantity update <300ms
- ✓ Real-time total calculations

**Accessibility:**
- ✓ WCAG 2.1 AA compliant
- ✓ Keyboard navigation functional
- ✓ Screen reader tested

**Business:**
- ✓ Abandoned cart tracking enabled
- ✓ Cart analytics captured

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial shopping cart specification |

---

**Document Status**: ✅ Complete and Ready for Implementation
