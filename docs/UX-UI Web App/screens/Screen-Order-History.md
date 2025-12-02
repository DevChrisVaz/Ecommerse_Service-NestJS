# Screen: Order History

## Screen Metadata

| Attribute | Value |
|-----------|-------|
| **Platform** | Web App (Responsive) |
| **Screen ID** | WEB-ORDERS-001 |
| **Screen Name** | Order History / My Orders |
| **Related Use Cases** | UC-011 (Track Order), UC-015 (Request Return), UC-016 (Submit Product Review) |
| **Related Business Requirements** | BR-OL-001 to BR-OL-006, BR-PR-001 to BR-PR-003 |
| **User Types** | Registered Customer, B2B Customer |
| **Access Level** | Authenticated users only |
| **Priority** | Critical - Essential for order management and customer service |

---

## 1. Screen Purpose

The Order History screen provides users with comprehensive access to all past and current orders:
- **Complete order list** with search and filters
- **Order status** tracking at a glance
- **Quick actions** (track, reorder, review, return)
- **Detailed order information** on click
- **Date range filtering** and search
- **Download invoices** and receipts
- **Return/refund** management
- **B2B features** (PO numbers, bulk export)

---

## 2. User Stories

**As a registered customer, I want to:**
- View all my past and current orders
- Search for a specific order by number or product
- Filter orders by status, date range, or amount
- Track the delivery status of active orders
- Reorder products I've bought before
- Download invoices for my records
- Request returns for delivered items
- Review products I've purchased
- See order details without contacting support

**As a B2B customer, I want to:**
- View orders by purchase order number
- Filter by approval status
- Export order history to CSV/Excel
- See team member orders (if admin)
- Download batch invoices
- Track company spending
- Access contract pricing history

---

## 3. Screen Layout Structure

### Desktop Layout (≥992px)

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER                                                          │
│ [Logo] Categories Deals  [Search]  🛒(3) ♡(12) John ▼         │
├─────────────────────────────────────────────────────────────────┤
│ Home > My Account > Orders                                      │
├──────────────┬──────────────────────────────────────────────────┤
│ SIDEBAR NAV  │ ORDER HISTORY                                    │
│              │                                                  │
│ Overview     │ [Search orders...] [🔍]                          │
│ Orders       │                                                  │
│ ────────     │ Filters: [Last 6 months ▼] [All Status ▼]       │
│ Wishlist     │          [Export CSV] [Download All Invoices]   │
│ Addresses    │─────────────────────────────────────────────────│
│ Payment      │                                                  │
│ Subscription │ ┌───────────────────────────────────────────────┐│
│              │ │ Order #ORD-20251119-001    Nov 19, 2025      ││
│ Profile      │ │ 3 items · Total: $301.17                     ││
│ Settings     │ │                                              ││
│              │ │ [IMG] [IMG] [IMG] +0 more                    ││
│ Logout       │ │                                              ││
│              │ │ Status: In Transit  ●━━━●━━━○━━○             ││
│              │ │ Arriving: Nov 20-22, 2025                    ││
│              │ │                                              ││
│              │ │ [Track Order] [View Details] [Contact Support]││
│              │ └───────────────────────────────────────────────┘│
│              │                                                  │
│              │ ┌───────────────────────────────────────────────┐│
│              │ │ Order #ORD-20251115-002    Nov 15, 2025      ││
│              │ │ 2 items · Total: $189.99                     ││
│              │ │                                              ││
│              │ │ [IMG] [IMG]                                  ││
│              │ │                                              ││
│              │ │ Status: Delivered ✓                          ││
│              │ │ Delivered: Nov 17, 2025                      ││
│              │ │                                              ││
│              │ │ [Reorder] [Review Items] [Request Return]    ││
│              │ └───────────────────────────────────────────────┘│
│              │                                                  │
│              │ ┌───────────────────────────────────────────────┐│
│              │ │ Order #ORD-20251110-003    Nov 10, 2025      ││
│              │ │ 5 items · Total: $456.00                     ││
│              │ │                                              ││
│              │ │ [IMG] [IMG] [IMG] [IMG] [IMG]                ││
│              │ │                                              ││
│              │ │ Status: Delivered ✓                          ││
│              │ │ Delivered: Nov 12, 2025                      ││
│              │ │                                              ││
│              │ │ [Reorder] [Download Invoice] [View Details]  ││
│              │ └───────────────────────────────────────────────┘│
│              │                                                  │
│              │ [1] 2 3 4 5 ... 12 ►                            │
└──────────────┴──────────────────────────────────────────────────┘
```

### Mobile Layout (<768px)

```
┌─────────────────────────┐
│ HEADER                  │
│ ← Orders        🛒 ♡    │
├─────────────────────────┤
│ Order History           │
│ [Search orders...]      │
│                         │
│ [6 months ▼] [All ▼]   │
│ [Export] [Invoices]     │
├─────────────────────────┤
│ ┌─────────────────────┐ │
│ │ Order #ORD-001      │ │
│ │ Nov 19, 2025        │ │
│ │                     │ │
│ │ [🖼] [🖼] [🖼]      │ │
│ │ 3 items · $301.17   │ │
│ │                     │ │
│ │ In Transit ●━━●━○   │ │
│ │ Arrives: Nov 20-22  │ │
│ │                     │ │
│ │ [Track] [Details]   │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ Order #ORD-002      │ │
│ │ Nov 15, 2025        │ │
│ │                     │ │
│ │ [🖼] [🖼]           │ │
│ │ 2 items · $189.99   │ │
│ │                     │ │
│ │ Delivered ✓         │ │
│ │ Nov 17, 2025        │ │
│ │                     │ │
│ │ [Reorder] [Review]  │ │
│ │ [Return]            │ │
│ └─────────────────────┘ │
│                         │
│ [Load More Orders]      │
└─────────────────────────┘
```

---

## 4. Components Hierarchy

### Search & Filter Bar
1. **Search Input**
   - Placeholder: "Search by order #, product name..."
   - Debounced search (300ms)
   - Clear button (X)

2. **Date Range Filter**
   - Last 30 days
   - Last 6 months (default)
   - Last year
   - All time
   - Custom range (date picker)

3. **Status Filter**
   - All Status (default)
   - Processing
   - Shipped
   - In Transit
   - Delivered
   - Cancelled
   - Returned

4. **Actions**
   - Export CSV button
   - Download All Invoices (batch)
   - Advanced filters (price range, product type)

### Order Card (List Item)
1. **Order Header**
   - Order number: #ORD-20251119-001 (clickable)
   - Order date: Nov 19, 2025
   - Order total: $301.17
   - Item count: 3 items

2. **Product Thumbnails**
   - First 3-5 product images (60x60px)
   - "+X more" if more products
   - Hover shows product name

3. **Status Section**
   - Status badge: "In Transit", "Delivered", etc.
   - Progress indicator (visual timeline)
   - Estimated/actual delivery date
   - Tracking number (if shipped)

4. **Action Buttons**
   - **Active Orders:**
     - Track Order (primary)
     - View Details (secondary)
     - Cancel Order (if eligible)
     - Contact Support

   - **Delivered Orders:**
     - Reorder (primary)
     - Review Items (if not reviewed)
     - Request Return (if within window)
     - Download Invoice
     - View Details

   - **Cancelled/Returned:**
     - View Details
     - Reorder
     - Download Receipt

### Pagination
- Page numbers with ellipsis
- Previous/Next buttons
- Items per page selector (10, 20, 50)

### Empty State
```
┌─────────────────────────────┐
│ No Orders Yet               │
│                             │
│ 📦                          │
│                             │
│ You haven't placed any      │
│ orders yet. Start shopping  │
│ to see your orders here.    │
│                             │
│ [Start Shopping]            │
└─────────────────────────────┘
```

### No Results State (After Search/Filter)
```
┌─────────────────────────────┐
│ No orders found             │
│                             │
│ Try adjusting your filters  │
│ or search terms             │
│                             │
│ [Clear Filters]             │
└─────────────────────────────┘
```

---

## 5. Screen States

### 5.1 Default State (With Orders)
- Orders sorted by date (newest first)
- Last 6 months filter applied
- All statuses visible
- Pagination visible

### 5.2 Loading State
- Skeleton order cards
- Search/filter bar loaded
- Progressive content loading

### 5.3 Empty State (No Orders)
- Empty state message
- Illustration
- CTA to start shopping

### 5.4 Search Results
- Results count: "12 orders found"
- Highlight matching terms
- Clear search button

### 5.5 Filtered Results
- Active filter chips shown
- Results count updated
- Clear filters option

### 5.6 Error State
```
⚠️ Unable to Load Orders
   Please try again later or contact support.
   [Retry] [Contact Support]
```

---

## 6. Interactive Elements

| Element | Interaction | Behavior |
|---------|-------------|----------|
| **Search Input** | Type | Debounced search, update results |
| **Date Filter** | Select | Filter orders by date range |
| **Status Filter** | Select | Filter by order status |
| **Order Number** | Click | Navigate to order detail/tracking |
| **Product Thumbnail** | Hover | Show product name tooltip |
| **Product Thumbnail** | Click | Navigate to product detail |
| **Track Order** | Click | Navigate to order tracking |
| **View Details** | Click | Navigate to order detail |
| **Reorder** | Click | Add all items to cart |
| **Review Items** | Click | Navigate to review submission |
| **Request Return** | Click | Navigate to return request flow |
| **Download Invoice** | Click | Download PDF invoice |
| **Cancel Order** | Click | Show cancellation confirmation modal |
| **Export CSV** | Click | Download order history as CSV |
| **Download All Invoices** | Click | Batch download invoices as ZIP |
| **Pagination** | Click | Load selected page |

---

## 7. Data Requirements

### 7.1 Data to Fetch

**Order List:**
```
GET /api/v1/orders?page=1&limit=10&dateFrom=2025-05-01&dateTo=2025-11-19&status=all&search=

Response:
{
  "orders": [
    {
      "id": "order-001",
      "orderNumber": "ORD-20251119-001",
      "placedAt": "2025-11-19T10:30:00Z",
      "status": "in_transit",
      "statusLabel": "In Transit",
      "itemCount": 3,
      "total": 301.17,
      "currency": "USD",
      "items": [
        {
          "productId": "prod-123",
          "productName": "Dell Gaming Laptop",
          "image": "https://cdn.example.com/...",
          "quantity": 1,
          "price": 159.99
        }
      ],
      "shipping": {
        "estimatedDelivery": {
          "min": "2025-11-20",
          "max": "2025-11-22"
        },
        "trackingNumber": "1Z999AA10123456784",
        "carrier": "UPS"
      },
      "actions": {
        "canTrack": true,
        "canCancel": false,
        "canReturn": false,
        "canReview": false,
        "returnWindowDays": 30
      },
      "invoiceUrl": "/api/v1/orders/order-001/invoice"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 12,
    "totalOrders": 115,
    "perPage": 10
  }
}
```

### 7.2 Data to Send

**Search Orders:**
```
GET /api/v1/orders/search?q=laptop&page=1&limit=10
```

**Export to CSV:**
```
GET /api/v1/orders/export?format=csv&dateFrom=2025-01-01&dateTo=2025-11-19

Response: CSV file download
```

**Batch Download Invoices:**
```
POST /api/v1/orders/invoices/batch
{
  "orderIds": ["order-001", "order-002", "order-003"]
}

Response: ZIP file download
```

**Cancel Order:**
```
POST /api/v1/orders/{orderId}/cancel
{
  "reason": "Changed my mind",
  "comments": "No longer needed"
}
```

---

## 8. Navigation

**Entry Points:**
- Account Dashboard → "Orders" sidebar
- Header → "My Account" → "Orders"
- Order Confirmation → "View All Orders"
- Email Links → Order history
- Direct URL → `/account/orders`

**Exit Points:**
- Order Card → Order Tracking/Detail
- Product Thumbnail → Product Detail
- Reorder → Shopping Cart
- Review → Review Submission
- Return → Return Request
- Sidebar → Other account pages

---

## 9. Responsive Behavior

### Mobile (<768px)
- Single column layout
- Stacked filters (accordion/modal)
- Simplified order cards
- Show fewer product thumbnails (3 max)
- Bottom sheet for actions
- Infinite scroll instead of pagination

### Tablet (768px-991px)
- Single column layout
- More compact cards
- Modal for filters
- Standard pagination

### Desktop (≥992px)
- Sidebar navigation
- Multi-column filters
- Full order cards
- Hover states
- Inline modals

### Large Desktop (≥1400px)
- More spacious layout
- Larger product thumbnails
- More visible information

---

## 10. Platform-Specific Considerations

### SEO Optimization
- Page title: "Order History - My Account | ShopApp"
- Meta description: Order history summary
- Canonical URL: `/account/orders`
- No-index (private account page)

### PWA Features
- Offline access to cached orders
- Push notifications for order updates
- Background sync for status updates

### Performance Optimization
- Virtual scrolling for large order lists
- Lazy load product thumbnails
- Paginated API calls
- Cache order data (1 min TTL)

### Browser Compatibility
- Works on all modern browsers
- PDF download compatibility
- CSV export support

---

## 11. Accessibility Requirements (WCAG 2.1 AA)

### Semantic HTML
- `<main>` for order history content
- `<article>` for each order card
- `<nav>` for pagination
- Proper heading hierarchy

### Keyboard Navigation
- Tab through all interactive elements
- Enter/Space to activate buttons
- Arrow keys for pagination
- Escape to close modals

### Screen Reader Support
- Order count announcements
- Status badge labels
- Filter state announcements
- Action button labels

### Visual Accessibility
- Status badges with sufficient contrast
- Focus indicators
- Text alternatives for icons
- Resizable text

---

## 12. Performance Considerations

### Loading Strategy
- Initial load: First 10 orders
- Pagination: Load 10 more per page
- Prefetch next page on hover
- Cache results (1 min)

### Caching Strategy
- Cache order list response
- Cache product thumbnails
- LocalStorage for filter preferences
- Service worker for offline access

### Performance Targets
- LCP: <2.0s
- FID: <100ms
- CLS: <0.1
- CSV export: <3s for 1000 orders

---

## 13. Related Screens

- ← Account Dashboard
- → Order Tracking/Detail
- → Product Detail
- → Shopping Cart (reorder)
- → Return Request
- → Review Submission

---

## 14. Design Notes

### Visual Hierarchy
- Order number and date: Most prominent
- Status: Secondary focus
- Actions: Clear CTAs
- Product thumbnails: Visual reference

### Color Usage
- Status badges:
  - Processing: Blue
  - Shipped: Purple
  - In Transit: Yellow/Orange
  - Delivered: Green
  - Cancelled: Red
  - Returned: Gray
- Primary action: Brand color
- Secondary actions: Neutral

### Typography
- Order number: 16px, bold
- Date: 14px, regular
- Total: 16px, medium
- Status: 14px, medium

### Spacing
- Card padding: 20px (desktop), 16px (mobile)
- Card margin: 16px between cards
- Section spacing: 24px

### Animations
- Card hover: Subtle shadow increase
- Status change: Fade transition
- Filter application: Smooth reload
- Export: Loading spinner

---

## 15. Acceptance Criteria

**Functional:**
- ✓ Users can view all past orders
- ✓ Search returns accurate results
- ✓ Filters work correctly (date, status)
- ✓ Pagination functions properly
- ✓ All actions available based on order status
- ✓ CSV export includes all filtered orders
- ✓ Invoice downloads work
- ✓ Reorder adds all items to cart
- ✓ Return requests navigate correctly

**Performance:**
- ✓ Page load <2s
- ✓ Search results <500ms
- ✓ Filter application <300ms
- ✓ CSV export <3s (for 1000 orders)

**Accessibility:**
- ✓ WCAG 2.1 AA compliant
- ✓ Keyboard navigation functional
- ✓ Screen reader compatible

**Security:**
- ✓ Only show user's own orders
- ✓ Secure invoice downloads
- ✓ Protected API endpoints

---

## 16. B2B Enhancements

### Additional Filters
- Purchase Order Number
- Department/Cost Center
- Approval Status
- Requester Name

### Additional Actions
- Export with PO numbers
- Batch invoice download by PO
- Team order visibility (admins)
- Spending analytics

### Additional Display
- PO number in order card
- Approver information
- Contract pricing indicators
- Budget tracking

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial order history specification |

---

**Document Status**: ✅ Complete and Ready for Implementation
