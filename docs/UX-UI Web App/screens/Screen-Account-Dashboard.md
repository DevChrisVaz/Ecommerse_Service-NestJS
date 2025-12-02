# Screen: Account Dashboard

## Screen Metadata

| Attribute | Value |
|-----------|-------|
| **Platform** | Web App (Responsive) |
| **Screen ID** | WEB-ACCOUNT-001 |
| **Screen Name** | Account Dashboard / My Account |
| **Related Use Cases** | UC-006 (Customer Login), UC-011 (Track Order), UC-017 (Manage Subscription) |
| **Related Business Requirements** | BR-CA-006, BR-OL-001, BR-OL-006, BR-SM-001 to BR-SM-005 |
| **User Types** | Registered Customer, B2B Customer |
| **Access Level** | Authenticated users only |
| **Priority** | Critical - Central hub for account management |

---

## 1. Screen Purpose

The Account Dashboard serves as the central hub for authenticated users, providing:
- **Quick overview** of account status and recent activity
- **Recent orders** with tracking links
- **Quick actions** (reorder, track, review)
- **Account metrics** (loyalty points, savings, membership level)
- **Navigation** to all account-related features
- **Personalized recommendations** and offers
- **Active subscriptions** overview
- **Wallet/payment** summary

---

## 2. User Stories

**As a registered customer, I want to:**
- See my recent orders at a glance
- Quickly track my current orders
- Access all my account features easily
- View my loyalty points and rewards
- Reorder items I've purchased before
- Update my profile and preferences
- Manage saved addresses and payment methods

**As a B2B customer, I want to:**
- View my company's order history
- See pending approvals
- Check credit limit status
- Access invoices and receipts
- Manage team members (if admin)
- View contract pricing information

---

## 3. Screen Layout Structure

### Desktop Layout (≥992px)

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER                                                          │
│ [Logo] Categories Deals  [Search]  🛒(3) ♡ John ▼             │
├─────────────────────────────────────────────────────────────────┤
│ Home > My Account                                               │
├──────────────┬──────────────────────────────────────────────────┤
│ SIDEBAR NAV  │ MY ACCOUNT DASHBOARD                             │
│              │                                                  │
│ Overview     │ Welcome back, John!                              │
│ ────────     │ Member since Nov 2023 · Gold Member              │
│              │                                                  │
│ Orders       │ ┌──────────────────┬──────────────────┐          │
│ Wishlist     │ │ Loyalty Points   │ Total Saved      │          │
│ Addresses    │ │ 2,450 pts        │ $145.00          │          │
│ Payment      │ │ [Redeem]         │ This year        │          │
│ Subscriptions│ └──────────────────┴──────────────────┘          │
│              │                                                  │
│ Profile      │ ┌────────────────────────────────────────────┐  │
│ Settings     │ │ RECENT ORDERS                              │  │
│ ────────     │ │                                            │  │
│              │ │ Order #ORD-001  Nov 15, 2025  [Track]     │  │
│ Logout       │ │ 3 items · $301.17                          │  │
│              │ │ Status: In Transit                         │  │
│              │ │ Arriving: Nov 20-22                        │  │
│              │ │ [Order Details] [Reorder]                  │  │
│              │ │                                            │  │
│              │ │ Order #ORD-002  Nov 10, 2025  [Track]     │  │
│              │ │ 2 items · $189.99                          │  │
│              │ │ Status: Delivered                          │  │
│              │ │ Delivered: Nov 12                          │  │
│              │ │ [Review Items] [Reorder]                   │  │
│              │ │                                            │  │
│              │ │ [View All Orders →]                        │  │
│              │ └────────────────────────────────────────────┘  │
│              │                                                  │
│              │ ┌─────────────────┬─────────────────┐          │
│              │ │ QUICK ACTIONS   │ ACTIVE SUBS     │          │
│              │ │                 │                 │          │
│              │ │ • Track Orders  │ Monthly Box     │          │
│              │ │ • Reorder      │ Next: Dec 1     │          │
│              │ │ • Update Info  │ [Manage]        │          │
│              │ │ • Get Help     │                 │          │
│              │ └─────────────────┴─────────────────┘          │
│              │                                                  │
│              │ ┌────────────────────────────────────────────┐  │
│              │ │ RECOMMENDED FOR YOU                        │  │
│              │ │ [Product cards - 4 items]                  │  │
│              │ └────────────────────────────────────────────┘  │
│              │                                                  │
└──────────────┴──────────────────────────────────────────────────┘
```

### Mobile Layout (<768px)

```
┌─────────────────────────┐
│ HEADER                  │
│ ☰ [Logo]    🔍 🛒 John │
├─────────────────────────┤
│ My Account              │
├─────────────────────────┤
│ Welcome, John!          │
│ Gold Member since 2023  │
│                         │
│ ┌─────────┐ ┌─────────┐│
│ │2,450 pts│ │ $145    ││
│ │[Redeem] │ │ Saved   ││
│ └─────────┘ └─────────┘│
│                         │
│ Recent Orders           │
│ ┌─────────────────────┐ │
│ │ Order #ORD-001      │ │
│ │ Nov 15 · $301.17    │ │
│ │ In Transit          │ │
│ │ Arrives: Nov 20-22  │ │
│ │ [Track] [Details]   │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ Order #ORD-002      │ │
│ │ Nov 10 · $189.99    │ │
│ │ Delivered Nov 12    │ │
│ │ [Review] [Reorder]  │ │
│ └─────────────────────┘ │
│ [View All Orders →]     │
│                         │
│ Quick Actions           │
│ [Track] [Reorder] [Help]│
│                         │
│ Active Subscriptions    │
│ Monthly Box → Dec 1     │
│ [Manage Subscription]   │
│                         │
│ Recommended For You     │
│ [Product cards scroll]  │
│                         │
│ Account Menu            │
│ • Orders                │
│ • Wishlist              │
│ • Addresses             │
│ • Payment Methods       │
│ • Subscriptions         │
│ • Profile & Settings    │
│ • Logout                │
│                         │
└─────────────────────────┘
```

---

## 4. Components Hierarchy

### Sidebar Navigation (Desktop)
1. **Account Overview** (active)
2. **Orders** → Order History page
3. **Wishlist** → Wishlist page
4. **Addresses** → Address Management
5. **Payment Methods** → Payment Management
6. **Subscriptions** → Subscription Management
7. **Profile** → Profile Settings
8. **Settings** → Account Settings
9. **Logout** → Sign out

### Dashboard Main Content

#### Welcome Section
- Greeting: "Welcome back, [First Name]!"
- Membership info: "Member since Nov 2023 · Gold Member"
- Profile completeness indicator (if incomplete)

#### Metrics Cards
1. **Loyalty Points**
   - Points balance: 2,450 pts
   - "Redeem" button
   - Next reward milestone

2. **Total Savings**
   - Amount saved: $145.00
   - Timeframe: "This year"
   - Savings breakdown

3. **Active Orders** (optional)
   - Count: 2 orders in transit
   - "Track all" link

#### Recent Orders Section
**Order Card (repeated):**
- Order number: #ORD-001
- Date: Nov 15, 2025
- Status badge: "In Transit", "Delivered", "Processing"
- Item count: 3 items
- Total: $301.17
- Delivery estimate: "Arriving Nov 20-22"
- Actions:
  - Track button
  - Order Details link
  - Reorder button (if delivered)
  - Review Items button (if delivered)

**Show 3-5 most recent orders**
**"View All Orders" link at bottom**

#### Quick Actions Grid
- Track Orders
- Reorder Favorites
- Update Information
- Get Help/Support
- Manage Subscriptions
- View Wishlist

#### Active Subscriptions Widget (if applicable)
- Subscription name: "Monthly Box"
- Next delivery: Dec 1, 2025
- Status: Active
- "Manage" button

#### Recommended Products
- "Recommended for You" section
- 4 product cards (based on purchase history)
- Horizontal scroll on mobile

---

## 5. Screen States

### 5.1 Default State (Active Customer)
- Recent orders visible (3-5 orders)
- Loyalty points displayed
- Active subscriptions shown
- Recommendations loaded

### 5.2 New Customer State (No Orders)
```
┌─────────────────────────────┐
│ Welcome to ShopApp, John!   │
│                             │
│ Get started:                │
│ • Browse our catalog        │
│ • Add items to wishlist     │
│ • Save addresses for faster │
│   checkout                  │
│                             │
│ [Start Shopping]            │
└─────────────────────────────┘
```

### 5.3 B2B Dashboard State
**Additional Widgets:**
- Company credit limit: $10,000 available
- Pending approvals: 2 orders
- Recent invoices: Download links
- Team management: Add/remove users

### 5.4 Loading State
- Skeleton cards for orders
- Skeleton metrics
- Immediate page structure

---

## 6. Interactive Elements

| Element | Interaction | Behavior |
|---------|-------------|----------|
| **Sidebar Nav** | Click | Navigate to respective page |
| **Redeem Points** | Click | Open rewards redemption modal |
| **Track Order** | Click | Navigate to order tracking |
| **Order Details** | Click | Navigate to order detail page |
| **Reorder** | Click | Add all items to cart, navigate to cart |
| **Review Items** | Click | Navigate to review submission |
| **View All Orders** | Click | Navigate to order history |
| **Quick Action** | Click | Execute respective action |
| **Manage Subscription** | Click | Navigate to subscription management |
| **Product Card** | Click | Navigate to product detail |
| **Logout** | Click | Sign out, redirect to homepage |

---

## 7. Data Requirements

### 7.1 Data to Fetch

**Dashboard Overview:**
```
GET /api/v1/account/dashboard

Response:
{
  "user": {
    "id": "user-456",
    "firstName": "John",
    "lastName": "Doe",
    "email": "user@example.com",
    "memberSince": "2023-11-01",
    "membershipTier": "gold",
    "profileComplete": 85
  },
  "metrics": {
    "loyaltyPoints": 2450,
    "pointsToNextReward": 550,
    "totalSaved": 145.00,
    "savedThisYear": 145.00
  },
  "recentOrders": [
    {
      "id": "order-001",
      "orderNumber": "ORD-20251115-001",
      "date": "2025-11-15T10:00:00Z",
      "status": "in_transit",
      "itemCount": 3,
      "total": 301.17,
      "estimatedDelivery": {
        "min": "2025-11-20",
        "max": "2025-11-22"
      },
      "trackingAvailable": true
    }
  ],
  "activeSubscriptions": [
    {
      "id": "sub-001",
      "name": "Monthly Box",
      "nextDelivery": "2025-12-01",
      "status": "active"
    }
  ],
  "recommendations": [...]
}
```

---

## 8. Navigation

**Entry Points:**
- Header → "My Account" link
- Login Success → Dashboard
- Order Confirmation → "View Account"
- Email Links → Dashboard sections

**Exit Points:**
- Sidebar → All account pages
- Quick Actions → Various features
- Product Cards → Product details
- Logout → Homepage

---

## 9. Responsive Behavior

### Mobile (<768px)
- Single column layout
- Stacked metrics cards
- Collapsed navigation menu
- Horizontal scroll for recommendations
- Simplified order cards

### Desktop (≥992px)
- 2-column layout (sidebar + main)
- Grid layout for metrics
- Full order cards
- Side-by-side widgets

---

## 10. Related Screens

- → Order History
- → Order Tracking
- → Wishlist
- → Address Management
- → Payment Methods
- → Subscriptions
- → Profile Settings
- → Product Detail (recommendations)

---

## 11. Acceptance Criteria

**Functional:**
- ✓ Dashboard loads with user data
- ✓ Recent orders display correctly
- ✓ Metrics show accurate data
- ✓ Quick actions work
- ✓ Navigation functional
- ✓ Recommendations load

**Performance:**
- ✓ Page load <1.5s
- ✓ Data fetch <1s

**Accessibility:**
- ✓ WCAG 2.1 AA compliant
- ✓ Keyboard navigation
- ✓ Screen reader compatible

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial dashboard specification |

---

**Document Status**: ✅ Complete and Ready for Implementation
