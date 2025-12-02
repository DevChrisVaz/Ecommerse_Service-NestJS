# Screen: Wishlist

## Screen Metadata

| Attribute | Value |
|-----------|-------|
| **Platform** | Web App (Responsive) |
| **Screen ID** | WEB-WISHLIST-001 |
| **Screen Name** | Wishlist / Saved Items |
| **Related Use Cases** | UC-003 (View Product Details), UC-004 (Add Items to Cart), UC-006 (Customer Login) |
| **Related Business Requirements** | BR-PC-001 to BR-PC-006, BR-CA-001 to BR-CA-006, BR-IT-001 |
| **User Types** | Registered Customer, B2B Customer |
| **Access Level** | Authenticated users only |
| **Priority** | Critical - Key feature for purchase intent tracking and conversion |

---

## 1. Screen Purpose

The Wishlist screen allows authenticated users to save products for future consideration, providing:
- **Saved products** management (view, remove, add to cart)
- **Price tracking** with notifications for price drops
- **Availability alerts** when out-of-stock items return
- **Sharing** wishlist with others (gift registry use case)
- **Organization** with lists and categories
- **Quick conversion** to cart for saved items
- **Analytics** on user preferences and purchase intent

---

## 2. User Stories

**As a registered customer, I want to:**
- Save products I'm interested in for later review
- Get notified when saved items go on sale
- See if saved items are back in stock
- Add multiple wishlist items to cart at once
- Share my wishlist for gift-giving occasions
- Organize my wishlist into categories
- Remove items I'm no longer interested in
- See price history for saved items

**As a B2B customer, I want to:**
- Save products for approval before purchasing
- Share wishlist with team members for review
- Create multiple wishlists for different projects
- Export wishlist to CSV for procurement
- Track contract pricing changes

---

## 3. Screen Layout Structure

### Desktop Layout (≥992px)

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER                                                          │
│ [Logo] Categories Deals  [Search]  🛒(3) ♡(12) John ▼         │
├─────────────────────────────────────────────────────────────────┤
│ Home > My Account > Wishlist                                    │
├──────────────┬──────────────────────────────────────────────────┤
│ SIDEBAR NAV  │ MY WISHLIST (12 items)                           │
│              │                                                  │
│ Overview     │ [All Items ▼] [Share Wishlist] [Add All to Cart]│
│ Orders       │                                                  │
│ Wishlist     │ Sort: [Recently Added ▼]  [Grid⊞] [List≡]       │
│ ────────     │─────────────────────────────────────────────────│
│ Addresses    │                                                  │
│ Payment      │ ┌───────────┬───────────┬───────────┬───────────┐│
│ Subscription │ │ [IMG]     │ [IMG]     │ [IMG]     │ [IMG]     ││
│              │ │ Dell XPS  │ iPhone 15 │ Sony      │ Samsung   ││
│ Profile      │ │ 13 Laptop │ Pro       │ Headphone │ 4K TV     ││
│ Settings     │ │           │           │           │           ││
│              │ │ $999.99   │ $1,199.00 │ $349.99   │ $799.99   ││
│ Logout       │ │ Was:      │ 🔴 Out    │ 🟢 In     │ 🟢 In     ││
│              │ │ $1,299.99 │ of Stock  │ Stock     │ Stock     ││
│              │ │ 📉 23% OFF│ [Notify]  │           │           ││
│              │ │           │           │           │           ││
│              │ │ Added:    │ Added:    │ Added:    │ Added:    ││
│              │ │ 2 days ago│ 1 week ago│ 3 days ago│ 5 days ago││
│              │ │           │           │           │           ││
│              │ │ [Add Cart]│ [Remove]  │ [Add Cart]│ [Add Cart]││
│              │ │ [Remove]  │           │ [Remove]  │ [Remove]  ││
│              │ └───────────┴───────────┴───────────┴───────────┘│
│              │ ┌───────────┬───────────┬───────────┬───────────┐│
│              │ │ [More products...]                            ││
│              │ └───────────┴───────────┴───────────┴───────────┘│
│              │                                                  │
│              │ ┌────────────────────────────────────────────┐   │
│              │ │ PRICE DROP ALERTS (3 items)                │   │
│              │ │ • Dell XPS 13 - Now $999.99 (was $1,299)   │   │
│              │ │ • Sony Headphones - Now $349 (was $399)    │   │
│              │ │ • Samsung 4K TV - Now $799 (was $899)      │   │
│              │ └────────────────────────────────────────────┘   │
│              │                                                  │
│              │ ┌────────────────────────────────────────────┐   │
│              │ │ RECOMMENDATIONS BASED ON YOUR WISHLIST     │   │
│              │ │ [Product cards - 4 items]                  │   │
│              │ └────────────────────────────────────────────┘   │
└──────────────┴──────────────────────────────────────────────────┘
```

### Mobile Layout (<768px)

```
┌─────────────────────────┐
│ HEADER                  │
│ ← Wishlist      🛒 ♡(12)│
├─────────────────────────┤
│ My Wishlist (12 items)  │
│ [All Items ▼]           │
│ [Share] [Add All]       │
├─────────────────────────┤
│ Sort: [Recent ▼]        │
├─────────────────────────┤
│ ┌─────────────────────┐ │
│ │ [Product Image]     │ │
│ │ Dell XPS 13 Laptop  │ │
│ │                     │ │
│ │ $999.99             │ │
│ │ Was: $1,299.99      │ │
│ │ 📉 23% OFF          │ │
│ │ 🟢 In Stock         │ │
│ │                     │ │
│ │ Added 2 days ago    │ │
│ │ [Add to Cart]       │ │
│ │ [✕ Remove]          │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ [Product Image]     │ │
│ │ iPhone 15 Pro       │ │
│ │                     │ │
│ │ $1,199.00           │ │
│ │ 🔴 Out of Stock     │ │
│ │ [Get Notified]      │ │
│ │                     │ │
│ │ Added 1 week ago    │ │
│ │ [✕ Remove]          │ │
│ └─────────────────────┘ │
│                         │
│ PRICE DROPS             │
│ • Dell XPS: Save $300   │
│ • Sony: Save $50        │
│ [View All]              │
│                         │
│ RECOMMENDATIONS         │
│ [Product cards scroll]  │
└─────────────────────────┘
```

---

## 4. Components Hierarchy

### Wishlist Header
1. **Title & Count**
   - "My Wishlist" heading
   - Item count: "(12 items)"
   - Empty state message if no items

2. **Toolbar**
   - List selector: "All Items" (if multiple lists)
   - Share button: Generate shareable link
   - Add All to Cart: Bulk action
   - Sort dropdown: Recently Added, Price (Low-High), Price (High-Low), Name (A-Z), Availability

3. **View Toggle**
   - Grid view (default)
   - List view (detailed)

### Wishlist Item Card (Grid View)
1. **Product Image**
   - 300x300px (desktop)
   - Click → Product Detail
   - Lazy loaded

2. **Product Information**
   - Product name (clickable)
   - Brand
   - Variant details (if applicable)
   - SKU (list view only)

3. **Pricing**
   - Current price (prominent)
   - Original price (if on sale, strikethrough)
   - Discount badge: "23% OFF"
   - Price drop indicator: 📉

4. **Availability Status**
   - 🟢 In Stock (green)
   - 🟡 Low Stock (yellow)
   - 🔴 Out of Stock (red)
   - Notify Me button (if out of stock)

5. **Metadata**
   - Date added: "Added 2 days ago"
   - Price change alert (if applicable)

6. **Actions**
   - Add to Cart button (primary)
   - Remove button (secondary/icon)
   - Move to List (if multiple lists)

### Price Drop Alerts Section
- Alert cards showing items with recent price reductions
- Savings amount highlighted
- Direct links to products

### Recommendations Section
- "Based on Your Wishlist" heading
- Product cards for related items
- Add to Wishlist/Cart actions

### Empty State
```
┌─────────────────────────────┐
│ Your wishlist is empty      │
│                             │
│ ♡                           │
│                             │
│ Save items you love to      │
│ easily find them later      │
│                             │
│ [Start Shopping]            │
└─────────────────────────────┘
```

---

## 5. Screen States

### 5.1 Default State (With Items)
- Products displayed in grid
- Price and availability visible
- Actions available
- Sort/filter functional

### 5.2 Empty State
- Empty state message
- Illustration/icon
- Call-to-action to browse
- Popular categories links

### 5.3 Loading State
- Skeleton product cards
- Header loaded immediately
- Progressive content loading

### 5.4 Item Added (Toast Notification)
```
✓ Added to Wishlist
  Dell XPS 13 Laptop
  [View Wishlist] [Dismiss]
```

### 5.5 Item Removed (Undo Available)
```
✓ Removed from Wishlist
  [Undo] [Dismiss]
```

### 5.6 Price Drop Alert
```
📉 Price Drop Alert!
   Dell XPS 13 is now $999.99
   Save $300 (23% off)
   [Add to Cart] [Dismiss]
```

### 5.7 Back in Stock Alert
```
✓ Good News!
  iPhone 15 Pro is back in stock
  [Add to Cart] [View Product]
```

---

## 6. Interactive Elements

| Element | Interaction | Behavior |
|---------|-------------|----------|
| **Product Image/Name** | Click | Navigate to Product Detail Page |
| **Add to Cart** | Click | Add item to cart, show toast, update cart count |
| **Remove** | Click | Remove from wishlist with undo option |
| **Share Wishlist** | Click | Open share modal with link/email/social options |
| **Add All to Cart** | Click | Add all in-stock items to cart, show summary |
| **Notify Me** | Click | Subscribe to back-in-stock alerts, show confirmation |
| **Sort Dropdown** | Change | Reorder products, update URL params |
| **View Toggle** | Click | Switch between grid/list view |
| **Move to List** | Click | Open list selector modal |
| **Price Alert** | Click | Navigate to product or add to cart |

---

## 7. Data Requirements

### 7.1 Data to Fetch

**Wishlist Items:**
```
GET /api/v1/wishlist

Response:
{
  "userId": "user-456",
  "items": [
    {
      "id": "wishlist-item-001",
      "productId": "prod-123",
      "product": {
        "id": "prod-123",
        "name": "Dell XPS 13 Laptop",
        "brand": "Dell",
        "slug": "dell-xps-13-laptop",
        "image": "https://cdn.example.com/products/dell-xps-13.jpg",
        "currentPrice": 999.99,
        "originalPrice": 1299.99,
        "discount": 23,
        "availability": "in_stock",
        "stock": 15,
        "sku": "DELL-XPS13-001"
      },
      "addedAt": "2025-11-17T10:00:00Z",
      "priceAtAdd": 1299.99,
      "priceDrop": true,
      "priceDropAmount": 300.00,
      "notifyOnPriceDrop": true,
      "notifyOnBackInStock": false
    }
  ],
  "totalItems": 12,
  "priceDropAlerts": [
    {
      "productId": "prod-123",
      "productName": "Dell XPS 13 Laptop",
      "oldPrice": 1299.99,
      "newPrice": 999.99,
      "savings": 300.00,
      "discountPercent": 23
    }
  ],
  "recommendations": [...]
}
```

### 7.2 Data to Send

**Add to Wishlist:**
```
POST /api/v1/wishlist/items
{
  "productId": "prod-123",
  "variantId": "var-456",
  "notifyOnPriceDrop": true,
  "notifyOnBackInStock": true
}
```

**Remove from Wishlist:**
```
DELETE /api/v1/wishlist/items/{itemId}
```

**Add All to Cart:**
```
POST /api/v1/wishlist/add-all-to-cart
{
  "wishlistItemIds": ["item-001", "item-002", "item-003"]
}
```

**Share Wishlist:**
```
POST /api/v1/wishlist/share
{
  "visibility": "public" | "private",
  "expiresAt": "2025-12-31"
}

Response:
{
  "shareLink": "https://example.com/wishlist/shared/abc123xyz",
  "expiresAt": "2025-12-31T23:59:59Z"
}
```

**Set Price Alert:**
```
POST /api/v1/wishlist/items/{itemId}/alerts
{
  "type": "price_drop" | "back_in_stock",
  "enabled": true,
  "targetPrice": 899.99
}
```

---

## 8. Navigation

**Entry Points:**
- Header → Wishlist icon (♡ with count badge)
- Product Detail → "Add to Wishlist" (toast with link)
- Account Dashboard → "Wishlist" sidebar
- Email → Price drop alert links
- Direct URL → `/account/wishlist`

**Exit Points:**
- Product Card → Product Detail Page
- Add to Cart → Shopping Cart
- Recommendations → Product Detail
- Start Shopping → Homepage/Categories
- Sidebar → Other account pages

---

## 9. Responsive Behavior

### Mobile (<768px)
- Single column card layout
- Simplified card design
- Sticky "Add All to Cart" button
- Bottom sheet for share options
- Horizontal scroll for recommendations

### Tablet (768px-991px)
- 2-column grid
- Compact card design
- Modal for share options

### Desktop (≥992px)
- 4-column grid
- Sidebar navigation
- Hover states on cards
- Inline share modal

### Large Desktop (≥1400px)
- 5-column grid
- More spacious layout
- Larger product images

---

## 10. Platform-Specific Considerations

### SEO Optimization
- Page title: "My Wishlist - [User Name] | ShopApp"
- Meta description: User's wishlist summary
- Canonical URL: `/account/wishlist`
- No-index for private wishlists
- Schema.org markup for shared wishlists

### PWA Features
- Offline access to cached wishlist
- Push notifications for price drops
- Background sync for wishlist updates
- Install prompt for wishlist access

### Performance Optimization
- Lazy load product images
- Virtual scrolling for large wishlists (100+ items)
- Debounced API calls for bulk actions
- Optimistic UI updates

### Browser Compatibility
- Works on all modern browsers (Chrome, Firefox, Safari, Edge)
- Graceful degradation for IE11
- Touch-friendly for mobile devices

---

## 11. Accessibility Requirements (WCAG 2.1 AA)

### Semantic HTML
- `<main>` for wishlist content
- `<article>` for each product card
- `<button>` for all interactive elements
- Proper heading hierarchy (h1, h2, h3)

### Keyboard Navigation
- Tab through all interactive elements
- Enter/Space to activate buttons
- Escape to close modals
- Arrow keys for grid navigation

### Screen Reader Support
- ARIA labels for icon-only buttons
- Live regions for dynamic updates
- Product count announcements
- Price change announcements

### Visual Accessibility
- Minimum contrast ratio 4.5:1
- Focus indicators on all interactive elements
- Text alternative for status icons
- Resizable text up to 200%

---

## 12. Performance Considerations

### Loading Strategy
- Initial load: First 20 items
- Infinite scroll: Load 20 more on scroll
- Prefetch product images on hover
- Cache wishlist data (5 min TTL)

### Caching Strategy
- Service worker cache product images
- LocalStorage for user preferences (grid/list view)
- API response cache with SWR
- Optimistic UI for instant feedback

### Performance Targets
- LCP: <2.0s
- FID: <100ms
- CLS: <0.1
- Time to Interactive: <3s

---

## 13. Related Screens

- ← Product Detail Page (add to wishlist)
- ← Account Dashboard
- → Shopping Cart (add to cart)
- → Product Detail (view product)
- ← Login (authentication required)

---

## 14. Design Notes

### Visual Hierarchy
- Product images: Most prominent
- Price and discount: Secondary focus
- Actions: Clear call-to-action
- Metadata: Subtle, informative

### Color Usage
- Price drop: Green with down arrow 📉
- Out of stock: Red badge
- Low stock: Yellow/orange badge
- In stock: Green badge
- Primary action: Brand color button

### Typography
- Product name: 16px, medium weight
- Price: 18px, bold
- Original price: 14px, strikethrough
- Metadata: 12px, muted color

### Spacing
- Card padding: 16px
- Grid gap: 20px (desktop), 12px (mobile)
- Section spacing: 32px

### Animations
- Card hover: Subtle scale (1.02) + shadow
- Remove: Fade out + slide
- Add to cart: Scale button + checkmark
- Price drop badge: Pulse animation
- Toast notifications: Slide in from top

---

## 15. Acceptance Criteria

**Functional:**
- ✓ Users can add/remove items to/from wishlist
- ✓ Price tracking works correctly
- ✓ Stock status updates in real-time
- ✓ Share functionality generates valid links
- ✓ Add all to cart works for in-stock items
- ✓ Price drop alerts sent via email/push
- ✓ Back-in-stock notifications work
- ✓ Sorting and filtering function correctly

**Performance:**
- ✓ Page load <2s
- ✓ Add/remove action <200ms
- ✓ Smooth scrolling with 60fps
- ✓ Images lazy loaded

**Accessibility:**
- ✓ WCAG 2.1 AA compliant
- ✓ Keyboard navigation fully functional
- ✓ Screen reader compatible
- ✓ All interactive elements have proper labels

**Security:**
- ✓ Wishlist access requires authentication
- ✓ Shared wishlists have unique tokens
- ✓ XSS protection on user-generated content

---

## 16. User Flows

### Flow 1: Add Product to Wishlist
```
Product Detail → Click "Add to Wishlist" → Toast Notification →
Wishlist Icon Updates (count +1) → [View Wishlist] → Wishlist Screen
```

### Flow 2: Price Drop Alert
```
Price Monitoring (Background) → Price Drops → Email/Push Notification →
User Clicks Link → Wishlist Screen (highlighted item) → Add to Cart
```

### Flow 3: Share Wishlist
```
Wishlist Screen → Click "Share" → Share Modal → Generate Link →
Copy/Email/Social → Recipient Clicks Link → Public Wishlist View
```

### Flow 4: Move to Cart
```
Wishlist Screen → Click "Add to Cart" (single item) → Toast Confirmation →
Cart Icon Updates → [Continue Shopping] or [View Cart]
```

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial wishlist specification |

---

**Document Status**: ✅ Complete and Ready for Implementation
