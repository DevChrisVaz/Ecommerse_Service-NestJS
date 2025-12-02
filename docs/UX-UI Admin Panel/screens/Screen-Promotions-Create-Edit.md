# Admin Panel Screen: Promotions Create/Edit

## Screen Information
- **Screen ID**: ADMIN-PROMO-002
- **Screen Name**: Promotions Create/Edit Form
- **Related Use Case**: UC-010 (Apply Promo Code)
- **User Role**: Administrator, Marketing Manager
- **Access Level**: Requires promotion management permissions
- **Navigation Path**: Dashboard → Marketing → Promotions → Add New Promotion (or Edit Promotion)

---

## Screen Purpose

Comprehensive form for creating and editing promotional campaigns including:
- All promotion types (Percentage, Fixed Amount, BOGO, Free Shipping, Automatic)
- Usage restrictions and eligibility rules
- Scheduling and time-based activation
- Stacking and combination rules
- Customer segment targeting
- Performance tracking setup

---

## Screen Layout

### Overall Structure
```
┌──────────────────────────────────────────────────────────────────┐
│ Sidebar  │  Header Bar                                           │
│ (260px)  ├───────────────────────────────────────────────────────┤
│          │  [← Back] Create Promotion            [Preview] [Save]│
│          │                                                        │
│          │  ┌─────────────────────────┐ ┌───────────────────────┐│
│          │  │                         │ │                       ││
│          │  │  Main Content Area      │ │  Sidebar (Summary)    ││
│          │  │  (Form Sections)        │ │                       ││
│          │  │                         │ │  • Status             ││
│          │  │  • Basic Info           │ │  • Performance        ││
│          │  │  • Discount Type        │ │  • Schedule           ││
│          │  │  • Conditions           │ │  • Preview            ││
│          │  │  • Usage Limits         │ │                       ││
│          │  │  • Customer Eligibility │ │                       ││
│          │  │  • Scheduling           │ │                       ││
│          │  │  • Stacking Rules       │ │                       ││
│          │  │  • Marketing Display    │ │                       ││
│          │  │                         │ │                       ││
│          │  └─────────────────────────┘ └───────────────────────┘│
│          │                                                        │
│          │  ┌──────────────────────────────────────────────────┐ │
│          │  │ [Cancel]                  [Save Draft] [Activate] │ │
│          │  └──────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
```

**Layout Specifications**:
- **Main Content**: 65% width (max 900px)
- **Right Sidebar**: 35% width (max 400px)
- Gap: 24px
- Padding: 24px
- Background: #F8FAFC

---

## Top Action Bar

**Specifications**:
- Position: Sticky top (below header)
- Background: White
- Border bottom: 1px solid #E2E8F0
- Padding: 16px 24px
- Z-index: 100

**Left Section**:
```
[← Back] Create Promotion
```
- **Back Button**: Return to promotions list
- **Title**: "Create Promotion" or "Edit: [Promotion Name]"
- Font size: 20px, weight 600

**Right Section**:
```
[Auto-saved]  [Preview] [Save Draft] [Activate]
```
- **Auto-save Indicator**: "Auto-saved at 2:34 PM"
- **Preview Button**: Shows customer view
- **Save Draft**: Save without activating
- **Activate Button**: Primary action (blue)

---

## Main Content Area - Form Sections

### Section 1: Basic Information

```
┌─── Basic Information ──────────────────────────────────┐
│                                                        │
│ Promotion Name *                                       │
│ ┌────────────────────────────────────────────────────┐│
│ │ Black Friday 2024 - 25% Off Everything             ││
│ └────────────────────────────────────────────────────┘│
│ Customer-facing name shown during checkout             │
│                                                        │
│ Internal Name (Optional)                               │
│ ┌────────────────────────────────────────────────────┐│
│ │ BF2024-AllProducts-Q4                               ││
│ └────────────────────────────────────────────────────┘│
│ For admin reference only, not shown to customers       │
│                                                        │
│ Description                                            │
│ ┌────────────────────────────────────────────────────┐│
│ │ Get 25% off your entire purchase during our        ││
│ │ Black Friday sale. Valid on all products.          ││
│ └────────────────────────────────────────────────────┘│
│ Optional: Shown on promotions page and emails          │
│                                                        │
│ Promotion Type *                                       │
│ ○ Discount Code (customer enters code)                │
│ ○ Automatic Promotion (applies automatically)         │
│                                                        │
└────────────────────────────────────────────────────────┘
```

**Field Specifications**:

**Promotion Name**:
- Required field
- Max length: 100 characters
- Shown to customers at checkout
- Clear, descriptive name

**Internal Name**:
- Optional
- Naming convention suggestions
- Admin-only reference

**Description**:
- Textarea, max 500 characters
- Rich text optional
- Used for marketing displays

**Promotion Type**:
- Radio buttons
- Changes available options below
- Cannot change after creation

---

### Section 2: Discount Configuration

**For Discount Code Type**:
```
┌─── Discount Code Settings ─────────────────────────────┐
│                                                        │
│ Promo Code *                                           │
│ ┌────────────────────────────────────┐                 │
│ │ BLACKFRIDAY2024                    │ [Generate]     │
│ └────────────────────────────────────┘                 │
│ ☑ Case-insensitive                                     │
│ Preview: yourstore.com/?code=BLACKFRIDAY2024           │
│                                                        │
│ ⚠ This code is already in use. Choose another.        │
│ ✓ This code is available.                              │
│                                                        │
└────────────────────────────────────────────────────────┘

┌─── Discount Type & Value ──────────────────────────────┐
│                                                        │
│ Discount Type *                                        │
│ ○ Percentage Off                                       │
│ ○ Fixed Amount Off                                     │
│ ○ Buy X Get Y (BOGO)                                   │
│ ○ Free Shipping                                        │
│                                                        │
│ [For Percentage Off selected:]                         │
│                                                        │
│ Discount Value *                                       │
│ ┌──────┐                                               │
│ │  25  │ %  Off                                        │
│ └──────┘                                               │
│                                                        │
│ Maximum Discount Amount (Optional)                     │
│ $ ┌──────┐  Cap maximum savings per order              │
│   │ 100  │  Example: 25% off, max $100 discount        │
│   └──────┘                                             │
│                                                        │
└────────────────────────────────────────────────────────┘
```

**For Fixed Amount**:
```
┌─── Fixed Amount Discount ──────────────────────────────┐
│                                                        │
│ Discount Amount *                                      │
│ $ ┌──────┐  Off                                        │
│   │ 20   │                                             │
│   └──────┘                                             │
│                                                        │
│ Multi-Currency Handling                                │
│ ○ Convert to local currency (automatic)               │
│ ○ Set specific amounts per currency                   │
│                                                        │
│ [For specific amounts:]                                │
│ USD: $ [20.00]                                         │
│ EUR: € [18.00]                                         │
│ GBP: £ [16.00]                                         │
│ [+ Add Currency]                                       │
│                                                        │
└────────────────────────────────────────────────────────┘
```

**For BOGO (Buy X Get Y)**:
```
┌─── Buy X Get Y Configuration ──────────────────────────┐
│                                                        │
│ Customer Purchase Requirements                         │
│ Buy at least ┌───┐ item(s)                             │
│              │ 2 │                                     │
│              └───┘                                     │
│                                                        │
│ From Product Selection                                 │
│ ○ Any products in cart                                │
│ ○ Specific products      [Select Products...]         │
│ ○ Specific categories    [Select Categories...]       │
│                                                        │
│ Qualifying Products (2 selected):                      │
│ • Premium Coffee Beans - Dark Roast                    │
│ • Premium Coffee Beans - Medium Roast                  │
│ [Edit Selection]                                       │
│                                                        │
│ Customer Receives                                      │
│ Get ┌───┐ item(s)  at  ┌────┐ %  off                  │
│     │ 1 │              │ 50 │                          │
│     └───┘              └────┘                          │
│                                                        │
│ ○ Same products as qualifying items (default)         │
│ ○ Different products     [Select Products...]         │
│                                                        │
│ Free/Discounted Products:                              │
│ • Same as qualifying products                          │
│                                                        │
│ Allocation Method                                      │
│ ○ Cheapest item(s) discounted                         │
│ ○ Most expensive item(s) discounted                   │
│ ○ Customer choice                                     │
│                                                        │
│ Example Preview:                                       │
│ Buy 2 Premium Coffee Beans, Get 1 at 50% off          │
│ Cart: 3 × Coffee @ $15 = $45                           │
│ Discount: -$7.50 (50% off cheapest)                   │
│ Total: $37.50                                          │
│                                                        │
└────────────────────────────────────────────────────────┘
```

**For Free Shipping**:
```
┌─── Free Shipping Configuration ────────────────────────┐
│                                                        │
│ Free Shipping Applies To                               │
│ ○ All shipping methods                                │
│ ○ Specific methods only                               │
│                                                        │
│ [For specific methods:]                                │
│ Available Shipping Methods:                            │
│ ☑ Standard Shipping ($9.99)                            │
│ ☐ Express Shipping ($19.99)                            │
│ ☐ Overnight Shipping ($29.99)                          │
│                                                        │
│ Note: Express and Overnight can be partially          │
│ discounted instead of free                             │
│                                                        │
│ Partial Discount (Optional)                            │
│ ☑ Reduce Express to standard rate                     │
│   Express: $19.99 → $9.99                              │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

### Section 3: Applies To (Conditions)

```
┌─── Promotion Applies To ───────────────────────────────┐
│                                                        │
│ What does this promotion apply to?                     │
│                                                        │
│ ○ Entire order                                        │
│ ○ Specific products                                   │
│ ○ Specific collections                                │
│ ○ Specific categories                                 │
│                                                        │
│ [For Specific products selected:]                      │
│                                                        │
│ Search and Select Products                             │
│ ┌────────────────────────────────────────────────────┐│
│ │ [Search products...]                          [+]  ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ Selected Products (5):                                 │
│ ┌────────────────────────────────────────────────────┐│
│ │ [Img] Wireless Headphones           [× Remove]     ││
│ │ [Img] USB Cable                     [× Remove]     ││
│ │ [Img] Phone Case                    [× Remove]     ││
│ │ [Img] Screen Protector              [× Remove]     ││
│ │ [Img] Charging Dock                 [× Remove]     ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ [Browse All Products] [Import from CSV]                │
│                                                        │
│ Exclusions (Optional)                                  │
│ ☑ Exclude products on sale                            │
│ ☐ Exclude specific products    [Select Products...]   │
│ ☐ Exclude collections           [Select Collections...]│
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

### Section 4: Minimum Requirements

```
┌─── Minimum Requirements ───────────────────────────────┐
│                                                        │
│ Minimum Purchase Requirements                          │
│                                                        │
│ ○ No minimum requirements                             │
│ ○ Minimum purchase amount                             │
│ ○ Minimum quantity of items                           │
│                                                        │
│ [For Minimum purchase amount selected:]                │
│                                                        │
│ Minimum Purchase Amount *                              │
│ $ ┌──────┐                                             │
│   │ 75   │  Customer must spend at least this amount  │
│   └──────┘                                             │
│                                                        │
│ Calculation Basis                                      │
│ ○ Subtotal (before shipping and tax)                  │
│ ○ Total (including shipping)                          │
│                                                        │
│ [For Minimum quantity selected:]                       │
│                                                        │
│ Minimum Quantity *                                     │
│ ┌───┐  items must be in cart                           │
│ │ 3 │                                                  │
│ └───┘                                                  │
│                                                        │
│ Quantity Calculation                                   │
│ ○ Total items in cart                                 │
│ ○ Only qualifying products count                      │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

### Section 5: Usage Limits

```
┌─── Usage Limits ───────────────────────────────────────┐
│                                                        │
│ Total Usage Limit                                      │
│ ○ Unlimited uses                                      │
│ ○ Limit number of times this code can be used        │
│                                                        │
│ [For Limited uses:]                                    │
│ Maximum Total Uses *                                   │
│ ┌────────┐  times total (across all customers)         │
│ │ 1000   │                                             │
│ └────────┘                                             │
│                                                        │
│ Current Usage: 456 / 1000 (45.6%)                      │
│ [View Usage Details]                                   │
│                                                        │
│ ───────────────────────────────────────────────────   │
│                                                        │
│ Per Customer Limit                                     │
│ ○ Unlimited per customer                              │
│ ○ Limit uses per customer                             │
│                                                        │
│ [For Limited per customer:]                            │
│ Maximum Uses Per Customer *                            │
│ ┌───┐  time(s) per customer                            │
│ │ 1 │                                                  │
│ └───┘                                                  │
│                                                        │
│ ☑ One use per customer (single-use code)               │
│                                                        │
│ Identification Method                                  │
│ ○ Email address                                       │
│ ○ Customer account                                    │
│ ○ Email + Billing address                             │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

### Section 6: Customer Eligibility

```
┌─── Customer Eligibility ───────────────────────────────┐
│                                                        │
│ Who can use this promotion?                            │
│                                                        │
│ ○ All customers                                       │
│ ○ Specific customer segments                          │
│ ○ Individual customers                                │
│                                                        │
│ [For Specific segments:]                               │
│                                                        │
│ Customer Segments                                      │
│ ☑ VIP Customers (234 customers)                        │
│ ☑ Email Subscribers (1,234 customers)                  │
│ ☐ First-time Customers                                │
│ ☐ Returning Customers                                 │
│ ☐ High-Value Customers (>$500 lifetime)               │
│                                                        │
│ Customer Type                                          │
│ ☑ B2C (Individual consumers)                           │
│ ☑ B2B (Business customers)                             │
│                                                        │
│ [For Individual customers:]                            │
│                                                        │
│ Add Individual Customers                               │
│ ┌────────────────────────────────────────────────────┐│
│ │ [Search by name, email...]                    [+]  ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ Selected Customers (3):                                │
│ • john@email.com (John Doe)          [× Remove]       │
│ • sarah@email.com (Sarah Johnson)    [× Remove]       │
│ • mike@email.com (Mike Wilson)       [× Remove]       │
│                                                        │
│ [Import from CSV]                                      │
│                                                        │
│ Purchase History Requirements                          │
│ ☐ Must be first-time purchase                         │
│ ☐ Must have previous purchases                        │
│ ☐ Must have spent at least $ [100] total              │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

### Section 7: Active Period (Scheduling)

```
┌─── Active Period ──────────────────────────────────────┐
│                                                        │
│ Start Date and Time *                                  │
│ ┌──────────────────┬────────────┐                      │
│ │ Nov 24, 2025     │ 12:00 AM ▼ │                      │
│ └──────────────────┴────────────┘                      │
│ [📅 Calendar Picker]                                   │
│                                                        │
│ ○ Start immediately upon activation                   │
│ ○ Schedule for specific date/time                     │
│                                                        │
│ End Date and Time                                      │
│ ○ No end date (runs until manually stopped)           │
│ ○ Set end date                                        │
│                                                        │
│ [For Set end date:]                                    │
│ ┌──────────────────┬────────────┐                      │
│ │ Nov 30, 2025     │ 11:59 PM ▼ │                      │
│ └──────────────────┴────────────┘                      │
│                                                        │
│ Duration: 6 days, 23 hours, 59 minutes                 │
│                                                        │
│ ───────────────────────────────────────────────────   │
│                                                        │
│ Time Restrictions (Optional)                           │
│ ☐ Limit to specific days of week                      │
│                                                        │
│ [If enabled:]                                          │
│ Valid Days:                                            │
│ ☑ Monday    ☑ Tuesday   ☑ Wednesday  ☑ Thursday       │
│ ☑ Friday    ☑ Saturday  ☑ Sunday                       │
│                                                        │
│ ☐ Limit to specific hours                             │
│                                                        │
│ [If enabled:]                                          │
│ Valid Hours:                                           │
│ From [09:00 AM ▼] To [09:00 PM ▼]                     │
│                                                        │
│ Timezone: [America/Los_Angeles (PST) ▼]               │
│ All times shown in selected timezone                   │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

### Section 8: Combination & Stacking Rules

```
┌─── Combination Rules ──────────────────────────────────┐
│                                                        │
│ Can this promotion be combined with others?            │
│                                                        │
│ ○ Cannot be combined (exclusive promotion)            │
│ ○ Can be combined with other promotions               │
│ ○ Can be combined with specific promotions            │
│                                                        │
│ [For Can be combined:]                                 │
│                                                        │
│ Combination Rules                                      │
│ ☑ Can combine with automatic promotions                │
│ ☑ Can combine with other discount codes                │
│ ☐ Can combine with sale prices                        │
│                                                        │
│ Maximum Discount Stack                                 │
│ ┌───┐  promotions can apply at once                    │
│ │ 2 │                                                  │
│ └───┘                                                  │
│                                                        │
│ [For Specific promotions:]                             │
│                                                        │
│ Compatible Promotions                                  │
│ [Select promotions...]                                 │
│                                                        │
│ Selected (2):                                          │
│ • Free Shipping on Orders $50+                        │
│ • VIP Customer Bonus                                  │
│                                                        │
│ Application Priority                                   │
│ When multiple promotions apply:                        │
│ ○ Best discount for customer (automatic)              │
│ ○ Highest value discount first                        │
│ ○ Custom priority order                               │
│                                                        │
│ Priority Level: [Medium ▼]                             │
│ (High = 1, Medium = 2, Low = 3)                        │
│                                                        │
│ Exclusions                                             │
│ ☑ Cannot be used with sale/clearance items            │
│ ☑ Cannot be used on already-discounted products       │
│ ☐ Cannot be used with gift cards                      │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

### Section 9: Marketing & Display

```
┌─── Marketing & Display Settings ───────────────────────┐
│                                                        │
│ Promotion Visibility                                   │
│ ☑ Show on promotions page                             │
│ ☑ Feature on homepage banner                          │
│ ☐ Show in product listings                            │
│                                                        │
│ Banner Settings (if featuring on homepage)             │
│ Banner Text *                                          │
│ ┌────────────────────────────────────────────────────┐│
│ │ BLACK FRIDAY: Save 25% on Everything!              ││
│ │ Use code BLACKFRIDAY2024 at checkout               ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ Banner Style                                           │
│ Background Color: [#000000 ▼] ⬛ Black                │
│ Text Color:       [#FFFFFF ▼] ⬜ White                │
│ Button Color:     [#FF0000 ▼] 🟥 Red                  │
│                                                        │
│ Banner Preview:                                        │
│ ┌────────────────────────────────────────────────────┐│
│ │ BLACK FRIDAY: Save 25% on Everything!              ││
│ │ Use code BLACKFRIDAY2024 at checkout [Shop Now]    ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ Countdown Timer                                        │
│ ☑ Show countdown timer                                │
│   Display: "Ends in X days, Y hours, Z minutes"       │
│   Style: ○ Inline  ○ Sticky  ○ Popup                 │
│                                                        │
│ Email Marketing                                        │
│ ☑ Include in promotional emails                       │
│   Template: [Black Friday Email ▼]                    │
│   [Edit Email Template]                                │
│                                                        │
│ Social Media                                           │
│ ☑ Create shareable promotion link                     │
│   Link: yourstore.com/promo/blackfriday2024            │
│   [Generate Social Images]                             │
│                                                        │
│ Affiliate/Referral                                     │
│ ☐ Track affiliate usage                               │
│ ☐ Allow influencer custom codes                       │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

### Section 10: Advanced Options

```
┌─── Advanced Options ───────────────────────────────────┐
│                                                        │
│ Notification Settings                                  │
│ ☑ Email admin when promotion is used                  │
│   Recipient: admin@yourstore.com                       │
│                                                        │
│ ☑ Alert when usage reaches: [80]% of limit             │
│                                                        │
│ ☐ Send weekly performance summary                     │
│                                                        │
│ Customer Notifications                                 │
│ ☑ Send confirmation email when code is applied         │
│ ☑ Include savings amount in order confirmation         │
│                                                        │
│ Tracking & Analytics                                   │
│ ☑ Track promotion performance                         │
│ ☑ Enable attribution tracking                         │
│   UTM Campaign: blackfriday2024                        │
│   [Auto-generate UTM parameters]                       │
│                                                        │
│ A/B Testing (Pro Feature)                              │
│ ☐ Enable A/B testing                                  │
│   Test variations of discount amounts                  │
│   [Configure A/B Test]                                 │
│                                                        │
│ Fraud Prevention                                       │
│ ☑ Enable fraud detection                              │
│ ☑ Limit uses per IP address: [5] times                │
│ ☑ Require CAPTCHA after [3] failed attempts            │
│                                                        │
│ Geographic Restrictions                                │
│ ○ Available worldwide                                 │
│ ○ Specific countries only                             │
│ ○ Exclude specific countries                          │
│                                                        │
│ [For Specific/Exclude countries:]                      │
│ [Select Countries...]                                  │
│                                                        │
│ Internal Notes                                         │
│ ┌────────────────────────────────────────────────────┐│
│ │ Q4 2024 campaign - coordinated with email blast    ││
│ │ Expected traffic spike on Nov 24-25                ││
│ └────────────────────────────────────────────────────┘│
│ For internal reference only                            │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Right Sidebar - Summary & Preview

```
┌─── Promotion Status ────────────┐
│                                 │
│ Status                          │
│ [Draft ▼]                       │
│ • Draft                         │
│ • Scheduled                     │
│ • Active                        │
│ • Paused                        │
│ • Expired                       │
│                                 │
│ [Save as Draft]                 │
│ [Activate Now]                  │
│                                 │
└─────────────────────────────────┘

┌─── Quick Summary ───────────────┐
│                                 │
│ Type: Percentage Discount       │
│ Value: 25% Off                  │
│ Code: BLACKFRIDAY2024           │
│                                 │
│ Valid: Nov 24-30, 2025          │
│ Duration: 6 days                │
│                                 │
│ Applies to: All Products        │
│ Min. Purchase: $75              │
│                                 │
│ Usage Limit: 1000 total         │
│ Per Customer: 1 use             │
│                                 │
│ Eligible: All customers         │
│ Stackable: No                   │
│                                 │
└─────────────────────────────────┘

┌─── Performance Forecast ────────┐
│                                 │
│ Estimated Impact                │
│                                 │
│ Expected Uses: 800-1000         │
│ Projected Revenue: $60,000      │
│ Est. Discount: -$15,000         │
│ Net Impact: $45,000             │
│                                 │
│ Based on similar promotions     │
│                                 │
│ [View Detailed Forecast]        │
│                                 │
└─────────────────────────────────┘

┌─── Preview ─────────────────────┐
│                                 │
│ Customer View:                  │
│ ┌─────────────────────────────┐│
│ │                             ││
│ │ 🎉 BLACK FRIDAY SALE       ││
│ │                             ││
│ │ 25% OFF EVERYTHING          ││
│ │ Use code: BLACKFRIDAY2024   ││
│ │                             ││
│ │ Ends in: 5 days, 12:34:56  ││
│ │                             ││
│ │ [Shop Now]                  ││
│ │                             ││
│ └─────────────────────────────┘│
│                                 │
│ Checkout View:                  │
│ ┌─────────────────────────────┐│
│ │ Promo Code                  ││
│ │ [BLACKFRIDAY2024      ] ✓   ││
│ │                             ││
│ │ ✅ 25% discount applied     ││
│ │ You saved: $37.50           ││
│ └─────────────────────────────┘│
│                                 │
│ [Preview on Store →]            │
│                                 │
└─────────────────────────────────┘
```

---

## Bottom Sticky Footer

```
┌────────────────────────────────────────────────────────┐
│ [Cancel]                    [Save Draft] [Activate]    │
└────────────────────────────────────────────────────────┘
```

**Specifications**:
- Position: Sticky bottom
- Background: White
- Border top: 1px solid #E2E8F0
- Padding: 16px 24px
- Box shadow: 0 -4px 6px rgba(0,0,0,0.05)

**Buttons**:
- **Cancel**: Return without saving, confirmation if changes made
- **Save Draft**: Save without activating
- **Activate**: Validate and activate promotion

---

## Interaction Flows

### Flow 1: Create Percentage Discount Code
1. User clicks "Add New Promotion"
2. Form loads with empty fields
3. User enters basic info:
   - Name: "Black Friday 2024"
   - Type: Discount Code
4. User enters code: "BLACKFRIDAY2024"
5. System validates code availability (real-time)
6. User selects discount type: Percentage Off
7. User enters value: 25%
8. User sets minimum purchase: $75
9. User sets usage limits: 1000 total, 1 per customer
10. User schedules: Nov 24-30, 2025
11. User sets stacking: Cannot combine
12. Preview shows on right sidebar
13. User clicks "Activate"
14. Validation runs
15. Success: Promotion active
16. Redirect to promotions list

### Flow 2: Create BOGO Promotion
1. User creates new promotion
2. Selects type: Discount Code
3. Enters code: "BOGO2024"
4. Selects discount type: Buy X Get Y
5. Configures BOGO:
   - Buy: 2 items
   - Get: 1 item at 50% off
   - From: Specific products
6. Selects qualifying products (coffee beans)
7. Sets allocation: Cheapest item discounted
8. Sets no minimum purchase
9. Sets unlimited uses
10. Schedules for 30 days
11. Allows stacking with free shipping
12. Saves and activates

### Flow 3: Create Automatic Promotion
1. User creates new promotion
2. Selects type: Automatic Promotion
3. Names: "VIP 10% Auto Discount"
4. Selects: Percentage Off, 10%
5. Sets applies to: All products
6. Sets minimum: $100 purchase
7. Sets eligibility: VIP customer segment only
8. Sets no end date
9. Allows combination with codes
10. Saves and activates
11. Auto-applies to qualifying carts

### Flow 4: Edit Active Promotion
1. User finds active promotion in list
2. Clicks Edit
3. Form loads with current data
4. Warning: "Editing active promotion affects current users"
5. User extends end date by 7 days
6. User increases usage limit to 2000
7. User clicks "Update"
8. Confirmation: "Update active promotion?"
9. User confirms
10. Changes apply immediately
11. Active users not affected (grandfathered)

### Flow 5: Duplicate Promotion
1. User clicks "Duplicate" on existing promotion
2. Form loads with copied data
3. System appends " (Copy)" to name
4. System clears usage statistics
5. Code changed to unique value
6. User modifies as needed
7. Saves as new promotion

---

## Validation Rules

### Required Fields
- Promotion name
- Promotion type (code or automatic)
- Promo code (if type is code)
- Discount type
- Discount value
- Start date

### Field Validation
- **Promotion Name**: 3-100 characters
- **Promo Code**:
  - Alphanumeric + hyphens/underscores
  - 3-50 characters
  - Unique (real-time check)
  - Case-insensitive
- **Discount Value**:
  - Percentage: 1-100%
  - Fixed: > $0
  - BOGO: Valid quantities
- **Dates**: End date > Start date
- **Usage Limits**: > 0 if set
- **Minimum Purchase**: > $0 if set

### Business Rules
- Cannot have overlapping exclusive promotions
- BOGO requires at least one qualifying product
- Automatic promotions need trigger conditions
- End date cannot be in past (for new promotions)
- Cannot reduce usage limit below current uses
- Percentage + max discount must be logical

---

## Auto-Save Functionality

**Behavior**:
- Triggers every 30 seconds if changes detected
- Saves as draft automatically
- No interruption to user
- Conflict resolution if multiple tabs

**Indicators**:
- "Saving..." (spinner)
- "Auto-saved at [time]" (checkmark)
- "Save failed" (retry button)

---

## Error Handling

### Validation Errors
```
┌────────────────────────────────────┐
│ ⚠ Please fix the following errors:│
│                                    │
│ • Promo code already exists        │
│ • End date must be after start     │
│ • Minimum purchase cannot be $0    │
│ • Select at least one product      │
│                                    │
│ [Scroll to First Error]            │
└────────────────────────────────────┘
```

### Conflict Warnings
```
⚠ Warning: Exclusive Promotion Conflict
Another exclusive promotion "Summer Sale" is
active during this period. Only one exclusive
promotion can run at a time.
[View Conflict] [Change Dates] [Make Non-Exclusive]
```

### Usage Warnings
```
⚠ Notice: Reducing Usage Limit
Current uses: 456
New limit: 500
This will allow 44 more uses. Continue?
[Cancel] [Confirm]
```

---

## Smart Features

### Auto-Complete & Suggestions
- Code generator creates unique codes
- Suggests similar promotions
- Auto-fills common settings
- Template library

### Performance Predictions
- Estimates based on historical data
- Similar promotion comparisons
- Revenue impact forecasting
- Conversion rate predictions

### Smart Scheduling
- Suggests optimal timing
- Avoids conflicts with existing promotions
- Holiday calendar integration
- Peak traffic analysis

---

## Keyboard Shortcuts

- `Ctrl+S`: Save draft
- `Ctrl+Shift+A`: Activate
- `Ctrl+P`: Preview
- `Ctrl+D`: Duplicate (from edit mode)
- `Esc`: Close dialogs

---

## Accessibility

- **Screen Readers**: All fields properly labeled
- **Keyboard Navigation**: Full tab order support
- **ARIA**: Required field indicators, error announcements
- **Color Contrast**: WCAG AA compliance
- **Focus Indicators**: Visible on all interactive elements

---

## Performance

- Form load: <2 seconds
- Auto-save: <1 second
- Code validation: <500ms (real-time)
- Preview generation: <1 second
- Submission: <3 seconds

---

## Related Screens

- **Screen-Promotions-Management.md**: Promotions list
- **Screen-Products-List.md**: Product selection
- **Screen-Analytics-Reports.md**: Promotion performance

---

## Business Rules Applied

- BR-PR-001: Multiple promotion types support
- BR-PR-002: Stacking rules configuration
- BR-PR-003: Customer segment targeting
- BR-PR-004: Time-bound scheduling
- BR-PR-005: Code management and validation
- BR-PR-006: Automatic promotion triggers

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial comprehensive screen design |
