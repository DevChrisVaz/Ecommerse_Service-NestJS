# Admin Panel Screen: Tax Configuration

## Screen Information
- **Screen ID**: ADMIN-SET-002
- **Screen Name**: Tax Configuration
- **Related Use Case**: UC-019 (Calculate Tax)
- **User Role**: Administrator, Store Manager, Accountant
- **Access Level**: Requires settings and financial permissions
- **Navigation Path**: Dashboard → Settings → Taxes

---

## Screen Purpose

Comprehensive tax configuration for:
- Defining tax rates by jurisdiction (state, county, city)
- Managing product tax classes
- Configuring tax exemptions for customers and products
- Integrating with third-party tax services (Avalara, TaxJar)
- Handling international VAT/GST
- Digital goods tax compliance
- Tax reporting and nexus management

---

## Screen Layout

```
┌──────────────────────────────────────────────────────────────────┐
│ Sidebar  │  Settings › Taxes                                     │
│          │                                                        │
│          │  Sub-navigation Tabs                                   │
│          │  [Overview] [Rates] [Classes] [Exemptions] [Services] │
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

## Tab 1: Tax Overview

### Purpose
General tax settings and configuration status

### Layout
```
┌─── Tax Configuration Overview ─────────────────────────┐
│                                                        │
│ General Settings                                       │
│ ┌────────────────────────────────────────────────────┐│
│ │ ☑ Enable tax collection                           ││
│ │                                                    ││
│ │ Tax Calculation Method                             ││
│ │ ○ Manual Rates (configure below)                  ││
│ │ ○ Automated Tax Service (TaxJar, Avalara)         ││
│ │                                                    ││
│ │ Tax Basis                                          ││
│ │ ○ Shipping Address (recommended)                  ││
│ │ ○ Billing Address                                 ││
│ │ ○ Store Location                                  ││
│ │                                                    ││
│ │ Display Prices                                     ││
│ │ ○ Excluding Tax (show tax at checkout)           ││
│ │ ○ Including Tax (tax included in price)          ││
│ │                                                    ││
│ │ Rounding                                           ││
│ │ ○ Round at subtotal level                         ││
│ │ ○ Round per line item                             ││
│ │ Precision: [2] decimal places                      ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ Tax Nexus (Physical Presence)                          │
│ ┌────────────────────────────────────────────────────┐│
│ │ States where you have physical presence or         ││
│ │ economic nexus (must collect sales tax):           ││
│ │                                                    ││
│ │ Selected States (5):                               ││
│ │ • California                    [Configure Rates]  ││
│ │ • New York                      [Configure Rates]  ││
│ │ • Texas                         [Configure Rates]  ││
│ │ • Florida                       [Configure Rates]  ││
│ │ • Washington                    [Configure Rates]  ││
│ │                                                    ││
│ │ [+ Add Nexus State]                                ││
│ │                                                    ││
│ │ ⚠ Economic Nexus Notice:                           ││
│ │ You may have economic nexus in additional states  ││
│ │ based on sales volume. [Check Nexus Status]       ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ Configuration Status                                   │
│ ┌────────────────────────────────────────────────────┐│
│ │ ✓ Tax rates configured: 5 states                  ││
│ │ ✓ Product tax classes: 4 configured               ││
│ │ ✓ Tax exemptions: Enabled                         ││
│ │ ⚠ International VAT: Not configured               ││
│ │ ○ Tax service integration: Not connected          ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Tab 2: Tax Rates

### Purpose
Configure tax rates by jurisdiction

### Layout
```
┌─── Tax Rates by Jurisdiction ──────────────────────────┐
│                                                        │
│ State/Region: [California ▼]                           │
│                                                        │
│ [+ Add Tax Rate]                                       │
│                                                        │
│ Configured Tax Rates for California:                   │
│                                                        │
│ ┌────────────────────────────────────────────────────┐│
│ │ Statewide Rate                       [Edit] [⋮]    ││
│ │ Rate: 7.25%                                        ││
│ │ Applies to: All California addresses              ││
│ │ Type: Sales Tax                                    ││
│ │ Status: ● Active                                   ││
│ ├────────────────────────────────────────────────────┤│
│ │ Los Angeles County                   [Edit] [⋮]    ││
│ │ Rate: 2.25% (additional)                           ││
│ │ Total: 9.50% (7.25% + 2.25%)                       ││
│ │ ZIP Codes: 90001-90089, 90101-90103...             ││
│ │ Type: County Tax                                   ││
│ │ Status: ● Active                                   ││
│ ├────────────────────────────────────────────────────┤│
│ │ San Francisco City & County          [Edit] [⋮]    ││
│ │ Rate: 1.50% (additional)                           ││
│ │ Total: 8.75% (7.25% + 1.50%)                       ││
│ │ ZIP Codes: 94102-94134                             ││
│ │ Type: City Tax                                     ││
│ │ Status: ● Active                                   ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ Special District Rates                                 │
│ ┌────────────────────────────────────────────────────┐│
│ │ ☑ Enable special tax district rates               ││
│ │   (Tourism districts, transportation zones, etc.)  ││
│ │                                                    ││
│ │   [Manage Special Districts]                       ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Add/Edit Tax Rate Modal
```
┌─── Configure Tax Rate ─────────────────────────────────┐
│                                                        │
│ Tax Rate Details                                       │
│                                                        │
│ Rate Name *                                            │
│ [Los Angeles County Tax                             ]  │
│                                                        │
│ Jurisdiction Type *                                    │
│ ○ State  ○ County  ○ City  ○ Special District         │
│                                                        │
│ Tax Rate * (%)                                         │
│ [2.25] %                                               │
│                                                        │
│ Priority (calculation order)                           │
│ [2 ▼]  (1=highest, applied first)                     │
│                                                        │
│ Geographic Coverage                                    │
│ ○ Entire state/region                                 │
│ ○ Specific ZIP codes                                  │
│                                                        │
│ [For ZIP codes selected:]                              │
│ ZIP Codes (comma-separated or ranges)                  │
│ [90001-90089, 90101-90103, 91001-91609             ]  │
│                                                        │
│ Effective Dates                                        │
│ Start Date: [Jan 1, 2024]                              │
│ End Date: ○ No end date  ○ [Select Date]              │
│                                                        │
│ Applies To                                             │
│ ☑ All products (default)                               │
│ ☐ Specific tax classes only [Select Classes...]       │
│                                                        │
│ Compounding (if multiple rates apply)                  │
│ ○ Additive (rate1 + rate2)                            │
│ ○ Compound (rate1 + (subtotal × rate2))               │
│                                                        │
│ Enable This Rate                                       │
│ ☑ Active                                               │
│                                                        │
│ ───────────────────────────────────────────────────   │
│                                                        │
│ [Delete Rate]    [Cancel]           [Save Tax Rate]   │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Tab 3: Tax Classes

### Purpose
Define product categories with different tax treatment

### Layout
```
┌─── Product Tax Classes ────────────────────────────────┐
│                                                        │
│ Tax classes allow different tax rates for different    │
│ types of products (e.g., food, clothing, digital).     │
│                                                        │
│ [+ Add Tax Class]                                      │
│                                                        │
│ ┌────────────────────────────────────────────────────┐│
│ │ Standard Rate (Default)              [Edit] [⋮]    ││
│ │ Description: Most products                         ││
│ │ Applied to: All products by default                ││
│ │ Rates: Varies by location                          ││
│ │ Products: 2,456                                    ││
│ ├────────────────────────────────────────────────────┤│
│ │ Reduced Rate                         [Edit] [⋮]    ││
│ │ Description: Food, clothing, books                 ││
│ │ Rate Override: 50% of standard rate                ││
│ │ States with reduced rates: 8                       ││
│ │ Products: 345                                      ││
│ ├────────────────────────────────────────────────────┤│
│ │ Zero-Rated                           [Edit] [⋮]    ││
│ │ Description: Prescription drugs, groceries         ││
│ │ Tax Rate: 0% (exempt from tax)                     ││
│ │ Available in: All states                           ││
│ │ Products: 123                                      ││
│ ├────────────────────────────────────────────────────┤│
│ │ Digital Goods                        [Edit] [⋮]    ││
│ │ Description: Software, ebooks, media               ││
│ │ Special Rules: Destination-based tax               ││
│ │ EU VAT: Applied automatically                      ││
│ │ Products: 89                                       ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Add/Edit Tax Class Modal
```
┌─── Configure Tax Class ────────────────────────────────┐
│                                                        │
│ Tax Class Name *                                       │
│ [Reduced Rate                                       ]  │
│                                                        │
│ Description                                            │
│ [Applied to food, clothing, and books in applicable ]  │
│ [states                                             ]  │
│                                                        │
│ Tax Treatment                                          │
│ ○ Standard Rate                                       │
│ ○ Reduced Rate (specify below)                        │
│ ○ Zero-Rated (0% tax)                                 │
│ ○ Custom Rates                                        │
│                                                        │
│ [For Reduced Rate selected:]                           │
│ Rate Reduction                                         │
│ ○ Percentage of standard: [50] %                      │
│ ○ Fixed rate override: [3.5] %                        │
│                                                        │
│ Applicable Jurisdictions                               │
│ ☑ All configured tax jurisdictions                    │
│ ☐ Specific states only [Select States...]             │
│                                                        │
│ Special Rules                                          │
│ ☐ Shipping taxable for this class                     │
│ ☑ Can be exempt with customer certificate             │
│ ☐ Digital product rules apply                         │
│                                                        │
│ ───────────────────────────────────────────────────   │
│                                                        │
│ [Delete Class]   [Cancel]           [Save Tax Class]  │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Tab 4: Tax Exemptions

### Purpose
Manage tax-exempt customers and certificates

### Layout
```
┌─── Tax Exemptions ─────────────────────────────────────┐
│                                                        │
│ Customer Tax Exemptions                                │
│                                                        │
│ ┌────────────────────────────────────────────────────┐│
│ │ ☑ Allow tax-exempt purchases                      ││
│ │ ☑ Require exemption certificate upload            ││
│ │ ☑ Verify certificates before processing           ││
│ │ Certificate expiration reminder: [30] days         ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ [Search Customers...]                                  │
│ [+ Add Tax-Exempt Customer]                            │
│                                                        │
│ Tax-Exempt Customers:                                  │
│                                                        │
│ ┌────────────────────────────────────────────────────┐│
│ │ Customer          │ Type   │ Cert # │ Exp  │ [⋮]  ││
│ ├────────────────────────────────────────────────────┤│
│ │ ABC Corporation   │ B2B    │ TX-123 │ 2026 │ [⋮]  ││
│ │ Nonprofit Org     │ NPO    │ NY-456 │ 2025 │ [⋮]  ││
│ │ Government Agency │ Gov    │ CA-789 │ ∞    │ [⋮]  ││
│ │ School District   │ Edu    │ FL-321 │ 2027 │ [⋮]  ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ Product-Level Exemptions                               │
│                                                        │
│ ┌────────────────────────────────────────────────────┐│
│ │ Tax-Exempt Product Categories:                     ││
│ │                                                    ││
│ │ ☑ Prescription Medications (by federal law)       ││
│ │ ☑ Non-prescription Medications (state-specific)   ││
│ │ ☑ Groceries (state-specific)                      ││
│ │ ☑ Medical Equipment                                ││
│ │ ☐ Educational Materials                            ││
│ │ ☐ Agricultural Supplies                            ││
│ │                                                    ││
│ │ Note: Configure which states exempt these          ││
│ │ categories in Tax Rates settings.                  ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ Exemption by Use Case                                  │
│                                                        │
│ ┌────────────────────────────────────────────────────┐│
│ │ ☑ Resale Exemption (wholesale customers)          ││
│ │   Requires valid resale certificate                ││
│ │                                                    ││
│ │ ☑ Manufacturing Exemption                          ││
│ │   Raw materials for production                     ││
│ │                                                    ││
│ │ ☑ Nonprofit Organization Exemption                ││
│ │   501(c)(3) verification required                  ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Add Tax-Exempt Customer Modal
```
┌─── Add Tax-Exempt Customer ────────────────────────────┐
│                                                        │
│ Customer *                                             │
│ [Search and select customer...                      ▼]│
│                                                        │
│ Exemption Type *                                       │
│ ○ Resale (wholesale/reseller)                         │
│ ○ Nonprofit Organization                              │
│ ○ Government Entity                                   │
│ ○ Educational Institution                             │
│ ○ Other (specify)                                     │
│                                                        │
│ Tax Exemption Certificate                              │
│ Certificate Number *                                   │
│ [TX-123456                                          ]  │
│                                                        │
│ Issuing State/Region *                                 │
│ [Texas ▼]                                             │
│                                                        │
│ Valid In States (multi-select)                         │
│ ☑ Texas                                               │
│ ☑ All states (multi-state exemption)                  │
│ ☐ Specific states: [Select...]                        │
│                                                        │
│ Certificate Document *                                 │
│ [Upload PDF/Image]  or  [certificate.pdf ✓]          │
│                                                        │
│ Effective Dates                                        │
│ Issue Date: [Jan 1, 2024]                              │
│ Expiration: ○ [Dec 31, 2026]  ○ No expiration         │
│                                                        │
│ Exemption Scope                                        │
│ ○ All purchases exempt                                │
│ ○ Specific product categories [Select...]             │
│                                                        │
│ Verification Status                                    │
│ ○ Pending Verification                                │
│ ○ Verified                                            │
│ ○ Expired                                             │
│                                                        │
│ Notes (Internal)                                       │
│ [Additional notes about this exemption...           ]  │
│                                                        │
│ ───────────────────────────────────────────────────   │
│                                                        │
│ [Cancel]                            [Add Exemption]    │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Tab 5: Tax Services Integration

### Purpose
Connect to automated tax calculation services

### Layout
```
┌─── Tax Service Integration ────────────────────────────┐
│                                                        │
│ Automated Tax Services                                 │
│                                                        │
│ ┌────────────────────────────────────────────────────┐│
│ │ [Logo] TaxJar                       [Connect]       ││
│ │ Status: ○ Not Connected                            ││
│ │                                                    ││
│ │ Features:                                          ││
│ │ • Automatic tax rate calculation                   ││
│ │ • Real-time nexus monitoring                       ││
│ │ • Sales tax filing automation                      ││
│ │ • Multi-state compliance                           ││
│ │ • Transaction reporting                            ││
│ │                                                    ││
│ │ Pricing: Starting at $19/month                     ││
│ │ [Learn More]                                       ││
│ ├────────────────────────────────────────────────────┤│
│ │ [Logo] Avalara AvaTax              [Connect]       ││
│ │ Status: ○ Not Connected                            ││
│ │                                                    ││
│ │ Features:                                          ││
│ │ • Enterprise-grade tax engine                      ││
│ │ • Global tax compliance                            ││
│ │ • VAT/GST calculation                              ││
│ │ • Exemption certificate management                 ││
│ │ • Returns filing service                           ││
│ │                                                    ││
│ │ Pricing: Custom enterprise pricing                 ││
│ │ [Learn More]                                       ││
│ ├────────────────────────────────────────────────────┤│
│ │ [Logo] TaxCloud                     [Connect]       ││
│ │ Status: ○ Not Connected                            ││
│ │                                                    ││
│ │ Features:                                          ││
│ │ • Free tax calculation service                     ││
│ │ • SSUTA certified                                  ││
│ │ • Simplified tax compliance                        ││
│ │ • Basic reporting                                  ││
│ │                                                    ││
│ │ Pricing: Free (transaction fees apply)             ││
│ │ [Learn More]                                       ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ Manual Tax Calculation                                 │
│ ┌────────────────────────────────────────────────────┐│
│ │ ○ Continue using manual tax rates configured above││
│ │                                                    ││
│ │ Note: Manual calculation requires maintaining      ││
│ │ tax rates as jurisdictions change rates.           ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Connected Service Configuration
```
┌─── TaxJar Configuration ───────────────────────────────┐
│                                                        │
│ Status: ● Connected                                    │
│ Account: shop@yourstore.com                            │
│ Plan: Professional                                     │
│                                                        │
│ API Credentials                                        │
│ API Token *                                            │
│ [••••••••••••••••••••••••••••••••]                    │
│ [Test Connection]  ✓ Connection successful            │
│                                                        │
│ Configuration                                          │
│ ☑ Enable real-time tax calculation at checkout        │
│ ☑ Use TaxJar for refund calculations                  │
│ ☑ Sync transactions daily for reporting               │
│ ☑ Automatic nexus monitoring                          │
│                                                        │
│ Fallback Behavior                                      │
│ If TaxJar is unavailable:                              │
│ ○ Use last known rates (cached)                       │
│ ○ Use manual rates configured above                   │
│ ○ Display error, prevent checkout                     │
│                                                        │
│ Transaction Syncing                                    │
│ Last sync: 2 hours ago                                 │
│ Transactions synced: 2,456 (this month)                │
│ [Sync Now]  [View Sync Log]                           │
│                                                        │
│ Reporting & Filing                                     │
│ ☑ Enable AutoFile (automatic tax filing)              │
│   States enrolled: TX, CA, NY, FL, WA                  │
│   Next filing: Dec 20, 2025                            │
│   [Manage Filing Settings]                             │
│                                                        │
│ ───────────────────────────────────────────────────   │
│                                                        │
│ [Disconnect]     [Cancel]        [Save Configuration] │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## International VAT/GST

### VAT Configuration (European Union)
```
┌─── VAT Configuration (EU) ─────────────────────────────┐
│                                                        │
│ ☑ Enable EU VAT collection                            │
│                                                        │
│ Your VAT Registration                                  │
│ Home Country: [United Kingdom ▼]                      │
│ VAT Number: [GB 123456789                           ]  │
│ [Verify VAT Number]  ✓ Verified                       │
│                                                        │
│ VAT Rates                                              │
│ ○ Use standard EU rates (auto-updated)                │
│ ○ Configure custom rates by country                   │
│                                                        │
│ VAT MOSS (Mini One Stop Shop)                          │
│ ☑ Enable MOSS for simplified EU VAT filing            │
│   Registration: [GB-MOSS-123456789]                    │
│                                                        │
│ Digital Services VAT                                   │
│ ☑ Charge VAT based on customer location               │
│ ☑ Validate EU VAT numbers at checkout                 │
│ ☑ Exempt B2B transactions with valid VAT number       │
│                                                        │
│ VAT Display                                            │
│ ○ Show prices including VAT                           │
│ ○ Show prices excluding VAT (add at checkout)         │
│                                                        │
│ Brexit Settings                                        │
│ ☑ Northern Ireland Protocol rules apply               │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Tax Reporting

### Reports & Compliance
```
┌─── Tax Reports ────────────────────────────────────────┐
│                                                        │
│ Available Reports:                                     │
│                                                        │
│ • Sales Tax Summary                   [Generate]      │
│   By state, county, city                               │
│   Date range: Last 30 days                             │
│                                                        │
│ • Tax Collected by Jurisdiction       [Generate]      │
│   Detailed breakdown                                   │
│                                                        │
│ • Tax-Exempt Transactions             [Generate]      │
│   Certificate verification report                      │
│                                                        │
│ • Product Tax Class Report            [Generate]      │
│   Revenue by tax classification                        │
│                                                        │
│ • Nexus Status Report                 [Generate]      │
│   Economic nexus threshold tracking                    │
│                                                        │
│ Scheduled Reports                                      │
│ ┌────────────────────────────────────────────────────┐│
│ │ ☑ Email monthly sales tax summary                 ││
│ │   Recipients: accountant@yourstore.com             ││
│ │   Send on: 1st of each month                       ││
│ │                                                    ││
│ │ ☑ Quarterly tax filing reminder                    ││
│ │   Alert 7 days before due date                     ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Validation & Warnings

### Configuration Validation
- At least one tax rate or service must be configured
- Nexus states must have rates defined
- Tax class assignments validated
- Exemption certificates verified
- API credentials tested before enabling
- Rate effective dates cannot overlap

### Warnings
```
⚠ Warning: Economic Nexus Threshold Exceeded
You may now have tax collection obligations in
New Jersey based on sales volume.
[Review Nexus Status] [Dismiss]

⚠ Certificate Expiring Soon
5 customer tax exemption certificates expire
within 30 days. [View List]

⚠ Missing Tax Configuration
You have products without assigned tax class.
[Assign Tax Classes]
```

---

## Business Rules

- Tax rates must be between 0% and 100%
- Cannot delete tax class if products assigned
- Exemption certificates required for 0% tax
- International orders: destination-based tax
- Digital goods: Customer location rules
- Refunds: Tax refunded proportionally
- Tax included in discounts: Configurable

---

## Business Rules Applied
- BR-TX-001: Location-based tax calculation
- BR-TX-002: Product-specific tax rates
- BR-TX-003: Tax-exempt customer support
- BR-TX-004: International tax estimation
- BR-TX-005: Tax reporting data capture

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial comprehensive screen design |
