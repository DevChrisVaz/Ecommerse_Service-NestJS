# Screen: Deals Page

## Screen Metadata

| Attribute | Value |
|-----------|-------|
| **Platform** | Web App (Responsive) |
| **Screen ID** | WEB-DEALS-001 |
| **Screen Name** | Deals & Promotions Page |
| **Related Use Cases** | UC-001 (Browse Products), UC-004 (Add Items to Cart), UC-010 (Apply Discount Code) |
| **Related Business Requirements** | BR-PC-001 to BR-PC-006, BR-PR-001 to BR-PR-003, BR-PM-001 to BR-PM-006 |
| **User Types** | Guest, Registered Customer, B2B Customer |
| **Access Level** | Public |
| **Priority** | High - Conversion driver and customer acquisition |

---

## 1. Screen Purpose

The Deals Page showcases all active promotions, sales, and special offers:
- **Flash deals** with countdown timers
- **Daily/weekly deals** rotating offers
- **Clearance items** for inventory management
- **Category-specific sales** (e.g., Electronics Sale)
- **Percentage-off deals** (20% OFF, 50% OFF)
- **Bundle offers** (Buy 2 Get 1 Free)
- **Seasonal promotions** (Holiday Sales, Back to School)
- **Exclusive member deals** for registered users

---

## 2. User Stories

**As a bargain shopper, I want to:**
- See all current deals in one place
- Filter deals by category or discount amount
- Find limited-time flash deals
- Set alerts for specific product deals
- Sort by biggest savings
- See deal expiration times
- Add deal items to cart quickly
- Compare original vs sale prices

**As a registered customer, I want to:**
- Access exclusive member-only deals
- See personalized deals based on my interests
- Get early access to sales
- Stack coupons with deals (if allowed)

**As a B2B customer, I want to:**
- View bulk purchase discounts
- See contract pricing deals
- Access business-exclusive promotions

---

## 3. Screen Layout Structure

### Desktop Layout (≥992px)

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER                                                          │
│ [Logo] Categories Deals  [Search]  🛒(3) ♡(12) Account        │
├─────────────────────────────────────────────────────────────────┤
│ Home > Deals                                                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ DEALS HERO                                                  ││
│ │                                                             ││
│ │ 🔥 HOT DEALS - SAVE UP TO 70%                              ││
│ │                                                             ││
│ │ Limited time offers on thousands of products               ││
│ │ [Shop Now]                                                  ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ FLASH DEALS - Ends in 02:45:33                             ││
│ │                                                             ││
│ │ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐           ││
│ │ │ [IMG]   │ │ [IMG]   │ │ [IMG]   │ │ [IMG]   │           ││
│ │ │70% OFF  │ │60% OFF  │ │50% OFF  │ │40% OFF  │           ││
│ │ │         │ │         │ │         │ │         │           ││
│ │ │ $29.99  │ │ $39.99  │ │ $149.99 │ │ $179.99 │           ││
│ │ │Was $99  │ │Was $99  │ │Was $299 │ │Was $299 │           ││
│ │ │         │ │         │ │         │ │         │           ││
│ │ │[Add 🛒] │ │[Add 🛒] │ │[Add 🛒] │ │[Add 🛒] │           ││
│ │ └─────────┘ └─────────┘ └─────────┘ └─────────┘           ││
│ │ ← →  [See All Flash Deals]                                 ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│ ┌───────────┬─────────────────────────────────────────────────┐│
│ │ FILTERS   │ ALL DEALS (1,234 items)                         ││
│ │           │                              Sort: [Biggest ▼]  ││
│ │ Category  │─────────────────────────────────────────────────││
│ │ ☐ Electro │ ┌─────────┬─────────┬─────────┬─────────┐      ││
│ │ ☐ Fashion │ │ [IMG]   │ [IMG]   │ [IMG]   │ [IMG]   │      ││
│ │ ☐ Home    │ │ 65% OFF │ │55% OFF  │ │45% OFF  │ │35% OFF  │      ││
│ │           │ │ $34.99  │ │ $44.99  │ │ $99.99  │ │ $129.99 │      ││
│ │ Discount  │ │Was $99  │ │Was $99  │ │Was $179 │ │Was $199 │      ││
│ │ ☐ 50%+    │ │★★★★☆   │ │★★★★★  │ │★★★★☆  │ │★★★★★  │      ││
│ │ ☐ 30-50%  │ │[Add 🛒] │ │[Add 🛒] │ │[Add 🛒] │ │[Add 🛒] │      ││
│ │ ☐ 10-30%  │ └─────────┴─────────┴─────────┴─────────┘      ││
│ │           │ ┌─────────┬─────────┬─────────┬─────────┐      ││
│ │ Deal Type │ │ [More products...]                            ││
│ │ ☐ Flash   │ └─────────┴─────────┴─────────┴─────────┘      ││
│ │ ☐ Daily   │                                                 ││
│ │ ☐ Clear.  │ [1] 2 3 ... 31 ►                                ││
│ │           │                                                 ││
│ │ [Clear]   │                                                 ││
│ └───────────┴─────────────────────────────────────────────────┘│
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ DEAL CATEGORIES                                             ││
│ │                                                             ││
│ │ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐        ││
│ │ │ ELECTRONICS  │ │ FASHION      │ │ HOME & GARDEN│        ││
│ │ │ Up to 60% OFF│ │ Up to 50% OFF│ │ Up to 40% OFF│        ││
│ │ │ 234 deals    │ │ 189 deals    │ │ 156 deals    │        ││
│ │ │ [Shop Now]   │ │ [Shop Now]   │ │ [Shop Now]   │        ││
│ │ └──────────────┘ └──────────────┘ └──────────────┘        ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ SUBSCRIBE FOR DEAL ALERTS                                   ││
│ │                                                             ││
│ │ Get notified about new deals and exclusive offers          ││
│ │ [email@example.com] [Subscribe]                             ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

### Mobile Layout (<768px)

```
┌─────────────────────────┐
│ HEADER                  │
│ ← Deals        🔍 🛒    │
├─────────────────────────┤
│ 🔥 HOT DEALS            │
│ SAVE UP TO 70%          │
│ [Shop Now]              │
│                         │
│ FLASH DEALS ⏰          │
│ Ends in 02:45:33        │
│ ┌─────────────────────┐ │
│ │ [IMG] 70% OFF       │ │
│ │ $29.99 Was $99.99   │ │
│ │ [Add to Cart]       │ │
│ └─────────────────────┘ │
│ ← → [Scroll deals]      │
│                         │
│ ALL DEALS (1,234)       │
│ [Filters] Sort:[Best ▼]│
│                         │
│ ┌─────────────────────┐ │
│ │ [Product Image]     │ │
│ │ 65% OFF             │ │
│ │ $34.99              │ │
│ │ Was $99.99          │ │
│ │ ★★★★☆ (234)        │ │
│ │ [Add to Cart]       │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ [More products...]  │ │
│ └─────────────────────┘ │
│                         │
│ [Load More]             │
│                         │
│ DEAL CATEGORIES         │
│ ┌─────────────────────┐ │
│ │ ELECTRONICS         │ │
│ │ Up to 60% OFF       │ │
│ │ [Shop 234 deals]    │ │
│ └─────────────────────┘ │
│                         │
│ DEAL ALERTS             │
│ [your@email.com]        │
│ [Subscribe]             │
└─────────────────────────┘
```

---

## 4. Components Hierarchy

### Deals Hero Section
1. **Hero Banner**
   - Promotional message
   - Maximum savings callout
   - CTA button

### Flash Deals Section
1. **Section Header**
   - Title: "Flash Deals"
   - Countdown timer (hours:minutes:seconds)

2. **Product Carousel**
   - 4-8 products (horizontal scroll)
   - Large discount badges
   - Original/sale price
   - Quick add to cart
   - "See All" link

### Filters Sidebar
1. **Category Filter**
   - Checkboxes for categories
   - Product count per category

2. **Discount Range Filter**
   - 50%+ off
   - 30-50% off
   - 10-30% off
   - Under 10%

3. **Deal Type Filter**
   - Flash Deals
   - Daily Deals
   - Clearance
   - Bundles
   - Member Exclusive

4. **Price Range**
   - Min/max slider

5. **Clear Filters** button

### All Deals Grid
1. **Header**
   - Title with count
   - Sort dropdown: Biggest Savings, Price (Low-High), Newest, Ending Soon

2. **Product Grid** (4 columns desktop)
   - Deal products with:
     - Discount percentage badge
     - Original price (strikethrough)
     - Sale price (prominent)
     - Savings amount
     - Star rating
     - Add to cart button

3. **Pagination**

### Deal Categories Section
1. **Category Cards** (3 columns)
   - Category name
   - Maximum discount
   - Deal count
   - CTA button

### Deal Alerts Section
1. **Email Signup**
   - Description
   - Email input
   - Subscribe button

---

## 5. Screen States

### 5.1 Default State
- Flash deals rotating
- All deals grid populated
- Filters available
- Timer counting down

### 5.2 Loading State
- Skeleton product cards
- Skeleton filters

### 5.3 No Deals (Unlikely)
```
┌─────────────────────────────┐
│ No Active Deals             │
│                             │
│ Check back soon for amazing │
│ deals and promotions!       │
│                             │
│ [Subscribe for Alerts]      │
└─────────────────────────────┘
```

### 5.4 Deal Expired
```
⚠️ This deal has expired
   [View Current Deals]
```

### 5.5 Deal Added (Toast)
```
✓ Added to Cart
  Save $65 on Dell Laptop
  [View Cart] [Dismiss]
```

### 5.6 Subscribed (Toast)
```
✓ You're Subscribed!
  We'll notify you about new deals
```

---

## 6. Interactive Elements

| Element | Interaction | Behavior |
|---------|-------------|----------|
| **Flash Deal Product** | Click | Navigate to PDP |
| **Add to Cart** | Click | Add to cart, show savings toast |
| **Filter Checkbox** | Click | Filter deals, update count |
| **Sort Dropdown** | Change | Reorder products |
| **Deal Category Card** | Click | Navigate to filtered deals |
| **Subscribe** | Click | Submit email, show confirmation |
| **Countdown Timer** | Auto | Update every second, show expiration |
| **See All Flash Deals** | Click | Navigate to flash deals only |
| **Clear Filters** | Click | Reset all filters |

---

## 7. Data Requirements

### 7.1 Data to Fetch

**Deals Page Data:**
```
GET /api/v1/deals?page=1&limit=20&category=&discount=&dealType=

Response:
{
  "flashDeals": {
    "expiresAt": "2025-11-19T18:00:00Z",
    "timeRemaining": 9933,
    "products": [
      {
        "id": "prod-123",
        "name": "Dell XPS 13 Laptop",
        "image": "https://...",
        "originalPrice": 999.99,
        "salePrice": 29.99,
        "discount": 70,
        "savings": 70.00,
        "stock": 5,
        "dealType": "flash"
      }
    ]
  },
  "allDeals": [
    {
      "id": "prod-456",
      "name": "iPhone 15 Pro",
      "originalPrice": 1199.00,
      "salePrice": 1049.00,
      "discount": 13,
      "savings": 150.00,
      "rating": 4.8,
      "reviewCount": 1234,
      "dealType": "daily",
      "expiresAt": "2025-11-20T23:59:59Z"
    }
  ],
  "dealCategories": [
    {
      "name": "Electronics",
      "slug": "electronics",
      "maxDiscount": 60,
      "dealCount": 234
    }
  ],
  "filters": {
    "categories": [...],
    "discountRanges": [...],
    "dealTypes": [...]
  },
  "pagination": {
    "currentPage": 1,
    "totalPages": 31,
    "totalDeals": 1234
  }
}
```

### 7.2 Data to Send

**Subscribe to Deal Alerts:**
```
POST /api/v1/deals/subscribe
{
  "email": "user@example.com",
  "categories": ["electronics", "fashion"],
  "minDiscount": 30
}
```

---

## 8. Navigation

**Entry Points:**
- Header → "Deals" link
- Homepage → Deals banner/section
- Category Pages → "View Deals"
- Direct URL → `/deals`

**Exit Points:**
- Product Card → Product Detail
- Deal Category → Filtered deals
- Flash Deal → Product Detail

---

## 9. Responsive Behavior

### Mobile (<768px)
- Single column products
- Bottom sheet for filters
- Horizontal scroll flash deals
- Simplified countdown

### Desktop (≥992px)
- Sidebar filters
- 4-column grid
- Full flash deals carousel
- Inline countdown

---

## 10. Platform-Specific Considerations

### SEO Optimization
- **Title:** "Deals & Promotions - Save Up to 70% | ShopApp"
- **Meta Description:** "Shop hot deals..."
- **Canonical:** `/deals`
- **Schema.org:** Offer, AggregateOffer

### Real-Time Updates
- WebSocket for flash deal countdowns
- Auto-refresh when deals expire
- Push notifications for subscribed users

### Performance
- Lazy load products below fold
- Optimize countdown timer (RAF)
- Cache deal images

---

## 11. Accessibility Requirements (WCAG 2.1 AA)

### Semantic HTML
- Proper heading hierarchy
- `<time>` for countdowns
- Labels for filters

### Keyboard Navigation
- Tab through products
- Enter to activate
- Arrow keys for carousel

### Screen Reader Support
- Countdown announced
- Deal savings announced
- Filter state announced

---

## 12. Performance Considerations

### Loading Strategy
- Hero: Priority
- Flash deals: Immediate
- All deals: Lazy load
- Images: Progressive

### Caching Strategy
- Deals data: 1 min TTL (frequent updates)
- Images: CDN cache
- Filters: Session storage

### Performance Targets
- LCP: <2.5s
- Countdown: 60fps
- Filter: <200ms

---

## 13. Acceptance Criteria

**Functional:**
- ✓ Flash deals display with countdown
- ✓ All deals filterable
- ✓ Sorting works correctly
- ✓ Add to cart functional
- ✓ Email subscription works
- ✓ Expired deals removed/hidden
- ✓ Savings calculated correctly

**Performance:**
- ✓ Page load <2.5s
- ✓ Smooth countdown
- ✓ Quick filtering

**Conversion:**
- ✓ Clear savings messaging
- ✓ Prominent CTAs
- ✓ Urgency indicators (timer, limited stock)

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial deals page specification |

---

**Document Status**: ✅ Complete and Ready for Implementation
