# Admin Panel Screen Design: Analytics Dashboard

## Screen Information
- **Screen Name**: Analytics Dashboard
- **Screen ID**: ADMIN-ANA-001
- **Route**: `/admin/analytics`
- **Related Use Cases**: All use cases (comprehensive reporting)
- **Related Business Requirements**: Section 7 (KPIs), Section 8 (Reporting Requirements)
- **Access Level**: Admin, Business Analyst, Marketing Manager, Executive
- **Date Created**: November 19, 2025
- **Version**: 1.0

---

## Purpose and Context

### Primary Purpose
Provide comprehensive business intelligence and analytics for data-driven decision making. Deliver actionable insights into revenue, sales performance, customer behavior, product metrics, marketing effectiveness, and operational efficiency through interactive visualizations, real-time reporting, and customizable dashboards.

### User Goals
- **Monitor Key Metrics**: Track revenue, orders, customers, and growth
- **Analyze Trends**: Identify patterns and seasonality
- **Understand Customers**: Acquisition, retention, segmentation, lifetime value
- **Optimize Products**: Best sellers, slow movers, margins
- **Measure Marketing**: Campaign ROI, conversion rates, attribution
- **Track Operations**: Fulfillment, inventory turnover, shipping
- **Make Decisions**: Data-backed strategic and tactical choices
- **Export Reports**: Schedule and share reports with stakeholders
- **Compare Periods**: YoY, MoM, WoW comparisons
- **Forecast Future**: Predictive analytics and trend forecasting

### Business Value
- Increased revenue through data-driven optimization
- Improved customer lifetime value
- Reduced cart abandonment
- Better inventory management
- Higher marketing ROI
- Faster decision-making
- Competitive advantage through insights
- Stakeholder transparency and reporting

---

## Layout Structure

### Overall Layout
```
┌─────────────────────────────────────────────────────────────────────┐
│ Topbar (Navigation + User Menu)                                     │
├──────────┬──────────────────────────────────────────────────────────┤
│          │ Analytics Dashboard                                      │
│          ├──────────────────────────────────────────────────────────┤
│          │ Date Range Selector & Comparison                         │
│  Sidebar │ [Last 30 Days ▾] [Compare: Last Year ▾] [Export] [•••]   │
│          ├──────────────────────────────────────────────────────────┤
│  (260px) │ Key Metrics Cards Row (4 cards)                          │
│          │ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐    │
│  Fixed   │ │ Revenue  │ │ Orders   │ │ Customers│ │ Avg Order│    │
│  Left    │ │ $245,890 │ │ 1,234    │ │ 342      │ │ Value    │    │
│          │ │ ↑ 12.5%  │ │ ↑ 8.3%   │ │ ↑ 15.2%  │ │ $199.25  │    │
│          │ └──────────┘ └──────────┘ └──────────┘ └──────────┘    │
│          ├──────────────────────────────────────────────────────────┤
│          │ Tab Navigation                                           │
│          │ [Overview] [Customers] [Products] [Marketing] [Operations]│
│          ├──────────────────────────────────────────────────────────┤
│          │ Dashboard Content Area (Scrollable)                      │
│          │ ┌────────────────────────────────────────────────────┐  │
│          │ │ Revenue Trend Chart (Line)                         │  │
│          │ ├────────────────────────────────────────────────────┤  │
│          │ │ Sales by Category (Pie)   │ Top Products (Table)   │  │
│          │ ├────────────────────────────────────────────────────┤  │
│          │ │ Conversion Funnel (Funnel)│ Geography (Map)        │  │
│          │ └────────────────────────────────────────────────────┘  │
└──────────┴──────────────────────────────────────────────────────────┘
```

### Responsive Behavior
- **Minimum Width**: 1366px (optimized for desktop)
- **Charts**: Responsive, adapt to container width
- **Metrics Cards**: Stack 2×2 on tablets
- **Data Tables**: Horizontal scroll on smaller screens

---

## Date Range Selector & Comparison

### Date Controls
```
┌───────────────────────────────────────────────────────────────────┐
│ Date Range: [Last 30 Days ▾]  Compare to: [Previous Period ▾]    │
│ Custom: [Nov 1, 2025] - [Nov 30, 2025]          [Refresh] [⚙️]   │
└───────────────────────────────────────────────────────────────────┘
```

**Date Range Presets**:
- Today
- Yesterday
- Last 7 Days
- Last 30 Days (default)
- Last 90 Days
- This Month
- Last Month
- This Quarter
- Last Quarter
- This Year
- Last Year
- Custom Range (date picker)

**Comparison Options**:
- Previous Period (same duration before)
- Last Year (same dates last year)
- No Comparison
- Custom Period (date picker)

**Controls**:
- **Refresh Button**: Manually refresh data
- **Settings ⚙️**: Configure auto-refresh (off, 1 min, 5 min, 15 min)
- **Apply Button**: Apply custom date range

**Date Format**: "Nov 1 - Nov 30, 2025"
**Comparison Display**: Shows percentage change vs comparison period

---

## Key Metrics Cards

### Metrics Row
```
┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ Revenue      │ │ Orders       │ │ New          │ │ Avg Order    │
│              │ │              │ │ Customers    │ │ Value        │
│ $245,890     │ │ 1,234        │ │ 342          │ │ $199.25      │
│ ↑ 12.5%      │ │ ↑ 8.3%       │ │ ↑ 15.2%      │ │ ↓ 3.8%       │
│ vs prev      │ │ vs prev      │ │ vs prev      │ │ vs prev      │
│              │ │              │ │              │ │              │
│ [Sparkline]  │ │ [Sparkline]  │ │ [Sparkline]  │ │ [Sparkline]  │
└──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘
```

### Card Components

**Each Card Contains**:
1. **Label**: Metric name (14px, gray)
2. **Value**: Primary number (32px, bold, black)
3. **Trend**: Percentage change (18px, green/red)
   - ↑ Green: Positive change
   - ↓ Red: Negative change
   - → Gray: No change
4. **Context**: "vs prev" or comparison period
5. **Sparkline**: Mini line chart (last 7-30 days)

**Card 1: Total Revenue**
- Sum of all order revenue in period
- Format: Currency with 2 decimals
- Sparkline: Daily revenue trend

**Card 2: Total Orders**
- Count of orders placed
- Format: Integer with comma separators
- Sparkline: Daily order count

**Card 3: New Customers**
- Count of customers who created accounts
- Format: Integer
- Sparkline: Daily new customer count

**Card 4: Average Order Value (AOV)**
- Calculation: Total Revenue / Total Orders
- Format: Currency
- Sparkline: Daily AOV trend

**Interaction**:
- Click card to filter entire dashboard to that metric
- Hover to see exact numbers in tooltip

---

## Tab Navigation

### Tabs Layout
```
┌─────────────────────────────────────────────────────────────────┐
│ [Overview] [Customers] [Products] [Marketing] [Operations]     │
└─────────────────────────────────────────────────────────────────┘
```

**Tab Definitions**:
1. **Overview**: High-level business metrics (default)
2. **Customers**: Customer acquisition, retention, segmentation, LTV
3. **Products**: Product performance, inventory, margins
4. **Marketing**: Campaign ROI, conversion, attribution
5. **Operations**: Fulfillment, shipping, returns

**Tab State**: Persisted in URL (`?tab=customers`)

---

## Tab 1: Overview

### Revenue Trend Chart

```
┌───────────────────────────────────────────────────────────────────┐
│ Revenue Trend                                    [Day▾] [Week] [Month]│
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│ $30K│                                                     •       │
│     │                                             •               │
│ $25K│                                     •                       │
│     │                             •                               │
│ $20K│                     •                                       │
│     │             •                                               │
│ $15K│     •                                                       │
│     │•                                                            │
│ $10K└───────────────────────────────────────────────────────────  │
│     Nov 1   Nov 5   Nov 10  Nov 15  Nov 20  Nov 25  Nov 30      │
│                                                                   │
│ Legend: ─ Current Period (Nov 2025)  - - Previous Period (Oct)  │
└───────────────────────────────────────────────────────────────────┘
```

**Chart Features**:
- **Type**: Line chart with comparison line
- **Granularity**: Day, Week, Month (toggle buttons)
- **Comparison**: Overlay previous period or last year
- **Hover**: Tooltip shows exact values and date
- **Legend**: Current period (solid) vs comparison (dashed)
- **Export**: Download as PNG, SVG, or CSV

**Data Points**:
- X-Axis: Time (dates)
- Y-Axis: Revenue (currency)
- Auto-scale based on data range

---

### Sales Performance Grid

**Two-Column Layout**:
```
┌────────────────────────────────┐ ┌────────────────────────────────┐
│ Sales by Category              │ │ Sales by Channel               │
│ ──────────────────────────────│ │ ──────────────────────────────│
│ [Doughnut Chart]               │ │ [Bar Chart]                    │
│                                │ │                                │
│ Coffee & Beans: 45% ($110K)    │ │ Online: $180K (73%)            │
│ Equipment: 30% ($74K)          │ │ In-Store: $55K (22%)           │
│ Accessories: 15% ($37K)        │ │ Mobile App: $10K (5%)          │
│ Tea: 10% ($24K)                │ │                                │
│                                │ │                                │
│ [View Details]                 │ │ [View Details]                 │
└────────────────────────────────┘ └────────────────────────────────┘
```

**Sales by Category**:
- **Chart Type**: Doughnut (pie with hole)
- **Data**: Revenue by product category
- **Colors**: Distinct colors per category
- **Labels**: Category name, percentage, amount
- **Interaction**: Click segment to drill down

**Sales by Channel**:
- **Chart Type**: Horizontal bar
- **Data**: Revenue by sales channel
- **Channels**: Online, In-Store, Mobile App, Phone, Partner
- **Bars**: Color-coded, labeled with amount and percentage
- **Interaction**: Click bar to filter

---

### Top Products Table

```
┌───────────────────────────────────────────────────────────────────┐
│ Top 10 Products by Revenue                          [View All →] │
├───────────────────────────────────────────────────────────────────┤
│ Rank│ Product              │ Revenue   │ Units  │ Avg Price│ %   │
│─────────────────────────────────────────────────────────────────│
│ 1   │ [Img] Ethiopia Yirg. │ $18,450   │ 615    │ $30.00   │ 7.5%│
│ 2   │ [Img] Espresso Mach. │ $15,980   │ 40     │ $399.50  │ 6.5%│
│ 3   │ [Img] French Press   │ $12,600   │ 420    │ $30.00   │ 5.1%│
│ 4   │ [Img] Colombia Supr. │ $11,200   │ 400    │ $28.00   │ 4.6%│
│ 5   │ [Img] Coffee Grinder │ $9,900    │ 110    │ $90.00   │ 4.0%│
│ ...                                                               │
└───────────────────────────────────────────────────────────────────┘
```

**Columns**:
1. **Rank**: Position (1-10)
2. **Product**: Thumbnail + name (link to product)
3. **Revenue**: Total revenue from this product
4. **Units Sold**: Quantity sold
5. **Avg Price**: Average selling price (with discounts)
6. **% of Total**: Percentage of total revenue

**Features**:
- Click product name to view product detail
- Sortable columns (click header)
- View All link to see complete product report

---

### Conversion Funnel

```
┌───────────────────────────────────────────────────────────────────┐
│ Conversion Funnel                               Overall Rate: 2.4%│
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│ Sessions                          10,000  ┌──────────────────┐   │
│                                           │ 100%             │   │
│                                           └──────────────────┘   │
│                                                  ↓                │
│ Product Views                      5,200  ┌──────────────┐       │
│                                  (52.0%)  │ 52%          │       │
│                                           └──────────────┘       │
│                                                  ↓                │
│ Add to Cart                        1,800  ┌──────────┐           │
│                                  (18.0%)  │ 18%      │           │
│                                           └──────────┘           │
│                                                  ↓                │
│ Checkout Started                     480  ┌─────┐                │
│                                   (4.8%)  │ 4.8%│                │
│                                           └─────┘                │
│                                                  ↓                │
│ Orders Completed                     240  ┌───┐                  │
│                                   (2.4%)  │2.4│                  │
│                                           └───┘                  │
│                                                                   │
│ Biggest Drop-off: Add to Cart → Checkout (73% drop)             │
│ [View Cart Abandonment Analysis]                                 │
└───────────────────────────────────────────────────────────────────┘
```

**Funnel Stages**:
1. **Sessions**: Total site visits
2. **Product Views**: Users who viewed product pages
3. **Add to Cart**: Users who added items to cart
4. **Checkout Started**: Users who initiated checkout
5. **Orders Completed**: Successful purchases

**Metrics per Stage**:
- Absolute count
- Percentage of total sessions
- Visual bar (width = percentage)

**Drop-off Analysis**:
- Highlights biggest conversion loss
- Link to detailed cart abandonment report

---

### Geographic Sales Map

```
┌───────────────────────────────────────────────────────────────────┐
│ Sales by Geography                             [US Map] [World Map]│
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│              [Interactive Choropleth Map of US]                   │
│                                                                   │
│   Legend: Light Blue ───────────── Dark Blue                     │
│           $0        $50K    $100K    $150K    $200K               │
│                                                                   │
│   Top States:                                                     │
│   1. California:   $58,920 (24%)                                 │
│   2. New York:     $42,150 (17%)                                 │
│   3. Texas:        $31,480 (13%)                                 │
│   4. Florida:      $22,340 (9%)                                  │
│   5. Illinois:     $18,750 (8%)                                  │
│                                                                   │
│   [View Full Report →]                                            │
└───────────────────────────────────────────────────────────────────┘
```

**Map Features**:
- **Type**: Choropleth (heat map by region)
- **Color Scale**: Gradient (light to dark based on revenue)
- **Hover**: Tooltip shows state/country, revenue, orders
- **Click**: Drill down to city-level data
- **Toggle**: US Map / World Map

**Top Locations List**:
- Top 5 states/countries by revenue
- Amount and percentage of total

---

## Tab 2: Customers

### Customer Acquisition Chart

```
┌───────────────────────────────────────────────────────────────────┐
│ Customer Acquisition Over Time               [New] [Returning]    │
├───────────────────────────────────────────────────────────────────┤
│ 500│                                                               │
│    │     ███                                                       │
│ 400│    █████                                                      │
│    │   ███████                                            ███      │
│ 300│  █████████        ███                              █████     │
│    │ ███████████      █████                            ███████    │
│ 200│ █████████████    ███████                  ███    █████████   │
│    │ █████████████████████████        ███     █████  ███████████  │
│ 100│ ███████████████████████████     █████   ███████████████████  │
│    │ █████████████████████████████  ███████████████████████████   │
│   0└─────────────────────────────────────────────────────────────  │
│     Nov 1    Nov 8    Nov 15   Nov 22   Nov 29                   │
│                                                                   │
│ Legend: █ New Customers  █ Returning Customers                   │
└───────────────────────────────────────────────────────────────────┘
```

**Chart Type**: Stacked area chart
**Segments**: New vs Returning customers
**Colors**: Blue (new), Green (returning)
**Data**: Customer count by day/week/month

---

### Customer Cohort Analysis

```
┌───────────────────────────────────────────────────────────────────┐
│ Cohort Retention Analysis (Monthly)                              │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│ Cohort    │ Month 0│ Month 1│ Month 2│ Month 3│ Month 6│ Month12│
│───────────────────────────────────────────────────────────────────│
│ Jan 2025  │ 100%   │ 42%    │ 35%    │ 28%    │ 18%    │ 12%    │
│ Feb 2025  │ 100%   │ 45%    │ 38%    │ 30%    │ 20%    │ -      │
│ Mar 2025  │ 100%   │ 48%    │ 40%    │ 32%    │ -      │ -      │
│ Apr 2025  │ 100%   │ 50%    │ 42%    │ -      │ -      │ -      │
│ May 2025  │ 100%   │ 52%    │ -      │ -      │ -      │ -      │
│ Jun 2025  │ 100%   │ -      │ -      │ -      │ -      │ -      │
│                                                                   │
│ Color Scale: 0% ──── Red ──── Orange ──── Green ──── 100%        │
└───────────────────────────────────────────────────────────────────┘
```

**Cohort Definition**: Customers grouped by first purchase month
**Retention**: Percentage who made 2nd, 3rd, etc. purchase
**Heat Map**: Color-coded cells (red=low, green=high retention)
**Use**: Identify trends in customer retention over time

---

### Customer Lifetime Value (LTV)

```
┌───────────────────────────────────────────────────────────────────┐
│ Customer Lifetime Value Analysis                                 │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│ Average LTV: $1,245.00     Median LTV: $890.00                   │
│                                                                   │
│ LTV Distribution:                                                 │
│ [Histogram Chart]                                                 │
│  500│  ███                                                        │
│     │  ███                                                        │
│  400│  ███                                                        │
│     │  ███  ███                                                   │
│  300│  ███  ███  ███                                              │
│     │  ███  ███  ███                                              │
│  200│  ███  ███  ███  ███                                         │
│     │  ███  ███  ███  ███  ██                                     │
│  100│  ███  ███  ███  ███  ██  █                                 │
│     │  ███  ███  ███  ███  ██  █  █                              │
│    0└──────────────────────────────────────────────────────────   │
│       <$100 $250 $500 $1K $2K $5K $10K+                          │
│                                                                   │
│ Top 10% LTV: $5,420 avg  |  Bottom 10% LTV: $45 avg              │
│                                                                   │
│ LTV by Segment:                                                   │
│ • VIP Customers:      $8,540 avg (Top 5%)                        │
│ • Frequent Buyers:    $2,340 avg                                 │
│ • One-Time Buyers:    $185 avg                                   │
└───────────────────────────────────────────────────────────────────┘
```

**LTV Calculation**: Sum of all revenue from a customer
**Distribution**: Histogram showing frequency of LTV ranges
**Segments**: Average LTV by customer segment

---

### Customer Segmentation

```
┌───────────────────────────────────────────────────────────────────┐
│ Customer Segments (RFM Analysis)                                  │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│ Segment              │ Customers │ Revenue    │ Avg LTV  │ %     │
│───────────────────────────────────────────────────────────────────│
│ 🏆 Champions         │ 342       │ $125,680   │ $367.48  │ 51%   │
│ (RFM: 555-545)       │ (18%)     │            │          │       │
│                                                                   │
│ 💚 Loyal Customers   │ 480       │ $89,540    │ $186.54  │ 36%   │
│ (RFM: X5X)           │ (25%)     │            │          │       │
│                                                                   │
│ ⚠️ At Risk           │ 215       │ $12,450    │ $57.91   │ 5%    │
│ (RFM: 2XX)           │ (11%)     │            │          │       │
│                                                                   │
│ 🆕 New Customers     │ 560       │ $18,220    │ $32.54   │ 7%    │
│ (First purchase)     │ (30%)     │            │          │       │
│                                                                   │
│ 💔 Lost              │ 305       │ $0         │ $0       │ 0%    │
│ (RFM: 1XX, >6mo)     │ (16%)     │            │          │       │
│                                                                   │
│ [View Segment Details] [Create Campaign]                         │
└───────────────────────────────────────────────────────────────────┘
```

**RFM Segmentation**:
- **R (Recency)**: How recently did they purchase?
- **F (Frequency)**: How often do they purchase?
- **M (Monetary)**: How much do they spend?

**Segments**:
- **Champions** (RFM: 555-545): Best customers
- **Loyal Customers**: Frequent buyers
- **At Risk**: Haven't purchased recently
- **New Customers**: First-time buyers
- **Lost**: No purchase in 6+ months

**Actions**:
- View segment details
- Create targeted marketing campaign

---

## Tab 3: Products

### Product Performance Table

```
┌───────────────────────────────────────────────────────────────────┐
│ Product Performance                  [Sort: Revenue ▾] [Export]   │
├───────────────────────────────────────────────────────────────────┤
│ Product      │Revenue │Units│ Views│ Conv%│ Returns│ Margin│Trend│
│─────────────────────────────────────────────────────────────────│
│ [Img] Ethiop.│$18,450 │ 615 │8,420 │ 7.3% │ 2.1%   │ 45%   │ ↑   │
│ Yirgacheffe  │        │     │      │      │        │       │     │
│─────────────────────────────────────────────────────────────────│
│ [Img] Espress│$15,980 │  40 │1,240 │ 3.2% │ 5.0%   │ 35%   │ →   │
│ Machine Pro  │        │     │      │      │        │       │     │
│─────────────────────────────────────────────────────────────────│
│ [Img] French │$12,600 │ 420 │5,680 │ 7.4% │ 1.8%   │ 50%   │ ↑   │
│ Press Deluxe │        │     │      │      │        │       │     │
│─────────────────────────────────────────────────────────────────│
│ ...                                                               │
└───────────────────────────────────────────────────────────────────┘
```

**Columns**:
1. **Product**: Image + name
2. **Revenue**: Total sales revenue
3. **Units**: Quantity sold
4. **Views**: Product page views
5. **Conv%**: Conversion rate (orders/views)
6. **Returns**: Return rate
7. **Margin**: Profit margin %
8. **Trend**: Sales trend (↑ up, ↓ down, → flat)

**Sorting**: Click column header to sort
**Export**: Download as CSV or Excel

---

### Inventory Turnover

```
┌───────────────────────────────────────────────────────────────────┐
│ Inventory Turnover Ratio                        Average: 6.2x/yr │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│ Fast Movers (Turnover > 10x/year):                               │
│ • Coffee Filters:        24.5x/yr  (Restock weekly)              │
│ • Ethiopia Yirgacheffe:  18.2x/yr                                │
│ • French Press:          12.8x/yr                                │
│                                                                   │
│ Slow Movers (Turnover < 2x/year):                                │
│ • Espresso Machine Deluxe: 1.2x/yr  (Consider discount)          │
│ • Specialty Tea Set:       0.8x/yr  (⚠️ Overstock)               │
│ • Vintage Grinder:         0.5x/yr  (⚠️ Dead stock)              │
│                                                                   │
│ [View Full Inventory Report]                                     │
└───────────────────────────────────────────────────────────────────┘
```

**Turnover Calculation**: (Cost of Goods Sold / Average Inventory)
**Fast Movers**: High demand, frequent restocking
**Slow Movers**: Low demand, risk of overstock
**Recommendations**: Discount, bundle, or discontinue

---

### Product Margin Analysis

```
┌───────────────────────────────────────────────────────────────────┐
│ Margin by Category                          Avg Margin: 42.3%    │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│ [Bar Chart]                                                       │
│                                                                   │
│ Coffee & Beans:     45% ████████████████████████                  │
│ French Presses:     50% ███████████████████████████               │
│ Grinders:           38% ████████████████████                      │
│ Espresso Machines:  35% ██████████████████                        │
│ Accessories:        55% ███████████████████████████████           │
│ Tea:                40% ████████████████████                      │
│                                                                   │
│ Top Margin Products:                                              │
│ 1. Coffee Filters:    65% margin, $8.99 sell, $3.15 cost         │
│ 2. Tamper:            62% margin, $25.00 sell, $9.50 cost        │
│ 3. Milk Frother:      58% margin, $39.99 sell, $16.80 cost       │
│                                                                   │
│ Low Margin Products (< 20%):                                      │
│ • Premium Espresso Machine: 15% (High price sensitivity)         │
│ • Commercial Grinder:       12% (Competitive market)             │
│                                                                   │
│ [View Pricing Recommendations]                                    │
└───────────────────────────────────────────────────────────────────┘
```

**Margin Calculation**: ((Sell Price - Cost) / Sell Price) × 100%
**Analysis**: Identify high/low margin products
**Recommendations**: Pricing adjustments, bundle opportunities

---

## Tab 4: Marketing

### Campaign Performance

```
┌───────────────────────────────────────────────────────────────────┐
│ Marketing Campaign Performance                                   │
├───────────────────────────────────────────────────────────────────┤
│ Campaign     │ Spend   │Revenue │ ROI    │ Conv%│ CPA   │ Status │
│─────────────────────────────────────────────────────────────────│
│ Black Friday │ $8,500  │$42,680 │ 402%   │ 8.2% │$12.40 │ Active │
│ Email: Nov   │ $2,200  │$18,450 │ 739%   │ 5.4% │$8.20  │ Active │
│ Google Ads   │ $12,000 │$32,580 │ 172%   │ 2.8% │$45.60 │ Active │
│ Facebook Ads │ $5,400  │$15,240 │ 182%   │ 3.1% │$38.90 │ Paused │
│ Influencer   │ $3,000  │$8,920  │ 197%   │ 4.2% │$25.30 │ Active │
│─────────────────────────────────────────────────────────────────│
│ Total        │ $31,100 │$117,870│ 279%   │ 4.5% │$22.40 │        │
└───────────────────────────────────────────────────────────────────┘
```

**Columns**:
1. **Campaign**: Campaign name
2. **Spend**: Marketing spend
3. **Revenue**: Revenue attributed to campaign
4. **ROI**: Return on Investment ((Revenue - Spend) / Spend)
5. **Conv%**: Conversion rate
6. **CPA**: Cost Per Acquisition (Spend / Conversions)
7. **Status**: Active, Paused, Completed

**Best Performing**: Email (739% ROI)
**Needs Attention**: Google Ads (lowest ROI)

---

### Attribution Model

```
┌───────────────────────────────────────────────────────────────────┐
│ Marketing Attribution                 Model: [Last Click ▾]      │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│ Channel          │ Last Click│ First Click│ Linear │ Time Decay │
│───────────────────────────────────────────────────────────────────│
│ Organic Search   │ $52,340   │ $68,920    │$58,450 │ $55,680    │
│ Paid Search      │ $32,580   │ $24,150    │$28,920 │ $30,240    │
│ Email Marketing  │ $18,450   │ $12,680    │$15,890 │ $17,120    │
│ Social Media     │ $15,240   │ $22,340    │$18,560 │ $16,890    │
│ Direct          │ $12,450   │ $8,420     │$10,680 │ $11,240    │
│ Referral        │ $8,920    │ $6,580     │$7,890  │ $8,340     │
│───────────────────────────────────────────────────────────────────│
│ Total           │ $139,980  │ $143,090   │$140,390│ $139,510   │
└───────────────────────────────────────────────────────────────────┘
```

**Attribution Models**:
- **Last Click**: 100% credit to last touchpoint
- **First Click**: 100% credit to first touchpoint
- **Linear**: Equal credit to all touchpoints
- **Time Decay**: More credit to recent touchpoints

**Use**: Understand which channels drive revenue

---

### Cart Abandonment Analysis

```
┌───────────────────────────────────────────────────────────────────┐
│ Cart Abandonment                       Rate: 68.5% (Industry: 70%)│
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│ Abandonment Reasons (from surveys):                               │
│ 1. High shipping costs:          35% ████████████████            │
│ 2. Just browsing:                28% ████████████                │
│ 3. Unclear return policy:        12% ██████                      │
│ 4. Payment security concerns:     10% █████                       │
│ 5. Checkout too complicated:       8% ████                        │
│ 6. Other:                          7% ███                         │
│                                                                   │
│ Abandoned Cart Value: $42,580                                     │
│ Average Cart Value: $156.23                                       │
│                                                                   │
│ Recovery Rate: 15.2% (recovered $6,472 via emails)               │
│                                                                   │
│ Recommendations:                                                  │
│ • Offer free shipping threshold                                  │
│ • Simplify checkout (fewer fields)                               │
│ • Display trust badges                                           │
│ • Automated abandonment emails                                   │
│                                                                   │
│ [View Abandoned Carts] [Configure Recovery Emails]               │
└───────────────────────────────────────────────────────────────────┘
```

**Abandonment Rate**: (Abandoned Carts / Total Carts) × 100%
**Reasons**: Top reasons customers abandon (from exit surveys)
**Recovery**: Percentage recovered through follow-up emails
**Recommendations**: Data-driven actions to reduce abandonment

---

## Tab 5: Operations

### Fulfillment Metrics

```
┌───────────────────────────────────────────────────────────────────┐
│ Order Fulfillment Performance                                     │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────┐│
│ │ Avg Time to  │ │ Same-Day     │ │ Orders On    │ │ Backorder││
│ │ Ship         │ │ Fulfillment  │ │ Hold         │ │ Rate     ││
│ │              │ │              │ │              │ │          ││
│ │ 1.2 days     │ │ 45%          │ │ 12           │ │ 2.3%     ││
│ │ ✓ On target  │ │ ↑ +5% vs prev│ │ ⚠️ Review   │ │ ✓ Low    ││
│ └──────────────┘ └──────────────┘ └──────────────┘ └──────────┘│
│                                                                   │
│ Fulfillment by Warehouse:                                         │
│ Warehouse A (NY):  650 orders, 1.1 days avg ✓                    │
│ Warehouse B (LA):  420 orders, 1.4 days avg                       │
│ Warehouse C (TX):  164 orders, 0.9 days avg ✓                    │
│                                                                   │
│ [View Detailed Fulfillment Report]                                │
└───────────────────────────────────────────────────────────────────┘
```

**Key Metrics**:
- **Avg Time to Ship**: Days from order to shipment
- **Same-Day Fulfillment**: Percentage shipped same day
- **Orders On Hold**: Count of delayed orders
- **Backorder Rate**: Percentage of backordered items

---

### Shipping Performance

```
┌───────────────────────────────────────────────────────────────────┐
│ Shipping Performance by Carrier                                  │
├───────────────────────────────────────────────────────────────────┤
│ Carrier     │ Shipments│ On-Time│ Avg Transit│ Cost  │ Issues   │
│─────────────────────────────────────────────────────────────────│
│ USPS        │ 680      │ 92.3%  │ 3.2 days   │$7.45  │ 8 (1.2%) │
│ FedEx       │ 340      │ 95.8%  │ 2.1 days   │$12.80 │ 3 (0.9%) │
│ UPS         │ 214      │ 94.1%  │ 2.5 days   │$10.20 │ 5 (2.3%) │
│─────────────────────────────────────────────────────────────────│
│ Total       │ 1,234    │ 93.5%  │ 2.8 days   │$9.15  │ 16(1.3%) │
└───────────────────────────────────────────────────────────────────┘
```

**Metrics**:
- **On-Time Delivery**: % delivered by promised date
- **Avg Transit Time**: Days from ship to delivery
- **Cost**: Average shipping cost per shipment
- **Issues**: Lost, damaged, or delayed packages

---

### Returns & Refunds

```
┌───────────────────────────────────────────────────────────────────┐
│ Returns & Refunds Analysis                  Return Rate: 3.2%    │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│ Return Reasons:                                                   │
│ 1. Wrong size/fit:        28% ████████████                        │
│ 2. Item damaged:          22% ████████                            │
│ 3. Not as described:      18% ██████                              │
│ 4. Changed mind:          15% █████                               │
│ 5. Defective:             12% ████                                │
│ 6. Other:                  5% ██                                  │
│                                                                   │
│ Products with Highest Return Rate:                                │
│ • Espresso Machine Deluxe: 12.5% (Quality issues)                │
│ • Ceramic Mugs Set:        8.2% (Breakage in shipping)           │
│ • Coffee Scale:            6.1% (Calibration problems)            │
│                                                                   │
│ Returns Impact:                                                   │
│ Revenue Impact: -$7,845 (3.2% of sales)                           │
│ Processing Cost: $1,240                                           │
│ Restocking: 85% resaleable                                        │
│                                                                   │
│ [View Return Details] [Product Quality Report]                   │
└───────────────────────────────────────────────────────────────────┘
```

**Return Rate**: (Returns / Total Orders) × 100%
**Return Reasons**: Why customers return
**Problem Products**: Items with unusually high return rates
**Cost Impact**: Revenue lost + processing costs

---

## Export & Reporting

### Report Export Modal

```
┌─────────────────────────────────────────────────────────────────┐
│ Export Report                                           [×]     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Report Type:                                                    │
│ ● Current View (Overview Dashboard)                            │
│ ○ Custom Report                                                 │
│                                                                 │
│ Date Range:                                                     │
│ [Nov 1 - Nov 30, 2025]                                          │
│                                                                 │
│ Include:                                                        │
│ ☑ Key Metrics Summary                                           │
│ ☑ Revenue Trend Chart                                           │
│ ☑ Sales by Category                                             │
│ ☑ Top Products Table                                            │
│ ☑ Customer Data                                                 │
│ ☐ Detailed Transaction List                                     │
│                                                                 │
│ Format:                                                         │
│ ○ PDF (formatted report)                                        │
│ ● Excel (with raw data)                                         │
│ ○ CSV (data only)                                               │
│                                                                 │
│ ☐ Schedule recurring export                                     │
│   Frequency: [Weekly ▾] on [Monday ▾]                           │
│   Send to: [admin@vaztechs.com            ]                     │
│                                                                 │
│                                    [Cancel] [Export Report]     │
└─────────────────────────────────────────────────────────────────┘
```

**Export Options**:
- **Current View**: Export what's currently shown
- **Custom Report**: Select specific sections/data
- **Date Range**: Choose period
- **Format**: PDF, Excel, CSV
- **Schedule**: Automated recurring exports

---

## Dashboard Customization

### Customize Dashboard Modal

```
┌─────────────────────────────────────────────────────────────────┐
│ Customize Dashboard                                     [×]     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Key Metrics (Select 4):                                         │
│ ☑ Revenue                   ☑ Orders                           │
│ ☑ New Customers             ☑ Avg Order Value                  │
│ ☐ Returning Customers       ☐ Conversion Rate                  │
│ ☐ Cart Abandonment Rate     ☐ Customer LTV                     │
│                                                                 │
│ Widgets (Drag to reorder):                                      │
│ ⋮⋮ Revenue Trend Chart                                         │
│ ⋮⋮ Sales by Category                                           │
│ ⋮⋮ Top Products                                                 │
│ ⋮⋮ Conversion Funnel                                            │
│ ⋮⋮ Geographic Sales                                             │
│                                                                 │
│ Available Widgets:                                              │
│ [+ Customer Cohorts]  [+ Inventory Alerts]                     │
│ [+ Campaign ROI]      [+ Shipping Performance]                 │
│                                                                 │
│ Default Date Range:                                             │
│ [Last 30 Days                                          ▾]      │
│                                                                 │
│ ☐ Save as default for all users                                │
│                                                                 │
│                           [Reset to Default] [Save Changes]     │
└─────────────────────────────────────────────────────────────────┘
```

**Customization Options**:
- Select which metrics to show (4 max)
- Reorder widgets via drag-and-drop
- Add/remove widgets
- Set default date range
- Save personal or global settings

---

## Alerts & Notifications

### Alert Configuration

```
┌─────────────────────────────────────────────────────────────────┐
│ Configure Alerts                                        [×]     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Alert Conditions:                                               │
│                                                                 │
│ ☑ Daily revenue drops below $5,000                              │
│   Notify: admin@vaztechs.com                                    │
│                                                                 │
│ ☑ Cart abandonment rate exceeds 75%                             │
│   Notify: marketing@vaztechs.com                                │
│                                                                 │
│ ☑ Product out of stock (top 10 sellers)                         │
│   Notify: inventory@vaztechs.com                                │
│                                                                 │
│ ☐ Customer LTV drops 20% vs previous period                     │
│   Notify: [Select user ▾]                                       │
│                                                                 │
│ [+ Add Alert]                                                   │
│                                                                 │
│ Notification Method:                                            │
│ ☑ Email                                                         │
│ ☐ SMS                                                           │
│ ☐ Slack                                                         │
│                                                                 │
│                                         [Cancel] [Save Alerts]  │
└─────────────────────────────────────────────────────────────────┘
```

**Alert Types**:
- Metric thresholds (revenue, orders, etc.)
- Performance warnings (conversion, abandonment)
- Operational issues (out of stock, fulfillment delays)
- Custom conditions

**Notification Channels**:
- Email
- SMS
- Slack/Teams integration
- In-app notifications

---

## Component Specifications

### Charts
- **Library**: Chart.js or Recharts
- **Colors**: Consistent palette (blue, green, orange, red)
- **Responsive**: Auto-resize to container
- **Interactive**: Hover tooltips, click to drill down
- **Export**: Download as PNG, SVG, CSV

### Metrics Cards
- **Size**: 250px × 150px
- **Font**: Value 32px bold, Label 14px gray
- **Trend**: 18px with icon (↑↓→)
- **Sparkline**: 50px height mini chart
- **Hover**: Tooltip with details

### Data Tables
- **Row Height**: 48px
- **Font**: 14px body, 12px secondary
- **Sortable**: Click header to sort
- **Pagination**: 25 rows per page
- **Export**: CSV, Excel

---

## Validation Rules

### Date Range
- Start date must be before end date
- Max range: 2 years
- Custom range: Date picker with validation

### Report Export
- At least one section must be selected
- Email required for scheduled reports
- Valid email format

---

## Accessibility Requirements

### WCAG 2.1 Level AA Compliance

**Keyboard Navigation**:
- Tab through all interactive elements
- Arrow keys for chart data points
- Enter to activate buttons

**Screen Reader Support**:
- Chart data announced
- Table headers and data associated
- Metrics announced with context
- Trend changes announced

**Visual Accessibility**:
- Color contrast 4.5:1 minimum
- Charts use patterns in addition to color
- Focus indicators visible
- Text scalable to 200%

---

## Performance Requirements

### Load Time Targets
- **Initial Page Load**: <3 seconds
- **Chart Render**: <1 second
- **Data Refresh**: <2 seconds
- **Tab Switch**: <500ms
- **Export Generation**: <10 seconds (10,000 rows)

### Optimization
- Lazy load charts (render on scroll)
- Cache data for 5 minutes
- Paginate large data tables
- Use web workers for heavy calculations
- Compress exported files

---

## Technical Specifications

### API Endpoints (Examples)

**Get Dashboard Data**:
```
GET /api/admin/analytics/dashboard?from=2025-11-01&to=2025-11-30
Response: {
  metrics: {
    revenue: {value: 245890, change: 12.5},
    orders: {value: 1234, change: 8.3},
    ...
  },
  charts: {
    revenue_trend: [...],
    sales_by_category: [...],
    ...
  }
}
```

**Export Report**:
```
POST /api/admin/analytics/export
Body: {
  type: "overview",
  from: "2025-11-01",
  to: "2025-11-30",
  format: "excel",
  sections: ["metrics", "charts", "tables"]
}
Response: { download_url: "..." }
```

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial comprehensive screen design |

---

## Related Screens

- **ADMIN-DASH-001**: Dashboard (Overview metrics)
- **ADMIN-CUST-002**: Customer Detail (Customer analytics)
- **ADMIN-PROD-001**: Products List (Product performance)
- **ADMIN-ORD-001**: Orders List (Order data)

---

## Summary

The **Analytics Dashboard** screen (ADMIN-ANA-001) provides comprehensive business intelligence for data-driven decision making.

**Key Features**:
- **5 Comprehensive Tabs**: Overview, Customers, Products, Marketing, Operations
- **Real-Time Metrics**: Revenue, orders, customers, AOV
- **Interactive Charts**: Line, pie, bar, funnel, map visualizations
- **Customer Analytics**: Acquisition, cohorts, LTV, RFM segmentation
- **Product Insights**: Performance, turnover, margins
- **Marketing ROI**: Campaign performance, attribution, abandonment
- **Operational Metrics**: Fulfillment, shipping, returns
- **Customizable**: Choose metrics, reorder widgets
- **Export & Scheduling**: PDF, Excel, CSV with recurring reports
- **Alerts**: Configurable notifications for key conditions

**Design Specifications**:
- ~45 pages of detailed specifications
- 5 tabs with 30+ visualizations and reports
- Fully customizable dashboard
- Date range comparison and forecasting
- Complete export and scheduling capabilities
- WCAG 2.1 AA accessibility compliant
- Very High complexity, estimated 8-12 hours design time

This screen is essential for executives, analysts, and managers to monitor performance, identify trends, and make data-backed decisions to grow the business.