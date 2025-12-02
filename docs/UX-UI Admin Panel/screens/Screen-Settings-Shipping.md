# Admin Panel Screen: Shipping Configuration

## Screen Information
- **Screen ID**: ADMIN-SET-001
- **Screen Name**: Shipping Configuration
- **Related Use Case**: UC-018 (Calculate Shipping)
- **User Role**: Administrator, Store Manager
- **Access Level**: Requires settings management permissions
- **Navigation Path**: Dashboard → Settings → Shipping

---

## Screen Purpose

Comprehensive shipping configuration for:
- Defining shipping zones (domestic and international)
- Configuring shipping methods and rates
- Setting up carrier integrations
- Managing free shipping rules
- Configuring shipping restrictions
- Real-time rate calculation settings

---

## Screen Layout

```
┌──────────────────────────────────────────────────────────────────┐
│ Sidebar  │  Settings › Shipping                                  │
│          │                                                        │
│          │  Sub-navigation Tabs                                   │
│          │  [Zones] [Methods] [Carriers] [Rules] [Restrictions]  │
│          │                                                        │
│          │  Content Area                                          │
│          │  ┌──────────────────────────────────────────────────┐ │
│          │  │                                                  │ │
│          │  │  [Tab-specific content loads here]               │ │
│          │  │                                                  │ │
│          │  └──────────────────────────────────────────────────┘ │
│          │                                                        │
│          │  [Save Changes] [Reset to Defaults]                   │
└──────────────────────────────────────────────────────────────────┘
```

---

## Tab 1: Shipping Zones

### Purpose
Define geographic regions with specific shipping rates

### Layout
```
┌─── Shipping Zones ─────────────────────────────────────┐
│                                                        │
│ [+ Add Shipping Zone]                                  │
│                                                        │
│ ┌────────────────────────────────────────────────────┐│
│ │ Domestic (United States)              [Edit] [⋮]   ││
│ │ • All US states and territories                    ││
│ │ • 3 shipping methods configured                    ││
│ │ • Estimated delivery: 3-7 business days            ││
│ ├────────────────────────────────────────────────────┤│
│ │ Canada                                [Edit] [⋮]   ││
│ │ • All Canadian provinces                           ││
│ │ • 2 shipping methods configured                    ││
│ │ • Estimated delivery: 7-14 business days           ││
│ ├────────────────────────────────────────────────────┤│
│ │ Europe                                [Edit] [⋮]   ││
│ │ • Selected EU countries                            ││
│ │ • 2 shipping methods configured                    ││
│ │ • Estimated delivery: 10-20 business days          ││
│ ├────────────────────────────────────────────────────┤│
│ │ Rest of World                         [Edit] [⋮]   ││
│ │ • All other countries                              ││
│ │ • 1 shipping method configured                     ││
│ │ • Estimated delivery: 15-30 business days          ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Add/Edit Zone Modal
```
┌─── Edit Shipping Zone ─────────────────────────────────┐
│                                                        │
│ Zone Name *                                            │
│ [Domestic (United States)                           ]  │
│                                                        │
│ Zone Type                                              │
│ ○ Domestic  ○ International                           │
│                                                        │
│ Countries/Regions *                                    │
│ [Select Countries ▼]                                  │
│ Selected (1): United States                            │
│                                                        │
│ ☐ Include all states/provinces                        │
│ ☑ Exclude specific regions                            │
│   Excluded: Alaska, Hawaii, US Territories             │
│   [Manage Exclusions]                                  │
│                                                        │
│ ───────────────────────────────────────────────────   │
│                                                        │
│ [Cancel]                              [Save Zone]      │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Tab 2: Shipping Methods

### Purpose
Configure shipping options available to customers

### Layout
```
┌─── Shipping Methods by Zone ───────────────────────────┐
│                                                        │
│ Zone: [Domestic (US) ▼]                                │
│                                                        │
│ [+ Add Shipping Method]                                │
│                                                        │
│ ┌────────────────────────────────────────────────────┐│
│ │ Standard Shipping                     [Edit] [⋮]   ││
│ │ • Rate Type: Flat Rate                             ││
│ │ • Cost: $9.99                                      ││
│ │ • Free shipping over: $75                          ││
│ │ • Delivery: 3-7 business days                      ││
│ │ • Status: ● Enabled                                ││
│ ├────────────────────────────────────────────────────┤│
│ │ Express Shipping                      [Edit] [⋮]   ││
│ │ • Rate Type: Weight-Based                          ││
│ │ • Cost: Starting at $19.99                         ││
│ │ • Delivery: 2-3 business days                      ││
│ │ • Status: ● Enabled                                ││
│ ├────────────────────────────────────────────────────┤│
│ │ Overnight Shipping                    [Edit] [⋮]   ││
│ │ • Rate Type: Real-time Carrier Rate                ││
│ │ • Carrier: FedEx Priority Overnight                ││
│ │ • Delivery: Next business day                      ││
│ │ • Status: ● Enabled                                ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Add/Edit Shipping Method Modal
```
┌─── Edit Shipping Method ───────────────────────────────┐
│                                                        │
│ Method Name *                                          │
│ [Standard Shipping                                  ]  │
│                                                        │
│ Description (shown to customer)                        │
│ [Arrives in 3-7 business days                       ]  │
│                                                        │
│ Rate Calculation Type *                                │
│ ○ Flat Rate                                           │
│ ○ Weight-Based Tiers                                  │
│ ○ Price-Based Tiers                                   │
│ ○ Real-time Carrier Rates                             │
│ ○ Free Shipping                                       │
│                                                        │
│ [For Flat Rate selected:]                              │
│ Shipping Cost *                                        │
│ $ [9.99]                                               │
│                                                        │
│ Free Shipping Rules                                    │
│ ☑ Free shipping when order total exceeds $ [75.00]    │
│ ☑ Free shipping for specific products                 │
│ ☐ Free shipping for customer segments                 │
│                                                        │
│ Estimated Delivery                                     │
│ Min: [3] Max: [7] business days                        │
│                                                        │
│ Handling Fee (optional)                                │
│ $ [2.00] (added to shipping cost)                      │
│                                                        │
│ Enable This Method                                     │
│ ☑ Active                                               │
│                                                        │
│ ───────────────────────────────────────────────────   │
│                                                        │
│ [Cancel]                             [Save Method]     │
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Weight-Based Tiers Configuration
```
┌─── Weight-Based Shipping Rates ────────────────────────┐
│                                                        │
│ Define shipping rates by weight tiers                  │
│                                                        │
│ Weight Unit: ○ Pounds (lb)  ○ Kilograms (kg)          │
│                                                        │
│ Rate Tiers:                                            │
│ ┌──────────────────────────────────────────┐           │
│ │ Weight Range    │ Shipping Cost │ [×]   │           │
│ ├──────────────────────────────────────────┤           │
│ │ 0 - 1 lb        │ $5.99         │ [×]   │           │
│ │ 1 - 5 lb        │ $9.99         │ [×]   │           │
│ │ 5 - 10 lb       │ $14.99        │ [×]   │           │
│ │ 10 - 20 lb      │ $19.99        │ [×]   │           │
│ │ 20+ lb          │ $29.99        │ [×]   │           │
│ └──────────────────────────────────────────┘           │
│                                                        │
│ [+ Add Tier]                                           │
│                                                        │
│ [Save Tiers]                                           │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Tab 3: Carrier Integrations

### Purpose
Integrate with shipping carriers for real-time rates and label printing

### Layout
```
┌─── Carrier Integrations ───────────────────────────────┐
│                                                        │
│ Connected Carriers:                                    │
│                                                        │
│ ┌────────────────────────────────────────────────────┐│
│ │ [Logo] USPS                          [Edit] [⋮]    ││
│ │ Status: ● Connected                                ││
│ │ Account: shop@yourstore.com                        ││
│ │ Services: Priority Mail, Express Mail, First Class││
│ │ Features:                                          ││
│ │ ☑ Real-time rates                                  ││
│ │ ☑ Label printing                                   ││
│ │ ☑ Tracking integration                             ││
│ │ Last sync: 2 hours ago                             ││
│ ├────────────────────────────────────────────────────┤│
│ │ [Logo] FedEx                         [Edit] [⋮]    ││
│ │ Status: ● Connected                                ││
│ │ Account: 123456789                                 ││
│ │ Services: Ground, 2Day, Overnight                  ││
│ │ Features:                                          ││
│ │ ☑ Real-time rates                                  ││
│ │ ☑ Label printing                                   ││
│ │ ☑ Tracking integration                             ││
│ │ ☑ Pickup scheduling                                ││
│ │ Last sync: 30 minutes ago                          ││
│ ├────────────────────────────────────────────────────┤│
│ │ [Logo] UPS                           [Connect]     ││
│ │ Status: ○ Not Connected                            ││
│ │ Click Connect to integrate UPS services            ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ [+ Add Carrier Integration]                           │
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Carrier Configuration Modal
```
┌─── Configure Carrier: FedEx ───────────────────────────┐
│                                                        │
│ Account Credentials                                    │
│ Account Number *                                       │
│ [123456789                                          ]  │
│                                                        │
│ Meter Number *                                         │
│ [98765432                                           ]  │
│                                                        │
│ API Key *                                              │
│ [••••••••••••••••••••••••••••••••••••••••••••]        │
│                                                        │
│ API Secret *                                           │
│ [••••••••••••••••••••••••••••••••••••••••••••]        │
│                                                        │
│ [Test Connection]                                      │
│                                                        │
│ Available Services (select to enable):                 │
│ ☑ FedEx Ground (cheapest)                              │
│ ☑ FedEx 2Day                                           │
│ ☑ FedEx Standard Overnight                             │
│ ☑ FedEx Priority Overnight                             │
│ ☐ FedEx First Overnight                                │
│ ☐ FedEx International Ground                           │
│                                                        │
│ Features                                               │
│ ☑ Fetch real-time rates at checkout                   │
│ ☑ Enable label printing                                │
│ ☑ Track shipments automatically                        │
│ ☑ Schedule pickups                                     │
│ ☑ Enable insurance                                     │
│                                                        │
│ Rate Adjustments (optional)                            │
│ Add markup: [5] %  or  $ [2.00] flat                   │
│                                                        │
│ ───────────────────────────────────────────────────   │
│                                                        │
│ [Disconnect]     [Cancel]       [Save Configuration]  │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Tab 4: Shipping Rules

### Purpose
Advanced rules for free shipping, discounts, and special conditions

### Layout
```
┌─── Shipping Rules ─────────────────────────────────────┐
│                                                        │
│ Free Shipping Rules                                    │
│ [+ Add Free Shipping Rule]                             │
│                                                        │
│ ┌────────────────────────────────────────────────────┐│
│ │ Free Shipping Over $75                [Edit] [⋮]   ││
│ │ Condition: Order total ≥ $75.00                    ││
│ │ Applies to: All shipping methods                   ││
│ │ Zones: Domestic (US) only                          ││
│ │ Status: ● Active                                   ││
│ ├────────────────────────────────────────────────────┤│
│ │ VIP Customers Free Shipping           [Edit] [⋮]   ││
│ │ Condition: Customer in VIP segment                 ││
│ │ Applies to: Standard & Express                     ││
│ │ Zones: All zones                                   ││
│ │ Status: ● Active                                   ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ Shipping Discounts                                     │
│ [+ Add Shipping Discount]                              │
│                                                        │
│ ┌────────────────────────────────────────────────────┐│
│ │ Holiday Shipping Discount             [Edit] [⋮]   ││
│ │ Discount: 50% off shipping                         ││
│ │ Valid: Dec 1-25, 2025                              ││
│ │ Applies to: All orders                             ││
│ │ Max discount: $15                                  ││
│ │ Status: ● Scheduled                                ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ Handling Fees                                          │
│ ┌────────────────────────────────────────────────────┐│
│ │ ☑ Add handling fee to all shipments               ││
│ │   Fee Type: ○ Flat  ○ Percentage                  ││
│ │   Amount: $ [2.00] or [5] %                        ││
│ │                                                    ││
│ │ ☑ Additional fee for fragile items                ││
│ │   Fee: $ [3.00]                                    ││
│ │                                                    ││
│ │ ☑ Oversized item handling fee                     ││
│ │   Fee: $ [10.00] (items >20 lb)                   ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Tab 5: Shipping Restrictions

### Purpose
Define what cannot be shipped where

### Layout
```
┌─── Shipping Restrictions ──────────────────────────────┐
│                                                        │
│ Geographic Restrictions                                │
│ ┌────────────────────────────────────────────────────┐│
│ │ Product Category: Batteries                        ││
│ │ Cannot ship to: Alaska, Hawaii, International      ││
│ │ Reason: Hazmat restrictions                        ││
│ │ [Edit] [Remove]                                    ││
│ ├────────────────────────────────────────────────────┤│
│ │ Product: Wine Collection                           ││
│ │ Cannot ship to: Utah, Alabama, Mississippi         ││
│ │ Reason: Alcohol shipping laws                      ││
│ │ [Edit] [Remove]                                    ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ [+ Add Geographic Restriction]                         │
│                                                        │
│ Delivery Method Restrictions                           │
│ ┌────────────────────────────────────────────────────┐│
│ │ ☑ Do not ship to P.O. Boxes                       ││
│ │   Exception: Media Mail (USPS)                     ││
│ │                                                    ││
│ │ ☑ Require signature for orders over $ [500.00]   ││
│ │                                                    ││
│ │ ☑ Adult signature required for:                   ││
│ │   • Alcohol products                               ││
│ │   • Age-restricted items                           ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ Address Validation                                     │
│ ┌────────────────────────────────────────────────────┐│
│ │ ☑ Validate addresses at checkout                  ││
│ │   Service: USPS Address Validation                 ││
│ │                                                    ││
│ │ ☑ Suggest corrected addresses                     ││
│ │ ☑ Prevent shipment to invalid addresses           ││
│ │ ☐ Allow manual override (admin only)              ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Package Configuration

### Default Package Sizes
```
┌─── Package Dimensions ─────────────────────────────────┐
│                                                        │
│ Default Packages (for rate calculation)                │
│                                                        │
│ ┌──────────────────────────────────────────────────┐  │
│ │ Package    │ L×W×H (in)  │ Max Weight │ [Actions]│  │
│ ├──────────────────────────────────────────────────┤  │
│ │ Small Box  │ 8×6×4       │ 5 lb       │ [Edit][×]│  │
│ │ Medium Box │ 12×10×8     │ 15 lb      │ [Edit][×]│  │
│ │ Large Box  │ 18×14×12    │ 40 lb      │ [Edit][×]│  │
│ │ Envelope   │ 12×9×1      │ 2 lb       │ [Edit][×]│  │
│ └──────────────────────────────────────────────────┘  │
│                                                        │
│ [+ Add Package Size]                                   │
│                                                        │
│ Packing Options                                        │
│ ☑ Automatically select best package                   │
│ ☐ Allow split shipments if items don't fit            │
│ ☑ Add packing material weight (2 oz)                   │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Business Rules

- At least one shipping zone must exist
- Each zone must have one active shipping method
- Rates cannot be negative
- Free shipping threshold must be positive
- Weight tiers must not overlap
- Carrier credentials encrypted
- Address validation recommended
- P.O. Box restrictions carrier-dependent

---

## Business Rules Applied
- BR-CO-003: Delivery/fulfillment option selection
- Shipping calculations at checkout
- Multiple carrier support
- Zone-based rate determination
- Free shipping rule application

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial comprehensive screen design |
