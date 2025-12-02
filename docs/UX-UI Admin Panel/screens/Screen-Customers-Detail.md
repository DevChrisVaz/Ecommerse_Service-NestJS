# Admin Panel Screen Design: Customers Detail

## Screen Information
- **Screen Name**: Customers Detail
- **Screen ID**: ADMIN-CUST-002
- **Route**: `/admin/customers/:customerId`
- **Parent Screen**: Customers List (ADMIN-CUST-001)
- **Related Use Cases**: UC-006 (Customer Login), UC-009 (Create Account), UC-012 (B2B Account Creation)
- **Related Business Requirements**: BR-UM-001 to BR-UM-006, BR-B2B-001 to BR-B2B-006
- **Access Level**: Admin, Customer Service Manager
- **Date Created**: November 19, 2025
- **Version**: 1.0

---

## Purpose and Context

### Primary Purpose
Provide a comprehensive 360-degree view of an individual customer, including their profile information, purchase history, financial metrics, communication history, and account management tools. This screen serves as the central hub for all customer-related operations and insights.

### User Goals
- **View Complete Customer Profile**: Access all customer information in one place
- **Analyze Purchase Behavior**: Understand buying patterns, preferences, and lifetime value
- **Manage Customer Relationships**: Add notes, tags, and communicate with customers
- **Process Returns and Refunds**: View and manage customer service requests
- **Update Account Information**: Edit addresses, payment methods, and preferences
- **Handle B2B Accounts**: Manage credit limits, payment terms, and sub-accounts
- **Monitor Subscriptions**: Track recurring billing and subscription status
- **Ensure Compliance**: Manage tax exemptions and regulatory requirements

### Business Value
- Improved customer service through comprehensive information access
- Better customer segmentation and targeting
- Reduced support time with centralized data
- Enhanced B2B relationship management
- Compliance with data privacy regulations (GDPR, CCPA)
- Increased customer lifetime value through personalized service

---

## Layout Structure

### Overall Layout
```
┌─────────────────────────────────────────────────────────────────────┐
│ Topbar (Navigation + User Menu)                                     │
├──────────┬──────────────────────────────────────────────────────────┤
│          │ Customer Detail Header                                   │
│          ├──────────────────────────────────────────────────────────┤
│          │ Customer Name, ID, Segment Badge, Status Badge           │
│          │ Quick Stats: LTV | Total Orders | Avg Order | Join Date  │
│  Sidebar │ Action Buttons Row                                       │
│          ├──────────────────────────────────────────────────────────┤
│  (260px) │ Tab Navigation                                           │
│          │ [Overview] [Orders] [Analytics] [Subscriptions]          │
│  Fixed   │ [Addresses] [Payment Methods] [Communication] [Activity] │
│  Left    ├──────────────────────────────────────────────────────────┤
│          │                                                           │
│          │ TAB CONTENT AREA (Scrollable)                            │
│          │                                                           │
│          │ Overview Tab:                                            │
│          │ ┌─────────────────────┐ ┌─────────────────────────────┐ │
│          │ │ Customer Info Card  │ │ Account Details Card        │ │
│          │ └─────────────────────┘ └─────────────────────────────┘ │
│          │ ┌───────────────────────────────────────────────────────┤
│          │ │ Recent Orders Table (last 5)                          │
│          │ └───────────────────────────────────────────────────────┤
│          │ ┌───────────────────────────────────────────────────────┤
│          │ │ Notes & Tags Section                                  │
│          │ └───────────────────────────────────────────────────────┤
│          │                                                           │
└──────────┴───────────────────────────────────────────────────────────┘
```

### Responsive Behavior
- **Minimum Width**: 1366px (optimized for desktop)
- **Tablet/Small Desktop**: Cards stack vertically, maintain full functionality
- **Tab Navigation**: Becomes horizontal scrollable on smaller screens
- **Data Tables**: Horizontal scroll with sticky columns for essential data

---

## Customer Detail Header

### Header Layout
```
┌─────────────────────────────────────────────────────────────────────┐
│ ← Back to Customers                                    [Edit] [•••] │
├─────────────────────────────────────────────────────────────────────┤
│ 👤 John Smith                                                        │
│ Customer ID: CUST-000123 | Segment: [VIP Badge] | Status: [Active]  │
│                                                                      │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌─────────────┐ │
│ │ Lifetime     │ │ Total Orders │ │ Avg Order    │ │ Customer    │ │
│ │ Value        │ │              │ │ Value        │ │ Since       │ │
│ │ $12,450.00   │ │ 47           │ │ $264.89      │ │ Jan 2023    │ │
│ │ +15% vs avg  │ │ 3 this month │ │ Above avg    │ │ 1 yr 10 mo  │ │
│ └──────────────┘ └──────────────┘ └──────────────┘ └─────────────┘ │
│                                                                      │
│ [Send Email] [Add Note] [Add to Segment] [Issue Credit] [More ▾]    │
└─────────────────────────────────────────────────────────────────────┘
```

### Header Components

#### 1. Navigation Breadcrumb
- **Back Link**: `← Back to Customers` - Returns to customer list with filters preserved
- **Position**: Top left
- **Interaction**: Click to return, preserves previous search/filter state

#### 2. Customer Name & Identity
- **Customer Name**: Display name (28px, weight 600)
- **Customer ID**: CUST-XXXXXX format (14px, gray)
- **Segment Badge**:
  - B2C (Blue background)
  - B2B (Purple background)
  - VIP (Gold background)
  - First-time (Green background)
- **Status Badge**:
  - Active (Green)
  - Inactive (Gray)
  - Suspended (Red)
  - Deleted (Dark gray)

#### 3. Quick Stats Cards (4 cards)
Each card includes:
- **Label**: Metric name (12px, gray)
- **Value**: Primary metric (24px, weight 600)
- **Context**: Comparison or trend (12px, green/red/gray)

**Card 1: Lifetime Value (LTV)**
- Primary: Total revenue from customer
- Context: Percentage vs average customer LTV
- Color: Green if above average, red if below

**Card 2: Total Orders**
- Primary: Total order count
- Context: Orders this month
- Link: Click to jump to Orders tab

**Card 3: Average Order Value**
- Primary: Mean order amount
- Context: "Above avg" or "Below avg"
- Color: Green/red based on comparison

**Card 4: Customer Since**
- Primary: Join date (month/year)
- Context: Duration (years/months)

#### 4. Action Buttons Row
```
[Send Email] [Add Note] [Add to Segment] [Issue Credit] [More ▾]
```

**Primary Actions**:
- **Send Email**: Opens email composer modal
- **Add Note**: Opens quick note entry dialog
- **Add to Segment**: Multi-select dropdown of segments
- **Issue Credit**: Opens store credit dialog (amount + reason)

**More Menu (Dropdown)**:
- Export Customer Data (GDPR)
- Merge with Another Customer
- Suspend Account
- Delete Account
- View Activity Log
- Set VIP Status
- Apply Discount Code
- Reset Password
- Impersonate Customer (with permission)

---

## Tab Navigation

### Tab Layout
```
┌─────────────────────────────────────────────────────────────────┐
│ [Overview] [Orders] [Analytics] [Subscriptions] [Addresses]     │
│ [Payment Methods] [Communication] [Activity Log]                │
└─────────────────────────────────────────────────────────────────┘
```

### Tabs
1. **Overview**: Customer information, recent activity, notes (default)
2. **Orders**: Complete order history with detailed view
3. **Analytics**: Purchase patterns, RFM analysis, product preferences
4. **Subscriptions**: Active and past subscriptions (if any)
5. **Addresses**: Saved shipping and billing addresses
6. **Payment Methods**: Saved payment methods and cards
7. **Communication**: Email history, support tickets, chat logs
8. **Activity Log**: All account activities and changes

### Tab Behavior
- **Default Tab**: Overview
- **Tab State**: Persisted in URL (e.g., `/admin/customers/123?tab=orders`)
- **Tab Indicators**: Badge count for items requiring attention (e.g., "Orders (3 pending)")
- **Keyboard**: Tab key to navigate, Enter to select

---

## Tab 1: Overview

### Overview Layout
```
┌───────────────────────────────────────────────────────────────────┐
│ Section: Customer Information                                     │
│ ┌──────────────────────────────┐ ┌────────────────────────────┐  │
│ │ Contact Information          │ │ Account Details            │  │
│ │                              │ │                            │  │
│ │ Email: john@example.com      │ │ Account Type: B2C          │  │
│ │ Phone: +1 555-123-4567       │ │ Created: Jan 15, 2023      │  │
│ │ Language: English            │ │ Last Login: 2 hours ago    │  │
│ │ Timezone: EST                │ │ Email Verified: ✓ Yes      │  │
│ │                              │ │ Phone Verified: ✓ Yes      │  │
│ │ [Edit Contact Info]          │ │ Marketing Opt-in: ✓ Yes    │  │
│ └──────────────────────────────┘ │ SMS Opt-in: ✗ No           │  │
│                                  │                            │  │
│                                  │ [Edit Account Settings]    │  │
│                                  └────────────────────────────┘  │
│                                                                   │
│ Section: Recent Orders (Last 5)                                  │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ Order #   Date        Total     Status      Payment  Actions│  │
│ │ ─────────────────────────────────────────────────────────── │  │
│ │ #12345   Nov 15, 2025 $249.99  Delivered   Paid     [View] │  │
│ │ #12301   Nov 10, 2025 $89.99   Shipped     Paid     [View] │  │
│ │ #12287   Nov 5, 2025  $159.99  Processing  Paid     [View] │  │
│ │ #12145   Oct 28, 2025 $329.99  Delivered   Paid     [View] │  │
│ │ #12098   Oct 20, 2025 $199.99  Delivered   Paid     [View] │  │
│ └─────────────────────────────────────────────────────────────┘  │
│ [View All Orders →]                                              │
│                                                                   │
│ Section: Notes & Tags                                            │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ Tags: [VIP] [Wholesale Buyer] [Early Adopter] [+]          │  │
│ │                                                             │  │
│ │ Notes (3):                                                  │  │
│ │ ┌───────────────────────────────────────────────────────┐   │  │
│ │ │ 📝 Nov 15, 2025 by Sarah M.                          │   │  │
│ │ │ Customer requested expedited shipping for next order │   │  │
│ │ │ [Edit] [Delete]                                       │   │  │
│ │ └───────────────────────────────────────────────────────┘   │  │
│ │ ┌───────────────────────────────────────────────────────┐   │  │
│ │ │ 📝 Nov 1, 2025 by John D.                            │   │  │
│ │ │ Resolved billing issue, issued $20 store credit      │   │  │
│ │ │ [Edit] [Delete]                                       │   │  │
│ │ └───────────────────────────────────────────────────────┘   │  │
│ │                                                             │  │
│ │ [+ Add Note]                                                │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ Section: Returns & Refunds                                       │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ Return Rate: 4.3% (2 of 47 orders)                         │  │
│ │                                                             │  │
│ │ Recent Returns:                                             │  │
│ │ • Nov 10, 2025 - Order #12301 - $89.99 - Completed         │  │
│ │ • Sep 5, 2025 - Order #11890 - $45.99 - Completed          │  │
│ │                                                             │  │
│ │ Total Refunded: $135.98                                     │  │
│ └─────────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────────┘
```

### Overview Section 1: Customer Information

#### Contact Information Card
**Fields**:
- **Email**: Primary email address
  - Display: Email with verified checkmark
  - Actions: Click to copy, click icon to send email
  - Verified Badge: Green checkmark if verified

- **Phone**: Primary phone number
  - Format: International format with country code
  - Display: Phone with verified checkmark
  - Actions: Click to copy, click icon to call (if system supports)

- **Language**: Preferred language
  - Default: Browser language or account setting
  - Used for: Email communications, system messages

- **Timezone**: Customer's timezone
  - Format: Abbreviation (EST, PST, GMT, etc.)
  - Used for: Scheduling communications, display timestamps

**Edit Button**: Opens modal to edit contact information

#### Account Details Card
**Fields**:
- **Account Type**:
  - B2C (Business to Consumer)
  - B2B (Business to Business)
  - Badge: Color-coded based on type

- **Created Date**: Account creation date
  - Format: "Jan 15, 2023"
  - Hover: Shows exact timestamp

- **Last Login**: Most recent login
  - Format: Relative time ("2 hours ago") or date if older
  - Hover: Shows exact timestamp

- **Email Verified**: Boolean status
  - ✓ Yes (Green) / ✗ No (Red)
  - Action: If No, show "Resend Verification Email" button

- **Phone Verified**: Boolean status
  - ✓ Yes (Green) / ✗ No (Red)
  - Action: If No, show "Send Verification SMS" button

- **Marketing Opt-in**: Email marketing consent
  - ✓ Yes / ✗ No
  - Compliance: GDPR/CAN-SPAM indicator
  - Date: Hover shows opt-in date

- **SMS Opt-in**: SMS marketing consent
  - ✓ Yes / ✗ No
  - Compliance: TCPA compliance indicator
  - Date: Hover shows opt-in date

**Edit Button**: Opens modal to edit account settings

### Overview Section 2: Recent Orders

#### Recent Orders Table
**Purpose**: Quick view of last 5 orders

**Columns** (6):
1. **Order #**: Order number (e.g., #12345)
   - Link: Click to view order detail
   - Format: Monospace font

2. **Date**: Order date
   - Format: "Nov 15, 2025"
   - Hover: Shows exact time

3. **Total**: Order total amount
   - Format: Currency with symbol
   - Include: Tax and shipping

4. **Status**: Order status badge
   - Pending (Orange)
   - Processing (Blue)
   - Shipped (Light Blue)
   - Delivered (Green)
   - Cancelled (Red)
   - Refunded (Gray)

5. **Payment**: Payment status
   - Paid (Green)
   - Pending (Orange)
   - Failed (Red)
   - Refunded (Gray)

6. **Actions**: Quick actions
   - [View] button: Opens order detail
   - Hover: Shows quick preview tooltip

**Footer**:
- **View All Orders** link: Navigates to Orders tab
- Shows total order count

### Overview Section 3: Notes & Tags

#### Tags Row
```
Tags: [VIP] [Wholesale Buyer] [Early Adopter] [+ Add Tag]
```

**Tag Features**:
- **Display**: Colored badges with remove (×) icon on hover
- **Add Tag**: Click [+] to open tag selector
- **Tag Management**:
  - Pre-defined tags from system
  - Custom tags can be created inline
  - Tags used for segmentation and filtering
- **Tag Colors**: Auto-assigned based on category
  - Customer type: Blue
  - Behavior: Green
  - Warning/special: Orange

#### Notes Section
**Note Card Layout**:
```
┌─────────────────────────────────────────────────────┐
│ 📝 Nov 15, 2025 by Sarah M.                        │
│ Customer requested expedited shipping for next     │
│ order. Added note to account.                      │
│ [Edit] [Delete]                                     │
└─────────────────────────────────────────────────────┘
```

**Note Properties**:
- **Icon**: 📝 for notes, 💬 for communications, ⚠️ for warnings
- **Timestamp**: Date and time of note creation
- **Author**: Staff member who created note
- **Content**: Note text (supports markdown)
- **Actions**: Edit, Delete (with confirmation)
- **Visibility**: Internal only (not visible to customers)

**Add Note Button**:
- Opens quick note entry dialog
- Text area with markdown support
- Optional: Mark as important (⚠️ icon)
- Optional: Pin to top
- Optional: Set reminder for follow-up

### Overview Section 4: Returns & Refunds Summary

**Metrics**:
- **Return Rate**: Percentage of orders returned
  - Format: "4.3% (2 of 47 orders)"
  - Color: Red if above threshold (e.g., >10%), green if low

- **Recent Returns**: List of last 3 returns
  - Date, Order #, Amount, Status
  - Link to return detail

- **Total Refunded**: Lifetime refund amount
  - Format: Currency
  - Link: Click to see full refund history

**Alert Conditions**:
- If return rate > 15%: Show warning badge "High Return Rate"
- If multiple returns in short period: Flag for review

---

## Tab 2: Orders

### Orders Tab Layout
```
┌───────────────────────────────────────────────────────────────────┐
│ Order History                                    [Export Orders]  │
├───────────────────────────────────────────────────────────────────┤
│ Filters: [All Statuses ▾] [All Payment ▾] [Date Range ▾]         │
│ Search: [Search orders...]                                        │
├───────────────────────────────────────────────────────────────────┤
│ Order # │ Date       │ Total    │ Items │ Status    │ Payment     │
│ ─────────────────────────────────────────────────────────────────│
│ #12345  │ Nov 15     │ $249.99  │ 3     │ Delivered │ Paid   [>] │
│ #12301  │ Nov 10     │ $89.99   │ 1     │ Shipped   │ Paid   [>] │
│ #12287  │ Nov 5      │ $159.99  │ 2     │ Processing│ Paid   [>] │
│ #12145  │ Oct 28     │ $329.99  │ 5     │ Delivered │ Paid   [>] │
│ #12098  │ Oct 20     │ $199.99  │ 2     │ Delivered │ Paid   [>] │
│ ...     │ ...        │ ...      │ ...   │ ...       │ ...    ... │
├───────────────────────────────────────────────────────────────────┤
│ Showing 1-25 of 47 orders                    [1] 2 Next >        │
└───────────────────────────────────────────────────────────────────┘
```

### Orders Table

#### Filters
1. **Status Filter**: Dropdown with checkboxes
   - All Statuses
   - Pending
   - Processing
   - Shipped
   - Delivered
   - Cancelled
   - Refunded

2. **Payment Filter**: Dropdown
   - All Payment Statuses
   - Paid
   - Pending
   - Failed
   - Refunded
   - Partially Refunded

3. **Date Range Filter**: Date picker
   - Presets: Last 7 days, Last 30 days, Last 3 months, Last year, All time
   - Custom range selector

4. **Search**: Full-text search
   - Search by: Order #, Product name, SKU
   - Real-time filtering

#### Table Columns (7)
1. **Order #**: Order number with link
   - Click: Opens order detail in new tab or modal
   - Format: #12345

2. **Date**: Order date
   - Format: "Nov 15" (current year) or "Nov 15, 2024" (past years)
   - Sort: Default descending (newest first)

3. **Total**: Order total
   - Format: $249.99
   - Include: Tax, shipping, discounts applied
   - Hover: Shows breakdown

4. **Items**: Number of items in order
   - Format: Integer
   - Hover: Shows item list preview

5. **Status**: Order fulfillment status
   - Badge: Color-coded
   - See status badges above

6. **Payment**: Payment status
   - Badge: Color-coded
   - Paid (Green)
   - Pending (Orange)
   - Failed (Red)
   - Refunded (Gray)

7. **Actions**: Arrow icon [>]
   - Click: Opens order detail view

#### Table Features
- **Sorting**: Click column header to sort
- **Pagination**: 25 orders per page
- **Row Click**: Click row to view order detail
- **Export**: Export filtered orders to CSV

#### Order Detail Modal/View
When clicking an order, can either:
- **Option A**: Navigate to full Order Detail screen (ADMIN-ORD-002)
- **Option B**: Open quick view modal with summary and link to full detail

---

## Tab 3: Analytics

### Analytics Tab Layout
```
┌───────────────────────────────────────────────────────────────────┐
│ Customer Analytics                     Date Range: [Last Year ▾]  │
├───────────────────────────────────────────────────────────────────┤
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌────────────┐│
│ │ Total        │ │ Total Orders │ │ Avg Order    │ │ Items per  ││
│ │ Revenue      │ │              │ │ Value        │ │ Order      ││
│ │ $12,450.00   │ │ 47           │ │ $264.89      │ │ 2.3        ││
│ │ ↑ 15% YoY    │ │ ↑ 12% YoY    │ │ ↑ 8% YoY     │ │ → 0% YoY   ││
│ └──────────────┘ └──────────────┘ └──────────────┘ └────────────┘│
│                                                                    │
│ Purchase Frequency Over Time                                      │
│ ┌──────────────────────────────────────────────────────────────┐ │
│ │        📊 Line Chart: Orders per Month                       │ │
│ │                                                              │ │
│ │  Orders                                                      │ │
│ │    8│        •                                              │ │
│ │    6│    •       •   •                                      │ │
│ │    4│  •   •   •   •   •   •                               │ │
│ │    2│•                       •                              │ │
│ │    0└──────────────────────────────────────────────────     │ │
│ │     Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec         │ │
│ └──────────────────────────────────────────────────────────────┘ │
│                                                                    │
│ RFM Analysis                                                       │
│ ┌──────────────────────────────────────────────────────────────┐ │
│ │ Recency: 5 days ago (Score: 5/5) ⭐⭐⭐⭐⭐                   │ │
│ │ Last purchase very recent - highly engaged                   │ │
│ │                                                              │ │
│ │ Frequency: 47 orders (Score: 5/5) ⭐⭐⭐⭐⭐                  │ │
│ │ Very frequent buyer - top 5% of customers                    │ │
│ │                                                              │ │
│ │ Monetary: $12,450 lifetime (Score: 4/5) ⭐⭐⭐⭐             │ │
│ │ High value customer - top 10%                                │ │
│ │                                                              │ │
│ │ Overall: Champion Customer 🏆                                │ │
│ │ Recommendation: Maintain with VIP perks, exclusive offers    │ │
│ └──────────────────────────────────────────────────────────────┘ │
│                                                                    │
│ Top Categories                                                     │
│ ┌──────────────────────────────────────────────────────────────┐ │
│ │ 1. Coffee & Beans         $4,200 (34%)  ████████░░           │ │
│ │ 2. Brewing Equipment      $3,100 (25%)  ██████░░░░           │ │
│ │ 3. Accessories            $2,800 (22%)  █████░░░░░           │ │
│ │ 4. Tea                    $1,500 (12%)  ███░░░░░░░           │ │
│ │ 5. Gifts & Sets           $850 (7%)     ██░░░░░░░░           │ │
│ └──────────────────────────────────────────────────────────────┘ │
│                                                                    │
│ Top Products                                                       │
│ ┌──────────────────────────────────────────────────────────────┐ │
│ │ Product                    Orders  Revenue   Avg Price        │ │
│ │ ────────────────────────────────────────────────────────────│ │
│ │ Ethiopia Yirgacheffe      12      $360      $30.00           │ │
│ │ Espresso Machine Pro      2       $599      $299.50          │ │
│ │ French Press Deluxe       8       $240      $30.00           │ │
│ │ Coffee Grinder Elite      3       $270      $90.00           │ │
│ │ Organic Sumatra Blend     10      $280      $28.00           │ │
│ └──────────────────────────────────────────────────────────────┘ │
└───────────────────────────────────────────────────────────────────┘
```

### Analytics Metrics Cards (4 cards)

#### Card 1: Total Revenue
- **Value**: Lifetime revenue from customer
- **Trend**: Year-over-year change
- **Comparison**: vs average customer
- **Icon**: 💰 or dollar sign

#### Card 2: Total Orders
- **Value**: Total number of orders
- **Trend**: Year-over-year change
- **Additional**: Orders in selected period
- **Icon**: 📦

#### Card 3: Average Order Value
- **Value**: Mean order amount
- **Trend**: Year-over-year change
- **Comparison**: vs store average
- **Icon**: 💳

#### Card 4: Items per Order
- **Value**: Average items per order
- **Trend**: Year-over-year change
- **Insight**: "Bundle buyer" if high, "Single item" if low
- **Icon**: 📊

### Purchase Frequency Chart
- **Type**: Line chart showing orders over time
- **X-Axis**: Time periods (months, weeks, or days based on date range)
- **Y-Axis**: Number of orders
- **Interaction**: Hover to see exact counts
- **Insight**: Identify purchase patterns, seasonality

### RFM Analysis

**RFM Framework**:
- **R (Recency)**: How recently did they purchase?
- **F (Frequency)**: How often do they purchase?
- **M (Monetary)**: How much do they spend?

**Scoring**: Each dimension scored 1-5 stars
- 5 stars: Top 20%
- 4 stars: Top 40%
- 3 stars: Average
- 2 stars: Below average
- 1 star: Bottom 20%

**Customer Segments**:
- **Champions** (555): Best customers, buy often, spend most
- **Loyal Customers** (X5X): Frequent buyers
- **Big Spenders** (XX5): High monetary value
- **At Risk** (2XX): Haven't purchased recently
- **Lost** (1XX): Long time since purchase
- **New Customers**: First purchase recent

**Recommendations Display**:
Based on RFM segment, show actionable recommendations:
- Champions: VIP perks, early access, loyalty rewards
- At Risk: Win-back campaigns, special offers
- Lost: Reactivation emails, surveys
- New: Welcome series, onboarding

### Top Categories Section
- **Bar Chart**: Horizontal bars showing revenue by category
- **Display**: Category name, revenue amount, percentage of total
- **Visual**: Progress bar showing proportion
- **Limit**: Top 5 categories
- **Action**: Click to filter products by category

### Top Products Table
**Columns**:
1. **Product**: Product name with thumbnail image
2. **Orders**: Number of times ordered
3. **Revenue**: Total revenue from this product
4. **Avg Price**: Average price paid (may vary due to discounts)

**Features**:
- **Sorting**: Click column headers
- **Limit**: Top 5 products by revenue
- **Link**: Click product name to view product detail

### Date Range Filter
**Options**:
- Last 30 days
- Last 3 months
- Last 6 months
- Last year (default)
- All time
- Custom range

**Impact**: All analytics update based on selected range

---

## Tab 4: Subscriptions

### Subscriptions Tab Layout
```
┌───────────────────────────────────────────────────────────────────┐
│ Subscriptions (2 Active, 1 Cancelled)                            │
├───────────────────────────────────────────────────────────────────┤
│ Active Subscriptions                                              │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ 📦 Coffee Bean Subscription                                 │  │
│ │ Plan: Monthly Delivery | Next Billing: Dec 15, 2025         │  │
│ │ Amount: $29.99/month | Status: Active ✓                     │  │
│ │ Started: Jan 15, 2023 | Billing Cycles: 22                  │  │
│ │ [View Details] [Pause] [Cancel] [Change Plan]               │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ 📦 Espresso Pod Subscription                                │  │
│ │ Plan: Bi-Weekly Delivery | Next Billing: Dec 8, 2025        │  │
│ │ Amount: $19.99/2 weeks | Status: Active ✓                   │  │
│ │ Started: Jun 1, 2024 | Billing Cycles: 12                   │  │
│ │ [View Details] [Pause] [Cancel] [Change Plan]               │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ Past Subscriptions                                                │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ 📦 Tea Subscription                                          │  │
│ │ Plan: Monthly Delivery | Status: Cancelled ✗                │  │
│ │ Period: Mar 2023 - Sep 2023 | Total Cycles: 6               │  │
│ │ Cancellation Reason: Customer requested                     │  │
│ │ [View Details]                                               │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ Subscription Metrics                                              │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐              │
│ │ Total MRR    │ │ Lifetime     │ │ Avg Duration │              │
│ │ $49.98       │ │ Sub Revenue  │ │ 18 months    │              │
│ │ From 2 subs  │ │ $1,248.00    │ │ Per sub      │              │
│ └──────────────┘ └──────────────┘ └──────────────┘              │
└───────────────────────────────────────────────────────────────────┘
```

### Active Subscriptions

**Subscription Card Layout**:
```
┌───────────────────────────────────────────────────────────────┐
│ 📦 [Subscription Name]                                        │
│ Plan: [Frequency] | Next Billing: [Date]                     │
│ Amount: [Price]/[period] | Status: [Active Badge]            │
│ Started: [Date] | Billing Cycles: [Count]                    │
│ [View Details] [Pause] [Cancel] [Change Plan]                │
└───────────────────────────────────────────────────────────────┘
```

**Fields**:
- **Subscription Name**: Product or subscription plan name
- **Plan**: Delivery frequency (Weekly, Bi-Weekly, Monthly, Quarterly)
- **Next Billing**: Date of next charge
- **Amount**: Price and billing period
- **Status**: Active, Paused, Cancelled, Failed Payment
- **Started**: Subscription start date
- **Billing Cycles**: Number of successful billing cycles

**Actions**:
1. **View Details**: Opens detailed subscription view with:
   - Complete billing history
   - Delivery schedule
   - Upcoming shipments
   - Payment method
   - Shipping address

2. **Pause**: Pauses subscription temporarily
   - Opens dialog: "Pause until [date picker]"
   - Confirmation required
   - Email sent to customer

3. **Cancel**: Cancels subscription
   - Opens dialog with cancellation options:
     - Cancel immediately
     - Cancel at end of current period
     - Reason for cancellation (dropdown)
     - Optional feedback text
   - Confirmation required
   - Email sent to customer

4. **Change Plan**: Modify subscription
   - Change frequency
   - Change products
   - Update quantity
   - Proration handling

### Past Subscriptions

**Cancelled/Completed Subscription Card**:
- **Display**: Collapsed view by default
- **Fields**: Name, Plan, Status, Period, Total Cycles, Cancellation Reason
- **Action**: View Details only (read-only)

### Subscription Metrics

#### Total MRR (Monthly Recurring Revenue)
- **Value**: Sum of all active subscription monthly values
- **Calculation**: Normalize all frequencies to monthly
  - Weekly: × 4.33
  - Bi-Weekly: × 2.16
  - Quarterly: ÷ 3

#### Lifetime Subscription Revenue
- **Value**: Total revenue from all subscriptions (active + past)
- **Include**: All successful billing cycles
- **Exclude**: Refunds

#### Average Duration
- **Value**: Mean duration of all subscriptions
- **Calculation**:
  - Active: Current date - start date
  - Cancelled: End date - start date
  - Average across all

### Empty State
If customer has no subscriptions:
```
┌───────────────────────────────────────────────────────────────┐
│                    📦                                         │
│                                                               │
│              No Subscriptions                                │
│                                                               │
│    This customer has not subscribed to any recurring         │
│    products or services.                                     │
│                                                               │
│    [View Subscription Products]                              │
└───────────────────────────────────────────────────────────────┘
```

---

## Tab 5: Addresses

### Addresses Tab Layout
```
┌───────────────────────────────────────────────────────────────────┐
│ Saved Addresses (3)                             [+ Add Address]   │
├───────────────────────────────────────────────────────────────────┤
│ ┌────────────────────────┐ ┌────────────────────────┐            │
│ │ 🏠 Home (Default)      │ │ 💼 Work                │            │
│ │ ─────────────────────  │ │ ─────────────────────  │            │
│ │ John Smith             │ │ John Smith             │            │
│ │ 123 Main Street        │ │ 456 Office Tower       │            │
│ │ Apt 4B                 │ │ Suite 200              │            │
│ │ New York, NY 10001     │ │ New York, NY 10022     │            │
│ │ United States          │ │ United States          │            │
│ │ +1 555-123-4567        │ │ +1 555-987-6543        │            │
│ │                        │ │                        │            │
│ │ Badges:                │ │ Badges:                │            │
│ │ [Default] [Billing]    │ │ [Shipping]             │            │
│ │ [Shipping]             │ │                        │            │
│ │                        │ │                        │            │
│ │ [Edit] [Delete]        │ │ [Edit] [Delete]        │            │
│ │ [Set as Default]       │ │ [Set as Default]       │            │
│ │ [Validate Address]     │ │ [Validate Address]     │            │
│ └────────────────────────┘ └────────────────────────┘            │
│                                                                   │
│ ┌────────────────────────┐                                       │
│ │ 📍 Parents' House      │                                       │
│ │ ─────────────────────  │                                       │
│ │ John Smith             │                                       │
│ │ 789 Elm Street         │                                       │
│ │ Boston, MA 02101       │                                       │
│ │ United States          │                                       │
│ │ +1 555-555-5555        │                                       │
│ │                        │                                       │
│ │ Badges: [Shipping]     │                                       │
│ │                        │                                       │
│ │ [Edit] [Delete]        │                                       │
│ │ [Set as Default]       │                                       │
│ │ [Validate Address]     │                                       │
│ └────────────────────────┘                                       │
└───────────────────────────────────────────────────────────────────┘
```

### Address Card

**Card Layout**:
- **Card Width**: 350px
- **Grid**: 2 columns on large screens, 1 column on medium
- **Spacing**: 16px gap between cards

**Card Structure**:
```
┌────────────────────────┐
│ 🏠 [Label] (Default)   │ ← Icon + Label + Default indicator
│ ─────────────────────  │
│ [Name]                 │ ← Recipient name
│ [Address Line 1]       │ ← Street address
│ [Address Line 2]       │ ← Apartment, suite (if present)
│ [City, State ZIP]      │ ← City, state, postal code
│ [Country]              │ ← Country
│ [Phone]                │ ← Contact phone
│                        │
│ Badges:                │
│ [Default] [Billing]    │ ← Function badges
│ [Shipping]             │
│                        │
│ [Edit] [Delete]        │ ← Actions
│ [Set as Default]       │
│ [Validate Address]     │
└────────────────────────┘
```

**Address Fields**:
- **Icon & Label**: User-defined label (Home, Work, Parents, etc.)
  - Icon: 🏠 Home, 💼 Work, 📍 Custom location
  - Default indicator: "(Default)" text if default address

- **Recipient Name**: Full name for shipping
- **Address Lines**: Street address (line 1 required, line 2 optional)
- **City, State, ZIP**: Formatted based on country
- **Country**: Full country name
- **Phone**: Contact number for delivery

**Address Badges**:
- **Default**: Primary address
- **Billing**: Can be used for billing
- **Shipping**: Can be used for shipping
- **Verified**: Address has been validated (green checkmark)
- **Unverified**: Address needs validation (orange warning)

**Address Actions**:
1. **Edit**: Opens address edit modal
2. **Delete**: Deletes address with confirmation
   - Warning if default: "This is your default address. Please set another address as default before deleting."
3. **Set as Default**: Makes this the default address
4. **Validate Address**: Runs address validation service
   - Shows validation result
   - Offers correction if available

### Add Address Button
**Location**: Top right of section
**Action**: Opens address entry modal

### Address Entry/Edit Modal

**Modal Layout** (600px width):
```
┌─────────────────────────────────────────────────────────────┐
│ Add New Address                                     [×]     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Address Label (optional):                                  │
│ [Home                                           ] [🏠▾]    │
│                                                             │
│ Full Name: *                                                │
│ [John Smith                                               ] │
│                                                             │
│ Address Line 1: *                                           │
│ [123 Main Street                                          ] │
│                                                             │
│ Address Line 2:                                             │
│ [Apt 4B                                                   ] │
│                                                             │
│ Country: *                                                  │
│ [United States                                      ▾]     │
│                                                             │
│ City: *                    State: *         ZIP Code: *    │
│ [New York             ] [NY          ▾] [10001       ]    │
│                                                             │
│ Phone Number: *                                             │
│ [+1 (555) 123-4567                                        ] │
│                                                             │
│ Address Type:                                               │
│ ☑ Shipping address   ☑ Billing address                    │
│ ☐ Set as default address                                  │
│                                                             │
│ [Validate Address]                                          │
│                                                             │
│                               [Cancel] [Save Address]       │
└─────────────────────────────────────────────────────────────┘
```

**Form Fields**:
1. **Address Label**: Optional friendly name
   - Dropdown presets: Home, Work, Other
   - Custom text entry
   - Icon selector

2. **Full Name**: Required
   - Recipient name

3. **Address Line 1**: Required
   - Street address

4. **Address Line 2**: Optional
   - Apartment, suite, etc.

5. **Country**: Required
   - Dropdown of supported countries
   - Changes format of city/state/zip fields

6. **City**: Required
7. **State/Province**: Required (format varies by country)
8. **ZIP/Postal Code**: Required

9. **Phone Number**: Required
   - Auto-formatting based on country
   - Validation

10. **Address Type**: Checkboxes
    - Shipping address
    - Billing address
    - Set as default

11. **Validate Address**: Button
    - Calls address validation service
    - Shows suggestions if available

**Validation**:
- All required fields must be filled
- Phone number format validation
- ZIP code format validation
- Address validation service (optional but recommended)

**Save Behavior**:
- Client-side validation before submit
- Server-side validation
- Success: Close modal, refresh address list, show success toast
- Error: Show inline error messages

### Address Validation

**Validation Service Integration**:
- USPS (US addresses)
- Google Maps API
- SmartyStreets
- Other country-specific services

**Validation Results**:
```
✓ Address Validated
  Original: 123 Main St
  Suggested: 123 Main Street
  [Use Suggested] [Keep Original]
```

**Invalid Address**:
```
⚠ Address Could Not Be Validated
  The address you entered may be incorrect or incomplete.
  Please review and correct:
  • Street name may be incorrect
  • ZIP code doesn't match city
  [Edit Address] [Save Anyway]
```

---

## Tab 6: Payment Methods

### Payment Methods Tab Layout
```
┌───────────────────────────────────────────────────────────────────┐
│ Saved Payment Methods (2)                    [+ Add Payment]      │
├───────────────────────────────────────────────────────────────────┤
│ Credit/Debit Cards                                                │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ 💳 Visa ending in 4242 (Default)                            │  │
│ │ ─────────────────────────────────────────────────────────── │  │
│ │ Name on Card: John Smith                                    │  │
│ │ Expires: 12/2026                                             │  │
│ │ Added: Jan 15, 2023                                          │  │
│ │ Last Used: Nov 15, 2025 (Order #12345)                      │  │
│ │                                                              │  │
│ │ [Set as Default] [Remove]                                   │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ 💳 Mastercard ending in 8888                                │  │
│ │ ─────────────────────────────────────────────────────────── │  │
│ │ Name on Card: John Smith                                    │  │
│ │ Expires: 06/2025 ⚠️ Expiring Soon                           │  │
│ │ Added: Jun 1, 2024                                           │  │
│ │ Last Used: Oct 10, 2025 (Order #12098)                      │  │
│ │                                                              │  │
│ │ [Set as Default] [Update Expiration] [Remove]               │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ Other Payment Methods                                             │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ 💰 PayPal - john@example.com                                │  │
│ │ ─────────────────────────────────────────────────────────── │  │
│ │ Added: Mar 15, 2024                                          │  │
│ │ Last Used: Nov 1, 2025                                       │  │
│ │                                                              │  │
│ │ [Set as Default] [Remove]                                   │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ Payment History                                                   │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ • Nov 15, 2025: $249.99 - Visa •••• 4242 - Success         │  │
│ │ • Nov 10, 2025: $89.99 - Visa •••• 4242 - Success          │  │
│ │ • Nov 1, 2025: $159.99 - PayPal - Success                   │  │
│ │ • Oct 28, 2025: $329.99 - Visa •••• 4242 - Success          │  │
│ │ • Oct 20, 2025: $199.99 - Mastercard •••• 8888 - Success   │  │
│ │                                                              │  │
│ │ [View All Transactions]                                      │  │
│ └─────────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────────┘
```

### Payment Method Card

**Card Layout**:
```
┌───────────────────────────────────────────────────────────────┐
│ 💳 [Card Brand] ending in [Last 4] (Default)                 │
│ ─────────────────────────────────────────────────────────────│
│ Name on Card: [Name]                                         │
│ Expires: [MM/YYYY] [Warning if expiring]                     │
│ Added: [Date]                                                │
│ Last Used: [Date] (Order #[Number])                          │
│                                                              │
│ [Set as Default] [Update] [Remove]                           │
└───────────────────────────────────────────────────────────────┘
```

**Card Icons**:
- 💳 Visa
- 💳 Mastercard
- 💳 American Express
- 💳 Discover
- 💰 PayPal
- 💵 Bank Transfer
- 🏦 ACH

**Card Details**:
- **Brand & Last 4**: E.g., "Visa ending in 4242"
- **Default Indicator**: "(Default)" if primary payment method
- **Name on Card**: Cardholder name
- **Expiration**: MM/YYYY format
  - Warning if expiring within 2 months: "⚠️ Expiring Soon"
  - Error if expired: "❌ Expired"
- **Added Date**: When payment method was added
- **Last Used**: Most recent transaction date and order number

**Actions**:
1. **Set as Default**: Makes this the default payment method
2. **Update Expiration**: Opens modal to update card expiration (for expiring cards)
3. **Remove**: Removes payment method
   - Confirmation dialog: "Are you sure you want to remove this payment method?"
   - Warning if default: Must set another as default first

### Add Payment Method

**Add Payment Button**: Opens payment method entry

**Important Security Note**:
- **PCI Compliance**: Payment card details should NEVER be displayed in full
- **Tokenization**: Use payment gateway tokenization (Stripe, PayPal, etc.)
- **Display**: Only last 4 digits and expiration shown
- **Entry**: Use secure payment gateway iframe/popup for adding cards

**Add Payment Modal**:
```
┌─────────────────────────────────────────────────────────────┐
│ Add Payment Method                                  [×]     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Payment Type:                                               │
│ ○ Credit/Debit Card   ○ PayPal   ○ Bank Account           │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ [STRIPE SECURE IFRAME]                                  ││
│ │                                                         ││
│ │ Card Number:                                            ││
│ │ [1234 5678 9012 3456]                                   ││
│ │                                                         ││
│ │ Expiration:        CVV:                                 ││
│ │ [12 / 26]          [123]                                ││
│ │                                                         ││
│ │ Name on Card:                                           ││
│ │ [John Smith]                                            ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ Billing Address:                                            │
│ ○ Same as shipping address                                 │
│ ○ Use different address [Select ▾]                         │
│                                                             │
│ ☐ Set as default payment method                            │
│                                                             │
│ 🔒 Your payment information is encrypted and secure        │
│                                                             │
│                               [Cancel] [Add Payment Method] │
└─────────────────────────────────────────────────────────────┘
```

**Add Payment Flow**:
1. User clicks "Add Payment Method"
2. Modal opens with payment type selection
3. Secure iframe loads from payment gateway
4. User enters payment details in iframe
5. Gateway tokenizes payment data
6. Token returned to application (not actual card data)
7. Token saved to customer record
8. Modal closes, payment method list refreshes

### Payment History

**Transaction List**:
- **Display**: Last 5 transactions
- **Format**: Bullet list
- **Details**: Date, Amount, Payment Method, Status
- **Link**: "View All Transactions" to see complete history

**Transaction Statuses**:
- **Success** (Green checkmark ✓)
- **Failed** (Red X ❌)
- **Pending** (Orange clock ⏳)
- **Refunded** (Gray ↶)

**Failed Payment Alert**:
If recent failed payment exists:
```
┌─────────────────────────────────────────────────────────────┐
│ ⚠️ Recent Payment Failure                                   │
│                                                             │
│ A payment of $159.99 failed on Nov 18, 2025                │
│ Order #12456 - Declined by bank                             │
│                                                             │
│ [Retry Payment] [Update Payment Method]                    │
└─────────────────────────────────────────────────────────────┘
```

### Empty State
If no payment methods saved:
```
┌───────────────────────────────────────────────────────────────┐
│                    💳                                         │
│                                                               │
│         No Saved Payment Methods                             │
│                                                               │
│    This customer has not saved any payment methods           │
│    for future purchases.                                     │
│                                                               │
│    [Add Payment Method]                                      │
└───────────────────────────────────────────────────────────────┘
```

---

## Tab 7: Communication

### Communication Tab Layout
```
┌───────────────────────────────────────────────────────────────────┐
│ Communication History                        [Send Email] [Filter]│
├───────────────────────────────────────────────────────────────────┤
│ Filter: [All Types ▾] [All Status ▾] [Date Range ▾]              │
│ Search: [Search messages...]                                      │
├───────────────────────────────────────────────────────────────────┤
│ Timeline View                                                     │
│                                                                   │
│ Nov 18, 2025                                                      │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ 📧 Email: Order Shipped Notification                        │  │
│ │ ─────────────────────────────────────────────────────────── │  │
│ │ To: john@example.com                                        │  │
│ │ Subject: Your order #12345 has shipped!                     │  │
│ │ Status: Delivered ✓ (Opened Nov 18, 10:30 AM)              │  │
│ │ Click Rate: 1 click (Tracking link)                         │  │
│ │                                                              │  │
│ │ [View Email] [Resend]                                       │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ Nov 15, 2025                                                      │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ 💬 Live Chat: Product Question                              │  │
│ │ ─────────────────────────────────────────────────────────── │  │
│ │ Agent: Sarah M. | Duration: 8 minutes                       │  │
│ │ Subject: Asked about return policy                          │  │
│ │ Resolution: Answered, provided return instructions          │  │
│ │ Satisfaction: ⭐⭐⭐⭐⭐ (5/5)                               │  │
│ │                                                              │  │
│ │ [View Transcript]                                            │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ Nov 12, 2025                                                      │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ 🎫 Support Ticket #4523: Billing Question                   │  │
│ │ ─────────────────────────────────────────────────────────── │  │
│ │ Status: Resolved ✓                                          │  │
│ │ Priority: Medium | Category: Billing                        │  │
│ │ Assigned to: John D.                                         │  │
│ │ Resolution Time: 2 hours 15 minutes                         │  │
│ │ Messages: 4 (2 from customer, 2 from agent)                 │  │
│ │                                                              │  │
│ │ [View Ticket]                                                │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ Nov 10, 2025                                                      │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ 📧 Email: Order Confirmation                                │  │
│ │ ─────────────────────────────────────────────────────────── │  │
│ │ To: john@example.com                                        │  │
│ │ Subject: Order Confirmation #12301                          │  │
│ │ Status: Delivered ✓ (Opened Nov 10, 3:45 PM)               │  │
│ │ Click Rate: 2 clicks (View order, Track shipment)           │  │
│ │                                                              │  │
│ │ [View Email] [Resend]                                       │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ [Load More...]                                                    │
└───────────────────────────────────────────────────────────────────┘
```

### Communication Types

**Icons & Categories**:
- 📧 **Email**: Automated and manual emails
- 💬 **Live Chat**: Chat conversations
- 🎫 **Support Tickets**: Help desk tickets
- 📱 **SMS**: Text messages
- 📞 **Phone Calls**: Call logs
- 📝 **Notes**: Internal notes (from Overview tab)

### Filters

**Filter Options**:
1. **Type Filter**: Dropdown with checkboxes
   - All Types
   - Email
   - Live Chat
   - Support Tickets
   - SMS
   - Phone Calls
   - Notes

2. **Status Filter**:
   - All Status
   - Delivered
   - Opened
   - Clicked
   - Bounced
   - Failed
   - Pending

3. **Date Range**:
   - Last 7 days
   - Last 30 days
   - Last 3 months
   - Last year
   - All time
   - Custom range

4. **Search**: Full-text search across:
   - Email subject/body
   - Chat transcripts
   - Ticket messages
   - SMS content

### Communication Cards

#### Email Card
```
┌───────────────────────────────────────────────────────────────┐
│ 📧 Email: [Email Type/Subject]                               │
│ ─────────────────────────────────────────────────────────────│
│ To: [Email Address]                                          │
│ Subject: [Subject Line]                                      │
│ Status: [Delivered/Opened/Clicked/Bounced] [Icon]            │
│ Open Rate: [Opened time if opened]                           │
│ Click Rate: [Number of clicks] [Links clicked]              │
│                                                              │
│ [View Email] [Resend]                                        │
└───────────────────────────────────────────────────────────────┘
```

**Email Statuses**:
- **Delivered** ✓: Email successfully delivered
- **Opened** 👁️: Customer opened email (timestamp)
- **Clicked** 🔗: Customer clicked link (count + which links)
- **Bounced** ❌: Email bounced (hard/soft bounce indicator)
- **Failed** ⚠️: Failed to send

**Email Actions**:
- **View Email**: Opens modal with email preview (HTML rendered)
- **Resend**: Resends same email to customer

#### Live Chat Card
```
┌───────────────────────────────────────────────────────────────┐
│ 💬 Live Chat: [Subject/Topic]                                │
│ ─────────────────────────────────────────────────────────────│
│ Agent: [Agent Name] | Duration: [X minutes]                  │
│ Subject: [Brief description]                                 │
│ Resolution: [How it was resolved]                            │
│ Satisfaction: ⭐⭐⭐⭐⭐ ([Rating]/5)                         │
│                                                              │
│ [View Transcript]                                            │
└───────────────────────────────────────────────────────────────┘
```

**Chat Details**:
- **Agent**: Name of support agent
- **Duration**: Length of conversation
- **Subject**: Chat topic/reason
- **Resolution**: Outcome or resolution
- **Satisfaction**: Customer satisfaction rating (if provided)

**Chat Actions**:
- **View Transcript**: Opens full chat transcript with timestamps

#### Support Ticket Card
```
┌───────────────────────────────────────────────────────────────┐
│ 🎫 Support Ticket #[ID]: [Subject]                           │
│ ─────────────────────────────────────────────────────────────│
│ Status: [Open/In Progress/Resolved/Closed] [Badge]           │
│ Priority: [Low/Medium/High/Urgent] | Category: [Category]    │
│ Assigned to: [Agent Name]                                    │
│ Resolution Time: [Duration]                                  │
│ Messages: [Count] ([X] from customer, [Y] from agent)        │
│                                                              │
│ [View Ticket]                                                │
└───────────────────────────────────────────────────────────────┘
```

**Ticket Statuses**:
- **Open** (Orange): New ticket, not yet assigned
- **In Progress** (Blue): Agent working on ticket
- **Resolved** (Green): Issue resolved, awaiting customer confirmation
- **Closed** (Gray): Ticket closed

**Ticket Priority**:
- **Urgent** (Red badge)
- **High** (Orange badge)
- **Medium** (Yellow badge)
- **Low** (Gray badge)

**Ticket Actions**:
- **View Ticket**: Opens full ticket detail with message thread

### Send Email Action

**Send Email Button**: Top right of tab
**Opens**: Email composer modal

**Email Composer Modal** (800px width):
```
┌─────────────────────────────────────────────────────────────┐
│ Send Email to John Smith                            [×]     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ To: john@example.com                                        │
│                                                             │
│ Template: [Select template ▾]                               │
│ • Order Confirmation                                        │
│ • Shipping Update                                           │
│ • Custom Message (blank)                                    │
│                                                             │
│ Subject:                                                    │
│ [                                                         ] │
│                                                             │
│ Message:                                                    │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ [Rich text editor]                                      ││
│ │                                                         ││
│ │ Dear John,                                              ││
│ │                                                         ││
│ │ [Email body...]                                         ││
│ │                                                         ││
│ │                                                         ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ Attachments: [Choose Files]                                │
│                                                             │
│ ☐ Send copy to me                                          │
│ ☐ Save to communication history                            │
│                                                             │
│                            [Cancel] [Send Email]            │
└─────────────────────────────────────────────────────────────┘
```

**Email Templates**:
- Pre-defined templates with variables
- Variables: {customer_name}, {order_number}, {order_total}, etc.
- Custom HTML templates
- Plain text option

### Timeline View

**Organization**: Chronological, newest first
**Grouping**: By date
**Pagination**: Load more (infinite scroll or "Load More" button)
**Limit**: 20 communications per page

### Communication Analytics (Optional Section)

**Metrics Cards**:
```
┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ Total Emails │ │ Open Rate    │ │ Support      │ │ Avg Response │
│ Sent         │ │              │ │ Tickets      │ │ Time         │
│ 47           │ │ 68%          │ │ 8 total      │ │ 2.3 hours    │
│              │ │ Above avg    │ │ All resolved │ │              │
└──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘
```

---

## Tab 8: Activity Log

### Activity Log Layout
```
┌───────────────────────────────────────────────────────────────────┐
│ Activity Log                                      [Export] [Filter]│
├───────────────────────────────────────────────────────────────────┤
│ Filter: [All Activities ▾] [All Users ▾] [Date Range ▾]          │
│ Search: [Search activities...]                                    │
├───────────────────────────────────────────────────────────────────┤
│ Timeline                                                          │
│                                                                   │
│ Today, Nov 19, 2025                                               │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ 10:30 AM - 📝 Note Added                                    │  │
│ │ Sarah M. added a note: "Customer prefers morning delivery"  │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ 9:15 AM - 📧 Email Sent                                     │  │
│ │ System sent "Promotional Offer" email                       │  │
│ │ Status: Delivered and opened                                │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ Yesterday, Nov 18, 2025                                           │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ 4:45 PM - 📦 Order Delivered                                │  │
│ │ Order #12345 marked as delivered                            │  │
│ │ Tracking: Signed by customer                                │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ 2:30 PM - 🏷️ Tag Added                                      │  │
│ │ John D. added tag: "VIP"                                    │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ 10:15 AM - 👤 Profile Updated                               │  │
│ │ Sarah M. updated phone number                               │  │
│ │ Changed: +1 555-123-4567 → +1 555-999-8888                  │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ Nov 15, 2025                                                      │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ 3:20 PM - 🛒 Order Placed                                   │  │
│ │ Customer placed Order #12345                                │  │
│ │ Total: $249.99 | Items: 3 | Payment: Visa •••• 4242        │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ ┌─────────────────────────────────────────────────────────────┐  │
│ │ 3:10 PM - 🔐 Login                                          │  │
│ │ Customer logged in                                          │  │
│ │ IP: 192.168.1.1 | Location: New York, NY | Device: Desktop │  │
│ └─────────────────────────────────────────────────────────────┘  │
│                                                                   │
│ [Load More...]                                                    │
└───────────────────────────────────────────────────────────────────┘
```

### Activity Types

**Icons & Categories**:
- 🛒 **Orders**: Placed, updated, shipped, delivered, cancelled
- 💳 **Payments**: Charged, refunded, failed, updated
- 👤 **Profile**: Account created, updated, verified
- 📧 **Communications**: Emails sent/received, chat, SMS
- 🏷️ **Tags**: Tags added/removed
- 📝 **Notes**: Notes added/edited/deleted
- 📍 **Addresses**: Address added/updated/deleted
- 💰 **Payment Methods**: Card added/removed/updated
- 🔐 **Authentication**: Login, logout, password reset, 2FA
- 🎫 **Support**: Tickets created/updated/closed
- 📦 **Subscriptions**: Started, paused, cancelled, renewed
- ↩️ **Returns**: Return requested, approved, received, refunded
- 🎁 **Promotions**: Promo code applied, discount received
- 🔄 **System**: Automated actions, integrations

### Activity Log Filters

**Filter Options**:
1. **Activity Type**: Multi-select dropdown
   - All Activities
   - Orders
   - Payments
   - Profile Changes
   - Communications
   - Authentication
   - Support
   - Subscriptions
   - Returns
   - System Actions

2. **User Filter**: Who performed the action
   - All Users
   - Customer (John Smith)
   - System (Automated)
   - Admin: Sarah M.
   - Admin: John D.
   - (List of all staff who have interacted with account)

3. **Date Range**:
   - Today
   - Yesterday
   - Last 7 days
   - Last 30 days (default)
   - Last 90 days
   - All time
   - Custom range

4. **Search**: Full-text search across activity descriptions

### Activity Entry Format

**Entry Structure**:
```
┌───────────────────────────────────────────────────────────────┐
│ [Time] - [Icon] [Activity Type]                              │
│ [Actor] performed [action]: [details]                        │
│ [Additional context or metadata]                             │
└───────────────────────────────────────────────────────────────┘
```

**Components**:
- **Timestamp**: Time of activity (relative for recent, absolute for older)
- **Icon**: Visual indicator of activity type
- **Activity Type**: Bold label (e.g., "Order Placed", "Profile Updated")
- **Actor**: Who performed the action (Customer, Admin name, System)
- **Action Description**: What happened
- **Details**: Specific changes or context
- **Metadata**: IP address, device, location (for security events)

### Activity Examples

#### 1. Order Placed
```
3:20 PM - 🛒 Order Placed
Customer placed Order #12345
Total: $249.99 | Items: 3 | Payment: Visa •••• 4242
```

#### 2. Profile Updated
```
10:15 AM - 👤 Profile Updated
Sarah M. (Admin) updated phone number
Changed: +1 555-123-4567 → +1 555-999-8888
```

#### 3. Login Event
```
3:10 PM - 🔐 Login
Customer logged in
IP: 192.168.1.1 | Location: New York, NY | Device: Desktop (Chrome)
```

#### 4. Payment Failed
```
2:45 PM - 💳 Payment Failed
Subscription renewal payment failed
Card: Visa •••• 4242 | Reason: Insufficient funds
Retry scheduled: Nov 20, 2025
```

#### 5. Email Sent
```
9:15 AM - 📧 Email Sent
System sent "Promotional Offer" email
Subject: "20% Off Your Next Order"
Status: Delivered and opened at 9:45 AM
```

#### 6. Tag Added
```
2:30 PM - 🏷️ Tag Added
John D. (Admin) added tag: "VIP"
Reason: Customer reached $10,000 lifetime value
```

#### 7. Return Requested
```
11:00 AM - ↩️ Return Requested
Customer requested return for Order #12301
Items: 1 | Reason: Wrong size | Status: Pending approval
```

#### 8. Subscription Cancelled
```
5:30 PM - 📦 Subscription Cancelled
Customer cancelled "Coffee Bean Subscription"
Reason: Customer requested
Final billing cycle: Dec 15, 2025
```

### Security & Compliance

**Audit Trail**:
- All actions logged with timestamp, actor, IP address
- Immutable log (cannot be deleted or modified)
- Retention: Minimum 2 years for compliance
- Export capability for audit purposes

**Sensitive Actions Highlighted**:
- Password changes (🔑)
- Payment method updates (💳)
- Failed login attempts (❌)
- Account suspensions (⚠️)
- Data exports (📥)
- Account deletions (🗑️)

**Export Activity Log**:
- **Format**: CSV, JSON
- **Filter**: Export filtered results only
- **Fields**: Timestamp, Activity Type, Actor, Description, IP, Device
- **Use Case**: Compliance, audits, investigations

---

## Right Sidebar (Optional)

**Sidebar Content** (300px wide, fixed right):
```
┌─────────────────────────────┐
│ Quick Actions               │
│ ───────────────────────────│
│ [Send Email]                │
│ [Call Customer]             │
│ [Add Note]                  │
│ [Issue Credit]              │
│ [Create Order]              │
│                             │
│ Customer Score              │
│ ───────────────────────────│
│ ⭐⭐⭐⭐⭐                  │
│ 5/5 - Champion Customer    │
│                             │
│ Quick Stats                 │
│ ───────────────────────────│
│ Days since last order: 4    │
│ Avg time between: 12 days   │
│ Cart abandonment: 2%        │
│ Email engagement: High      │
│                             │
│ Segments                    │
│ ───────────────────────────│
│ • VIP                       │
│ • Frequent Buyer            │
│ • High Value                │
│ • Email Subscriber          │
│                             │
│ [+ Add to Segment]          │
│                             │
│ Account Actions             │
│ ───────────────────────────│
│ [Export Customer Data]      │
│ [Reset Password]            │
│ [Suspend Account]           │
│ [Delete Account]            │
└─────────────────────────────┘
```

**Optional**: Can be toggled on/off with collapse button

---

## B2B-Specific Features

### B2B Account Section (shown if account type = B2B)

**Additional Overview Tab Section**:
```
┌───────────────────────────────────────────────────────────────────┐
│ B2B Account Information                                           │
│ ┌────────────────────────────────────────────────────────────┐   │
│ │ Company: Acme Corporation                                  │   │
│ │ Tax ID: 12-3456789                                          │   │
│ │ Account Manager: Sarah M.                                  │   │
│ │                                                             │   │
│ │ Credit Limit: $50,000.00                                    │   │
│ │ Available Credit: $37,250.00 (74.5%)                       │   │
│ │ ████████████████░░░░                                        │   │
│ │                                                             │   │
│ │ Payment Terms: NET 30                                       │   │
│ │ Outstanding Balance: $12,750.00                            │   │
│ │ Overdue Invoices: 1 ($2,500.00)                            │   │
│ │                                                             │   │
│ │ [View Invoices] [Adjust Credit Limit] [Update Terms]       │   │
│ └────────────────────────────────────────────────────────────┘   │
│                                                                   │
│ Sub-Accounts (3)                                                  │
│ ┌────────────────────────────────────────────────────────────┐   │
│ │ Name                Email                Role      Status   │   │
│ │ ────────────────────────────────────────────────────────── │   │
│ │ Jane Doe           jane@acme.com        Buyer     Active   │   │
│ │ Bob Smith          bob@acme.com         Admin     Active   │   │
│ │ Alice Johnson      alice@acme.com       Viewer    Active   │   │
│ └────────────────────────────────────────────────────────────┘   │
│ [+ Add Sub-Account]                                              │
│                                                                   │
│ Contract Pricing                                                  │
│ ┌────────────────────────────────────────────────────────────┐   │
│ │ Product                      Contract Price  Discount       │   │
│ │ ────────────────────────────────────────────────────────── │   │
│ │ Colombia Supreme (Bulk)      $22.00/lb      20% off        │   │
│ │ Espresso Blend (Wholesale)   $18.50/lb      25% off        │   │
│ │ French Roast (Case of 12)    $180.00        15% off        │   │
│ └────────────────────────────────────────────────────────────┘   │
│ [View All Contract Pricing] [Update Contract]                    │
└───────────────────────────────────────────────────────────────────┘
```

**B2B Fields**:
- **Company Name**: Business legal name
- **Tax ID**: EIN or VAT number
- **Account Manager**: Assigned sales rep
- **Credit Limit**: Maximum credit extended
- **Available Credit**: Remaining credit (limit - outstanding)
- **Payment Terms**: NET 30, NET 60, etc.
- **Outstanding Balance**: Unpaid invoices
- **Overdue Invoices**: Count and amount

**Sub-Accounts Table**:
- Display: List of users under this B2B account
- Roles: Admin, Buyer, Viewer
- Actions: Edit, Disable, Delete

**Contract Pricing**:
- Special negotiated prices for specific products
- Volume discounts
- Tiered pricing

---

## Component Specifications

### Customer Status Badge
- **Active** (Green): `#10B981` background, white text
- **Inactive** (Gray): `#6B7280` background, white text
- **Suspended** (Red): `#EF4444` background, white text
- **Deleted** (Dark Gray): `#374151` background, white text

### Segment Badges
- **VIP** (Gold): `#F59E0B` background
- **B2B** (Purple): `#8B5CF6` background
- **B2C** (Blue): `#3B82F6` background
- **First-time** (Green): `#10B981` background

### Action Buttons
**Primary Actions**:
- Send Email, Add Note: Blue (#3B82F6)
- Issue Credit, Add to Segment: Green (#10B981)
- Suspend, Delete: Red (#EF4444)

**Secondary Actions**:
- Edit, View: Gray border, white background
- Cancel: Gray (#6B7280)

### Modals
- **Width**: 600px (standard), 800px (large for email composer)
- **Backdrop**: Semi-transparent dark (#000000 50% opacity)
- **Animation**: Fade in + scale (300ms ease-out)
- **Close**: X button top right, ESC key, click outside

---

## Interactions & Workflows

### Workflow 1: View Customer Profile
1. Admin navigates from Customers List by clicking customer name
2. Customer Detail page loads with Overview tab active
3. Quick stats cards display immediately
4. Recent orders table loads (top 5)
5. Notes and tags section displays

### Workflow 2: Edit Customer Information
1. Admin clicks "Edit" button in header or on Contact Information card
2. Modal opens with editable fields pre-populated
3. Admin makes changes
4. Client-side validation on blur
5. Admin clicks "Save"
6. Server-side validation
7. Success: Modal closes, data refreshes, toast notification shown
8. Error: Inline error messages displayed in modal
9. Activity logged: "Profile Updated by [Admin Name]"

### Workflow 3: Send Email to Customer
1. Admin clicks "Send Email" button
2. Email composer modal opens
3. Admin selects template (optional) or writes custom message
4. Template variables auto-populate
5. Admin can add attachments
6. Admin clicks "Send Email"
7. Email queued for sending
8. Modal closes, success toast shown
9. Email appears in Communication tab when sent
10. Activity logged: "Email Sent"

### Workflow 4: Add Note
1. Admin clicks "Add Note" button (header or Notes section)
2. Quick note dialog opens
3. Admin types note text (markdown supported)
4. Optional: Mark as important or pin
5. Admin clicks "Save Note"
6. Note added to Notes section
7. Activity logged: "Note Added by [Admin Name]"
8. Dialog closes

### Workflow 5: Issue Store Credit
1. Admin clicks "Issue Credit" button
2. Store credit dialog opens
3. Admin enters:
   - Amount ($)
   - Reason (dropdown + custom text)
   - Expiration date (optional)
   - Note (optional)
4. Admin clicks "Issue Credit"
5. Credit added to customer account
6. Email notification sent to customer
7. Activity logged: "Store Credit Issued: $XX.XX by [Admin Name]"
8. Dialog closes, success toast shown

### Workflow 6: Add Customer to Segment
1. Admin clicks "Add to Segment" button
2. Multi-select dropdown opens with segment list
3. Admin selects one or more segments
4. Segments immediately applied
5. Segment badges update in header and sidebar
6. Activity logged: "Added to segment: [Segment Name]"
7. Customer appears in segment filter on Customers List

### Workflow 7: View Order Detail
1. Admin is on Orders tab
2. Admin clicks order number or row
3. Options:
   - **Option A**: Navigate to full Order Detail screen (ADMIN-ORD-002)
   - **Option B**: Quick view modal opens with summary
4. If modal, admin can click "View Full Details" to navigate to full screen

### Workflow 8: Process Return
1. Customer requests return (via frontend or phone)
2. Return appears in Returns & Refunds section (Overview tab)
3. Admin clicks return
4. Navigates to full Returns Management screen (ADMIN-RET-001)
5. Admin reviews return, approves/rejects
6. Activity logged on customer record

### Workflow 9: Suspend Customer Account
1. Admin clicks More (•••) menu > "Suspend Account"
2. Confirmation dialog opens
3. Dialog asks for reason (required):
   - Fraudulent activity
   - Payment issues
   - Terms of service violation
   - Temporary suspension (customer request)
   - Other (requires text)
4. Admin confirms suspension
5. Customer status changes to "Suspended"
6. Customer cannot log in (suspended account message shown)
7. Activity logged: "Account Suspended by [Admin Name]. Reason: [Reason]"
8. Email notification sent to customer (optional, based on settings)

### Workflow 10: Delete Customer Account (GDPR)
1. Customer requests account deletion or admin initiates
2. Admin clicks More (•••) menu > "Delete Account"
3. Warning dialog opens with checklist:
   - ☑ All personal data will be anonymized
   - ☑ Order history will be retained (anonymized)
   - ☑ This action cannot be undone
4. Admin must type "DELETE" to confirm
5. System processes deletion:
   - Personal info (name, email, phone) replaced with "Deleted User [ID]"
   - Addresses removed
   - Payment methods removed
   - Notes retained but anonymized
   - Order history retained for business records (anonymized)
6. Activity logged: "Account Deleted by [Admin Name]"
7. Compliance record created for audit trail

### Workflow 11: Export Customer Data (GDPR)
1. Customer requests data export or admin initiates
2. Admin clicks More (•••) menu > "Export Customer Data"
3. Export dialog opens with options:
   - Format: JSON, CSV, PDF
   - Include: Orders, Subscriptions, Communications, Activity Log
4. Admin selects options and clicks "Export"
5. System generates export file
6. Download begins automatically
7. Activity logged: "Customer Data Exported by [Admin Name]"
8. Email sent to customer with download link (if customer-initiated)

### Workflow 12: Merge Duplicate Customers
1. Admin identifies duplicate customer accounts
2. Admin clicks More (•••) menu > "Merge with Another Customer"
3. Merge dialog opens:
   - Search for customer to merge with
   - Preview both accounts side-by-side
   - Select primary account (data to keep)
   - Select which data to merge from secondary account
4. Admin reviews merge plan
5. Admin confirms merge
6. System merges accounts:
   - Orders combined
   - Addresses combined (duplicates removed)
   - Payment methods combined
   - Communication history combined
   - Notes combined
   - Activity logs combined
7. Secondary account deleted/archived
8. Activity logged: "Account merged with CUST-[ID]"

---

## Validation Rules

### Contact Information
- **Email**:
  - Required
  - Valid email format
  - Unique in system (check on change)
  - Max 255 characters

- **Phone**:
  - Optional
  - Valid phone format for country
  - Min 10 digits (for US)

- **Language**: Selected from supported languages
- **Timezone**: Selected from standard timezone list

### Address Validation
- **Full Name**: Required, max 100 characters
- **Address Line 1**: Required, max 100 characters
- **Address Line 2**: Optional, max 100 characters
- **City**: Required, max 50 characters
- **State/Province**: Required (format varies by country)
- **ZIP/Postal Code**: Required, format validated by country
- **Country**: Required, from supported countries list
- **Phone**: Required, format validated

### Payment Method Validation
- **Card Number**: Validated by payment gateway (PCI compliant)
- **Expiration**: Must be future date
- **CVV**: Required for initial entry, not stored
- **Name on Card**: Required, max 100 characters

### Email Composer Validation
- **Subject**: Required, max 200 characters
- **Message**: Required, max 50,000 characters
- **Attachments**: Max 5 files, max 10MB total

### B2B Validation
- **Credit Limit**: Number, min $0, max $1,000,000
- **Payment Terms**: Selected from: NET 15, NET 30, NET 60, NET 90, Due on Receipt
- **Tax ID**: Format validated (EIN for US: XX-XXXXXXX)

---

## Accessibility Requirements

### WCAG 2.1 Level AA Compliance

**Keyboard Navigation**:
- **Tab Order**: Logical flow through all interactive elements
- **Tab Key**: Move forward through interactive elements
- **Shift+Tab**: Move backward
- **Enter/Space**: Activate buttons, checkboxes
- **Arrow Keys**: Navigate within tab navigation, dropdowns
- **ESC**: Close modals, cancel operations

**Screen Reader Support**:
- All images have alt text
- Form fields have associated labels
- Status badges announced with ARIA labels
- Tab navigation announces current tab
- Loading states announced
- Error messages announced with aria-live regions
- Success/failure toasts announced

**Visual Accessibility**:
- **Color Contrast**: Minimum 4.5:1 for text, 3:1 for large text and UI components
- **Focus Indicators**: Visible focus outline on all interactive elements (2px blue ring)
- **Text Size**: Minimum 14px, scalable up to 200% without loss of functionality
- **Status Not by Color Alone**: Icons and text accompany color-coded statuses

**ARIA Labels**:
- Tabs: `role="tablist"`, `role="tab"`, `aria-selected`
- Modals: `role="dialog"`, `aria-labelledby`, `aria-describedby`
- Alerts: `role="alert"` for important messages
- Buttons: Descriptive `aria-label` for icon-only buttons
- Status badges: `aria-label` describes status (e.g., "Order status: Delivered")

**Error Handling**:
- Error messages linked to form fields with `aria-describedby`
- Required fields marked with aria-required="true"
- Invalid fields marked with aria-invalid="true"

---

## Performance Requirements

### Load Time Targets
- **Initial Page Load**: <2 seconds (Time to Interactive)
- **Tab Switch**: <500ms
- **Data Table Load**: <1 second for 1000 rows
- **Modal Open**: <300ms
- **Search/Filter**: <1 second (with debounce)

### Optimization Strategies
- **Lazy Loading**: Tabs load content only when activated
- **Pagination**: Limit data tables to 25 rows per page
- **Virtual Scrolling**: For activity log and long lists
- **Image Optimization**: Product images lazy loaded and optimized
- **API Caching**: Cache customer data for 5 minutes
- **Debouncing**: Search inputs debounced 300ms
- **Progressive Enhancement**: Core functionality works without JavaScript

### Data Limits
- **Orders Tab**: Paginate at 25 orders per page
- **Activity Log**: Load 20 activities at a time (infinite scroll)
- **Communication Tab**: Load 20 communications at a time
- **Notes**: Display all (typically <20)
- **Addresses**: Display all (typically <5)
- **Payment Methods**: Display all (typically <3)

---

## Business Rules Enforced

### Customer Management
- **BR-UM-001**: Customers must have unique email addresses
- **BR-UM-002**: Email verification required before first purchase (configurable)
- **BR-UM-003**: Password must meet complexity requirements
- **BR-UM-004**: Account suspension prevents login but retains data
- **BR-UM-005**: Account deletion must comply with data retention laws
- **BR-UM-006**: Marketing consent must be explicitly obtained and can be withdrawn

### B2B Specific
- **BR-B2B-001**: Credit limit cannot be exceeded without approval
- **BR-B2B-002**: Payment terms determine invoice due dates
- **BR-B2B-003**: Sub-accounts share credit limit with parent account
- **BR-B2B-004**: Contract pricing overrides regular pricing
- **BR-B2B-005**: Purchase orders required for orders over configured threshold
- **BR-B2B-006**: Tax exemption certificate must be valid and on file

### Data Privacy
- **BR-DP-001**: Customer can request data export at any time (GDPR)
- **BR-DP-002**: Customer can request account deletion (GDPR "Right to be Forgotten")
- **BR-DP-003**: Personal data must be encrypted at rest and in transit
- **BR-DP-004**: Activity log is immutable audit trail (cannot be deleted)
- **BR-DP-005**: Marketing communications require opt-in consent

### Subscriptions
- **BR-SM-001**: Subscription cancellation effective at end of current period (unless immediate)
- **BR-SM-002**: Failed payments retry up to 3 times over 10 days
- **BR-SM-003**: Subscription pause can be up to 90 days
- **BR-SM-004**: Plan changes prorated based on remaining period

---

## Error States

### Page Level Errors

**Customer Not Found**:
```
┌───────────────────────────────────────────────────────────────┐
│                    ⚠️                                         │
│                                                               │
│              Customer Not Found                              │
│                                                               │
│    The customer you're looking for doesn't exist or          │
│    has been deleted.                                         │
│                                                               │
│    Customer ID: CUST-000999                                  │
│                                                               │
│    [← Back to Customers List]                                │
└───────────────────────────────────────────────────────────────┘
```

**Access Denied**:
```
┌───────────────────────────────────────────────────────────────┐
│                    🔒                                         │
│                                                               │
│              Access Denied                                   │
│                                                               │
│    You don't have permission to view this customer.          │
│    Contact your administrator for access.                    │
│                                                               │
│    [← Back to Dashboard]                                     │
└───────────────────────────────────────────────────────────────┘
```

**Load Error**:
```
┌───────────────────────────────────────────────────────────────┐
│                    ❌                                         │
│                                                               │
│              Failed to Load Customer                         │
│                                                               │
│    We encountered an error loading this customer's data.     │
│    Please try again.                                         │
│                                                               │
│    Error: Network timeout                                    │
│                                                               │
│    [Try Again] [← Back to Customers List]                    │
└───────────────────────────────────────────────────────────────┘
```

### Component Level Errors

**Failed to Load Orders**:
```
┌───────────────────────────────────────────────────────────────┐
│ Orders                                                        │
├───────────────────────────────────────────────────────────────┤
│                    ⚠️                                         │
│                                                               │
│    Failed to load order history.                             │
│    [Retry]                                                    │
└───────────────────────────────────────────────────────────────┘
```

**Email Send Failed**:
```
Toast Notification (Red):
❌ Failed to send email to john@example.com
Reason: Invalid email address
[Dismiss] [Retry]
```

**Address Validation Failed**:
```
Inline Error in Modal:
⚠️ Address could not be validated
The street address may be incorrect. Please verify and try again.
```

---

## Loading States

### Page Load
**Skeleton Screen**:
```
┌───────────────────────────────────────────────────────────────┐
│ ← Back to Customers                                           │
├───────────────────────────────────────────────────────────────┤
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓                                           │ Customer name
│ ▓▓▓▓▓▓▓▓▓▓ ▓▓▓▓▓▓▓▓ ▓▓▓▓▓▓▓▓                                │ ID, segment, status
│                                                               │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐          │
│ │ ▓▓▓▓▓▓▓▓     │ │ ▓▓▓▓▓▓▓▓     │ │ ▓▓▓▓▓▓▓▓     │          │ Metrics cards
│ │ ▓▓▓▓▓▓▓▓▓▓   │ │ ▓▓▓▓▓▓▓▓▓▓   │ │ ▓▓▓▓▓▓▓▓▓▓   │          │
│ └──────────────┘ └──────────────┘ └──────────────┘          │
│                                                               │
│ [▓▓▓▓▓▓▓] [▓▓▓▓▓] [▓▓▓▓▓▓▓▓▓▓] ...                          │ Tabs
└───────────────────────────────────────────────────────────────┘
```

**Loading Spinner**: Large spinner centered on page for full page loads

### Component Loading

**Orders Tab Loading**:
```
┌───────────────────────────────────────────────────────────────┐
│ Order History                                                 │
├───────────────────────────────────────────────────────────────┤
│                    ⏳ Loading orders...                       │
│                                                               │
│                    [Spinner Animation]                        │
└───────────────────────────────────────────────────────────────┘
```

**Table Row Loading** (when paginating):
```
│ ▓▓▓▓▓▓  │ ▓▓▓▓▓▓     │ ▓▓▓▓▓▓   │ ▓▓▓  │ ▓▓▓▓▓▓▓  │ ▓▓▓▓ │
│ ▓▓▓▓▓▓  │ ▓▓▓▓▓▓     │ ▓▓▓▓▓▓   │ ▓▓▓  │ ▓▓▓▓▓▓▓  │ ▓▓▓▓ │
│ ▓▓▓▓▓▓  │ ▓▓▓▓▓▓     │ ▓▓▓▓▓▓   │ ▓▓▓  │ ▓▓▓▓▓▓▓  │ ▓▓▓▓ │
```

**Button Loading**:
```
[⏳ Sending...] (disabled state with spinner)
```

---

## Success States

### Action Confirmations (Toast Notifications)

**Note Added**:
```
Toast (Green, top-right, 5s):
✓ Note added successfully
```

**Email Sent**:
```
Toast (Green):
✓ Email sent to john@example.com
```

**Customer Updated**:
```
Toast (Green):
✓ Customer information updated
```

**Credit Issued**:
```
Toast (Green):
✓ $50.00 store credit issued to customer
Email notification sent
```

**Account Suspended**:
```
Toast (Orange):
⚠️ Customer account suspended
Login access has been revoked
```

---

## Mobile Responsiveness

**Note**: Admin panel is desktop-first, but should be functional on tablets (768px+)

### Tablet (768px - 1024px)
- Sidebar collapses to hamburger menu
- Header remains sticky
- Quick stats cards stack 2x2 instead of 4x1
- Tables become horizontally scrollable
- Modal width reduces to 90% of screen
- Right sidebar (if used) collapses to bottom sheet

### Not Optimized For
- Mobile phones (<768px): Not recommended for admin panel use
- Recommendation: Display message "For best experience, please use a desktop or tablet device"

---

## Technical Specifications

### API Endpoints (Example)

**Get Customer Detail**:
```
GET /api/admin/customers/:customerId
Response: {
  id: "CUST-000123",
  name: "John Smith",
  email: "john@example.com",
  phone: "+1 555-123-4567",
  accountType: "B2C",
  status: "active",
  segment: "VIP",
  createdAt: "2023-01-15T10:30:00Z",
  ...
}
```

**Update Customer**:
```
PATCH /api/admin/customers/:customerId
Body: {
  name: "John Smith Jr.",
  phone: "+1 555-999-8888"
}
Response: { success: true, customer: {...} }
```

**Get Customer Orders**:
```
GET /api/admin/customers/:customerId/orders?page=1&limit=25&status=delivered
Response: {
  orders: [...],
  total: 47,
  page: 1,
  pages: 2
}
```

**Send Email**:
```
POST /api/admin/customers/:customerId/send-email
Body: {
  subject: "Special Offer",
  body: "Dear John...",
  template: "promotional"
}
Response: { success: true, messageId: "..." }
```

### State Management
- Customer data cached for 5 minutes
- Tab content lazy loaded
- Optimistic updates for actions (update UI immediately, rollback on error)
- Real-time updates for activity log (websocket or polling)

### Security
- **Authentication**: JWT or session-based, with admin role required
- **Authorization**: Role-based access control (RBAC)
  - Admin: Full access
  - Customer Service: Read + limited write (no delete, no credit limit changes)
  - Sales: Read + B2B features
- **Data Encryption**: HTTPS required, sensitive data encrypted at rest
- **Audit Logging**: All actions logged with user, timestamp, IP
- **CSRF Protection**: CSRF tokens on all state-changing requests
- **Rate Limiting**: Prevent abuse of email sending, export features

---

## Edge Cases & Special Scenarios

### 1. Deleted Customer
- Show "(Deleted)" in customer list
- Customer detail page shows limited information
- Order history retained but anonymized
- Activity log shows "Account Deleted" event

### 2. Merged Customer
- Original customer ID redirects to merged customer
- Activity log shows "Account merged with CUST-[ID]"
- Order history combined
- Banner: "This account was merged from CUST-[ID] on [Date]"

### 3. Suspended Customer
- Status badge shows "Suspended"
- Login prevented with message
- Orders can still be viewed/managed
- Action button: "Unsuspend Account"

### 4. Customer with No Orders
- Orders tab shows empty state
- Analytics tab shows minimal data
- RFM analysis not available
- Encourage first purchase actions

### 5. Customer with Failed Payment
- Alert banner in header: "Failed payment on [Date]"
- Payment Methods tab highlights failed method
- Action buttons: "Retry Payment", "Update Payment Method"
- Activity log shows failed payment events

### 6. High-Value Customer (VIP)
- Special VIP badge in header
- Highlight in quick stats ("Top 1% customer")
- Recommended actions: Exclusive offers, priority support

### 7. At-Risk Customer (RFM Analysis)
- RFM score shows "At Risk"
- Alert: "No purchase in 90 days"
- Recommended actions: Win-back campaign, special offer

### 8. Customer with Overdue B2B Invoice
- Alert banner: "Overdue invoice: $2,500.00"
- B2B section highlights overdue amount in red
- Action buttons: "Send Reminder", "View Invoice"

### 9. Customer with Expiring Credit Card
- Alert in Payment Methods tab
- Card shows "⚠️ Expiring Soon"
- Action: "Update Expiration" or send reminder email

### 10. Customer Requested Data Export (GDPR)
- Activity log shows request
- Admin can download export package
- Export includes: Profile, Orders, Communications, Activity Log
- Compliance record created

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial comprehensive screen design |

---

## Related Screens

- **ADMIN-CUST-001**: Customers List (Parent screen)
- **ADMIN-ORD-002**: Orders Detail (Linked from Orders tab)
- **ADMIN-RET-001**: Returns Management (Linked from returns)
- **ADMIN-SUB-001**: Subscriptions Management (Context for subscription data)
- **ADMIN-PROMO-001**: Promotions Management (For viewing applied promos)

---

## Implementation Notes

### Development Priorities
1. **Phase 1**: Overview tab with basic customer info, quick stats, recent orders
2. **Phase 2**: Orders and Analytics tabs
3. **Phase 3**: Addresses, Payment Methods, Communication tabs
4. **Phase 4**: Activity Log, Subscriptions
5. **Phase 5**: B2B features (if applicable)

### Testing Checklist
- [ ] All tabs load correctly
- [ ] Edit customer information workflow
- [ ] Send email workflow
- [ ] Add note workflow
- [ ] Issue credit workflow
- [ ] Add to segment workflow
- [ ] Address CRUD operations
- [ ] Payment method management
- [ ] Order history display and navigation
- [ ] Analytics calculations (LTV, AOV, RFM)
- [ ] Subscription management (if applicable)
- [ ] B2B features (if applicable)
- [ ] Activity log accuracy
- [ ] Communication history display
- [ ] Export customer data (GDPR)
- [ ] Delete customer account (GDPR)
- [ ] Suspend/unsuspend account
- [ ] Merge customer accounts
- [ ] All validation rules enforced
- [ ] All error states display correctly
- [ ] All loading states display correctly
- [ ] Accessibility compliance (keyboard nav, screen readers)
- [ ] Performance targets met

---

## Summary

The **Customers Detail** screen (ADMIN-CUST-002) provides a comprehensive 360-degree view of individual customers, serving as the central hub for all customer-related operations and insights.

**Key Features**:
- **Overview Tab**: Customer info, recent orders, notes, tags, returns summary
- **Orders Tab**: Complete order history with filtering and search
- **Analytics Tab**: Purchase patterns, RFM analysis, top products/categories
- **Subscriptions Tab**: Active and past subscriptions with management
- **Addresses Tab**: Saved shipping/billing addresses with validation
- **Payment Methods Tab**: Saved payment methods and transaction history
- **Communication Tab**: Email, chat, support ticket history
- **Activity Log**: Complete audit trail of all account activities
- **B2B Features**: Credit limits, payment terms, sub-accounts, contract pricing

**Design Specifications**:
- 8 main tabs with comprehensive content
- ~50+ pages of detailed specifications
- Consistent with established design system
- Desktop-first, data-dense approach
- WCAG 2.1 AA accessibility compliant
- High complexity, estimated 6-8 hours design time

This screen is essential for customer service, sales, and account management teams to effectively serve customers and drive business growth.