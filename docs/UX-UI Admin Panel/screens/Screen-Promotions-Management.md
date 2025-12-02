# Admin Panel Screen: Promotions Management

## Screen Information
- **Screen ID**: ADMIN-PROMO-001
- **Screen Name**: Promotions Management
- **Related Use Case**: UC-010 (Apply Promo Code)
- **User Role**: Administrator, Marketing Manager
- **Access Level**: Requires promotion management permissions
- **Navigation Path**: Dashboard → Marketing → Promotions

---

## Screen Purpose

Comprehensive promotion and discount code management for:
- Creating and managing promotional codes
- Setting up automatic promotions
- Configuring BOGO (Buy One Get One) offers
- Managing stacking rules
- Tracking promotion performance
- Scheduling time-bound promotions

---

## Screen Layout

```
┌──────────────────────────────────────────────────────────────────┐
│ Sidebar  │  Promotions                         [+ New Promotion]  │
│          │                                                        │
│          │  Metrics Row                                           │
│          │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐         │
│          │  │Active  │ │Total   │ │Revenue │ │Avg     │         │
│          │  │Promos  │ │Used    │ │Impact  │ │Discount│         │
│          │  └────────┘ └────────┘ └────────┘ └────────┘         │
│          │                                                        │
│          │  [All] [Active] [Scheduled] [Expired] [Draft]         │
│          │                                                        │
│          │  [Search] [Filter] [Export]                           │
│          │                                                        │
│          │  ┌──────────────────────────────────────────────────┐ │
│          │  │ Promotions Table                                 │ │
│          │  └──────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
```

---

## Metrics Cards

### Card 1: Active Promotions
- Value: 12
- Status: Currently running
- Icon: Tag (blue gradient)

### Card 2: Total Used (This Month)
- Value: 3,456 times
- Change: +18% from last month
- Icon: Receipt (green gradient)

### Card 3: Revenue Impact
- Value: $45,231 saved by customers
- Percentage: 15% of total revenue
- Icon: Dollar sign (purple gradient)

### Card 4: Average Discount
- Value: 18%
- Type: Across all promotions
- Icon: Percentage (orange gradient)

---

## Promotions Table

### Table Columns

**1. Promotion Name** (250px)
```
[🏷️] Black Friday Sale
     BLACKFRIDAY2024
```
- Icon indicating promo type
- Primary: Display name
- Secondary: Promo code (if applicable)

**2. Type** (120px)
- Badge display
- Types:
  - Percentage Off
  - Fixed Amount
  - BOGO
  - Free Shipping
  - Automatic

**3. Discount Value** (100px)
```
25% OFF
or
$20 OFF
```
- Bold, prominent display
- Color coded by value

**4. Usage** (120px)
```
456 / 1000
```
- Current uses / Usage limit
- Progress bar visualization
- Unlimited shows "∞"

**5. Valid Period** (180px)
```
Nov 15 - Dec 31
```
- Start and end dates
- Status badge (Active/Scheduled/Expired)
- Countdown for ending soon

**6. Status** (100px)
- Active (green)
- Scheduled (blue)
- Expired (gray)
- Draft (yellow)
- Paused (orange)

**7. Performance** (100px)
```
$12,345
```
- Total discount amount given
- Click to see details

**8. Actions** (80px)
- Edit, Duplicate, Deactivate, Delete

---

## Create/Edit Promotion Form

### Section 1: Basic Information
```
Promotion Name *
[Black Friday Sale 2024                                ]

Promotion Type *
○ Discount Code
○ Automatic Promotion

Description (Internal)
[Staff-only notes about this promotion                 ]
```

---

### Section 2: Discount Configuration

**For Discount Code Type**:
```
Promo Code *
[BLACKFRIDAY2024]  [Generate Random]

Discount Type *
○ Percentage  ○ Fixed Amount  ○ BOGO  ○ Free Shipping

Discount Value *
[25] %  or  $ [20.00]

Applies To *
○ Entire Order
○ Specific Products   [Select Products...]
○ Specific Categories [Select Categories...]
○ Minimum Purchase    $ [100.00]
```

**For BOGO Configuration**:
```
BOGO Settings
Buy [1] Get [1] at [50]% off

Qualifying Products
[Select Products...]

Free/Discounted Products
○ Same as qualifying products
○ Different products [Select...]
```

**For Automatic Promotion**:
```
Trigger Conditions
☑ Cart total exceeds $ [100.00]
☑ Contains products from [Electronics]
☐ Customer in segment [VIP Customers]
☐ First-time purchase
```

---

### Section 3: Usage Restrictions

```
Usage Limits
Maximum Uses (Total)
○ Unlimited  ○ Limited to [1000] uses

Maximum Uses Per Customer
○ Unlimited  ○ Limited to [1] use(s)

Minimum Requirements
○ No minimum
○ Minimum purchase amount $ [50.00]
○ Minimum quantity [2] items

Customer Eligibility
○ All customers
○ Specific customer segments [Select Segments...]
○ New customers only
○ B2B customers only
```

---

### Section 4: Scheduling

```
Active Period
Start Date *
[Nov 15, 2025] [12:00 AM ▼]

End Date
○ No end date
○ Specific date [Dec 31, 2025] [11:59 PM ▼]

Days of Week
☑ Mon  ☑ Tue  ☑ Wed  ☑ Thu  ☑ Fri  ☑ Sat  ☑ Sun

Time of Day (Optional)
From [09:00 AM] To [09:00 PM]
```

---

### Section 5: Combination Rules

```
Stacking Rules
☐ Can be combined with other promotions
☑ Cannot be combined with sale prices
☐ Cannot be combined with other discount codes

Priority
[Medium ▼]  (High, Medium, Low)
If multiple promotions apply, higher priority wins

Exclusive
☐ This is an exclusive promotion (disables all others)
```

---

### Section 6: Display & Marketing

```
Display Settings
☐ Show promotion banner on site
  Banner Text: [Save 25% with code BLACKFRIDAY2024]
  Banner Color: [#3B82F6 ▼]

☐ Feature in promotions page
☐ Show countdown timer

Email Marketing
☐ Include in promotional emails
  Email Template: [Select Template ▼]
```

---

## Advanced Features

### Promotion Performance Analytics
```
┌─── Performance Dashboard ──────────────────────────────┐
│                                                        │
│  Total Uses: 456                                       │
│  Total Discount Given: $12,345                         │
│  Revenue Generated: $65,432                            │
│  Average Order Value: $143.42                          │
│  ROI: 430%                                             │
│                                                        │
│  [Usage Over Time Chart]                               │
│  [Top Customers Chart]                                 │
│  [Product Performance Table]                           │
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Bulk Promo Code Generation
```
┌─── Generate Bulk Codes ────────────────────────────────┐
│                                                        │
│  Number of Codes: [100]                                │
│                                                        │
│  Code Prefix: [WELCOME]                                │
│  Code Length: [8] characters                           │
│  Code Format: [WELCOME-XXXXXXXX]                       │
│                                                        │
│  Discount: [10] % off                                  │
│  Uses per Code: [1] (single use)                       │
│  Expiration: [30] days from generation                 │
│                                                        │
│  [Preview Sample]  [Generate Codes]                    │
│                                                        │
│  Generated codes will be available for download        │
│  as CSV for distribution                               │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Validation Rules

- Promo code must be unique
- Cannot overlap with existing codes
- End date must be after start date
- Discount value must be > 0
- BOGO "buy" quantity ≥ 1
- Minimum purchase must be < typical order value
- Usage limit must be > 0 if set

---

## Business Rules Applied
- BR-PR-001: Multiple promotion types
- BR-PR-002: Stacking rules enforced
- BR-PR-003: Customer segment targeting
- BR-PR-004: Time-bound promotions
- BR-PR-005: Code management
- BR-PR-006: Automatic promotions

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial comprehensive screen design |
