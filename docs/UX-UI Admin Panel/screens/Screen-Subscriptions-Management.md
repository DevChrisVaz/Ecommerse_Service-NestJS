# Admin Panel Screen: Subscriptions Management

## Screen Information
- **Screen ID**: ADMIN-SUB-001
- **Screen Name**: Subscriptions Management
- **Related Use Case**: UC-017 (Manage Subscription)
- **User Role**: Administrator, Store Manager, Customer Service
- **Access Level**: Requires subscription management permissions
- **Navigation Path**: Dashboard → Customers → Subscriptions

---

## Screen Purpose

Centralized subscription management for:
- Viewing all active, paused, and cancelled subscriptions
- Managing recurring billing and renewals
- Handling payment failures and retry logic
- Processing subscription modifications
- Analyzing subscription metrics and churn
- Managing subscription products and plans

---

## Screen Layout

```
┌──────────────────────────────────────────────────────────────────┐
│ Sidebar  │  Subscriptions                                        │
│          │                                                        │
│          │  Metrics Row                                           │
│          │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐         │
│          │  │Active  │ │Monthly │ │Churn   │ │Failed  │         │
│          │  │Subs    │ │Revenue │ │Rate    │ │Payments│         │
│          │  └────────┘ └────────┘ └────────┘ └────────┘         │
│          │                                                        │
│          │  [All] [Active] [Paused] [Cancelled] [Past Due]       │
│          │                                                        │
│          │  [Search Customer] [Filter] [Export]                  │
│          │                                                        │
│          │  Subscriptions Table                                   │
│          │  ┌──────────────────────────────────────────────────┐ │
│          │  │ Customer │ Plan │ Status │ Next Billing │ Actions ││
│          │  └──────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
```

---

## Metrics Cards

### Card 1: Active Subscriptions
- Value: 1,234
- Change: +45 new this month
- Icon: Refresh (blue gradient)
- Click: Filter to active

### Card 2: Monthly Recurring Revenue (MRR)
- Value: $45,231
- Change: +12% from last month
- Icon: Dollar sign (green gradient)
- Breakdown: Annual MRR projection

### Card 3: Churn Rate
- Value: 4.2%
- Target: <5% (on track)
- Icon: Trending down (orange)
- Last 30 days

### Card 4: Failed Payments
- Value: 23
- Status: Requires attention
- Icon: Warning (red gradient)
- Click: View failed payments

---

## Subscriptions Table Columns

**1. Customer** (220px)
```
[Avatar] Sarah Johnson
        sarah@email.com
        Customer #12345
```
- Avatar
- Name (clickable to profile)
- Email
- Customer ID

**2. Subscription ID** (140px)
```
SUB-2024-5678
```
- Unique identifier
- Monospace font
- Copy to clipboard

**3. Plan/Product** (180px)
```
Premium Monthly
Coffee Subscription
```
- Plan name
- Product name
- Tier badge (Basic/Pro/Premium)

**4. Billing Cycle** (120px)
```
Monthly
Every 30 days
```
- Frequency (Weekly, Monthly, Quarterly, Annually)
- Custom intervals shown

**5. Amount** (100px)
```
$29.99/mo
```
- Recurring price
- Per-period notation
- Currency symbol

**6. Status** (120px)
- Badge display:
  - **Active**: Green
  - **Paused**: Yellow
  - **Cancelled**: Gray
  - **Past Due**: Red
  - **Trial**: Blue

**7. Next Billing** (140px)
```
Dec 15, 2025
In 12 days
```
- Next billing date
- Countdown
- Overdue indicator if past due

**8. Total Revenue** (120px)
```
$359.88
(12 payments)
```
- Lifetime value
- Number of successful payments

**9. Actions** (80px)
- View Details
- Pause
- Cancel
- Update Payment
- More...

---

## Subscription Detail View

### Subscription Overview
```
┌─── Subscription Details ───────────────────────────────┐
│                                                        │
│ Subscription ID: SUB-2024-5678                         │
│ Status: ● Active                                       │
│                                                        │
│ Customer: Sarah Johnson                                │
│ Email: sarah@email.com                                 │
│ [View Customer Profile]                                │
│                                                        │
│ Plan: Premium Monthly                                  │
│ Product: Coffee Subscription - 2lb/month               │
│ Amount: $29.99/month                                   │
│                                                        │
│ Billing Cycle: Monthly (every 30 days)                 │
│ Started: Jan 15, 2024                                  │
│ Next Billing: Dec 15, 2025                             │
│                                                        │
│ Payment Method: Visa ending in 4242                    │
│ [Update Payment Method]                                │
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Subscription Timeline
```
┌─── Subscription History ───────────────────────────────┐
│                                                        │
│ ● Started - Jan 15, 2024                               │
│   Trial period: 14 days                                │
│                                                        │
│ ● First Payment - Jan 29, 2024                         │
│   $29.99 - Visa 4242                                   │
│                                                        │
│ ● Renewed - Feb 29, 2024                               │
│   $29.99 - Visa 4242                                   │
│                                                        │
│ ● Upgraded - Apr 15, 2024                              │
│   From: Basic → Premium                                │
│   Prorated amount: $12.50                              │
│                                                        │
│ ● Payment Failed - May 29, 2024                        │
│   Reason: Insufficient funds                           │
│   Retry scheduled                                      │
│                                                        │
│ ● Payment Retry Successful - May 31, 2024              │
│   $29.99 - Visa 4242                                   │
│                                                        │
│ ● Paused - Jul 15, 2024                                │
│   Customer initiated (vacation hold)                   │
│                                                        │
│ ● Resumed - Aug 15, 2024                               │
│   Billing resumes from Aug 15                          │
│                                                        │
│ [Load More History...]                                 │
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Billing History
```
┌─── Billing History ────────────────────────────────────┐
│                                                        │
│ Date         │ Amount  │ Status    │ Invoice │ Actions │
│ ─────────────┼─────────┼───────────┼─────────┼─────────│
│ Nov 15, 2025 │ $29.99  │ ✓ Paid    │ #5678   │ [View] ││
│ Oct 15, 2025 │ $29.99  │ ✓ Paid    │ #5677   │ [View] ││
│ Sep 15, 2025 │ $29.99  │ ✓ Paid    │ #5676   │ [View] ││
│ Aug 15, 2025 │ $29.99  │ ✓ Paid    │ #5675   │ [View] ││
│ Jun 15, 2025 │ $29.99  │ ✗ Failed  │ #5674   │ [Retry]││
│ May 15, 2025 │ $29.99  │ ✓ Paid    │ #5673   │ [View] ││
│                                                        │
│ Total Paid: $359.88 (12 successful payments)           │
│ [Download All Invoices]                                │
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Subscription Actions Panel
```
┌─── Actions ────────────────────────────────────────────┐
│                                                        │
│ Subscription Management                                │
│ [Pause Subscription]                                   │
│ [Cancel Subscription]                                  │
│ [Change Plan]                                          │
│ [Update Billing Cycle]                                 │
│                                                        │
│ Billing Management                                     │
│ [Update Payment Method]                                │
│ [Skip Next Billing]                                    │
│ [Change Billing Date]                                  │
│ [Apply Discount]                                       │
│                                                        │
│ Delivery/Product                                       │
│ [Update Shipping Address]                              │
│ [Modify Product Selection]                             │
│ [Change Quantity]                                      │
│                                                        │
│ Customer Communication                                 │
│ [Email Customer]                                       │
│ [Add Internal Note]                                    │
│ [View Support Tickets]                                 │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Subscription Workflows

### Workflow 1: Handle Failed Payment
1. Payment failure notification appears
2. Admin clicks failed payment alert
3. Views subscription detail
4. Checks payment method status
5. Options presented:
   - Auto-retry (scheduled)
   - Manual retry now
   - Request payment method update
   - Apply grace period
6. Admin selects action
7. Customer notified
8. Payment retried or updated
9. Status updates based on outcome

### Workflow 2: Process Cancellation Request
1. Customer requests cancellation
2. Request appears in "Pending Actions"
3. Admin opens subscription
4. Views cancellation reason
5. Options:
   - Approve immediately
   - Offer retention discount
   - Offer plan downgrade
   - Schedule end-of-period cancellation
6. Admin makes decision
7. System processes cancellation
8. Final invoice generated
9. Access continues until period end
10. Customer receives confirmation

### Workflow 3: Upgrade Subscription
1. Customer or admin initiates upgrade
2. New plan selected
3. Proration calculated:
   - Credit for unused time on current plan
   - Charge for new plan (prorated)
4. Payment method charged difference
5. Subscription updated immediately
6. New billing cycle starts
7. Invoice generated
8. Customer notified

### Workflow 4: Pause Subscription
1. Admin clicks "Pause Subscription"
2. Modal appears:
   - Pause duration (1, 2, 3 months, or custom)
   - Resume date selector
   - Notification checkbox
3. Admin confirms pause
4. Billing paused
5. No charges during pause
6. Access: Optional (continue or suspend)
7. Auto-resume scheduled
8. Customer notified

---

## Bulk Subscription Actions

When multiple subscriptions selected:
- Pause Selected
- Cancel Selected
- Change Plan (batch)
- Apply Discount
- Update Billing Cycle
- Export Subscription Data
- Send Renewal Reminders

---

## Subscription Analytics

### Subscription Metrics Dashboard
```
┌─── Subscription Metrics ───────────────────────────────┐
│                                                        │
│ Key Metrics (Last 30 Days):                            │
│ • New Subscriptions: 145 (+18%)                        │
│ • Cancelled: 52 (churn rate: 4.2%)                     │
│ • Upgrades: 34                                         │
│ • Downgrades: 12                                       │
│                                                        │
│ Revenue Metrics:                                       │
│ • MRR: $45,231 (+12%)                                  │
│ • ARR: $542,772                                        │
│ • Average Revenue Per User (ARPU): $36.64              │
│ • Customer Lifetime Value (LTV): $439.68               │
│                                                        │
│ Retention & Churn:                                     │
│ • 30-day retention: 96.2%                              │
│ • 90-day retention: 88.5%                              │
│ • 1-year retention: 72.3%                              │
│ • Voluntary churn: 3.1%                                │
│ • Involuntary churn: 1.1%                              │
│                                                        │
│ [View Detailed Analytics →]                            │
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Churn Analysis
```
┌─── Churn Reasons (Last 30 Days) ───────────────────────┐
│                                                        │
│ Cancellation Reasons:                                  │
│ 1. Too Expensive            28% (15 cancellations)    │
│ 2. Not Using Enough         22% (11 cancellations)    │
│ 3. Found Better Alternative 18% (9 cancellations)     │
│ 4. Quality Issues           15% (8 cancellations)     │
│ 5. No Longer Needed         12% (6 cancellations)     │
│ 6. Other                     5% (3 cancellations)     │
│                                                        │
│ At-Risk Subscriptions: 45                              │
│ • Paused >30 days: 12                                  │
│ • Multiple failed payments: 8                          │
│ • No engagement: 25                                    │
│                                                        │
│ [View At-Risk List] [Export Report]                    │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Filter Options

### Subscription Filters
- Status (Active, Paused, Cancelled, Trial, Past Due)
- Plan Type (Basic, Pro, Premium, Custom)
- Billing Cycle (Monthly, Quarterly, Annual)
- Payment Status (Current, Past Due, Failed)
- Start Date Range
- Next Billing Date Range
- Customer Segment
- Revenue Range (MRR contribution)
- At-Risk Status
- Trial Period Status

---

## Payment Retry Logic

### Automatic Retry Schedule
```
┌─── Payment Retry Configuration ────────────────────────┐
│                                                        │
│ Failed Payment Handling:                               │
│                                                        │
│ Retry Attempts:                                        │
│ • 1st Retry: 3 days after failure                      │
│ • 2nd Retry: 5 days after failure                      │
│ • 3rd Retry: 7 days after failure                      │
│                                                        │
│ Grace Period: 14 days                                  │
│ After grace period: Subscription suspended             │
│                                                        │
│ Customer Notifications:                                │
│ ☑ Email on payment failure                             │
│ ☑ Email before each retry                              │
│ ☑ Email on successful retry                            │
│ ☑ Email on subscription suspension                     │
│                                                        │
│ Dunning Management:                                    │
│ ☑ Enable smart retry timing                            │
│ ☑ Update payment method reminders                      │
│ ☑ Offer payment plan for past due                      │
│                                                        │
│ [Save Configuration]                                   │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Subscription Products Management

### Subscription Plans Configuration
```
┌─── Subscription Plans ─────────────────────────────────┐
│                                                        │
│ Available Plans:                                       │
│                                                        │
│ ┌────────────────────────────────────────────────────┐│
│ │ Basic Plan                             [Edit] [⋮]  ││
│ │ $19.99/month or $199/year (save 17%)               ││
│ │ • 100 items/month                                  ││
│ │ • Basic support                                    ││
│ │ Active Subscribers: 456                            ││
│ ├────────────────────────────────────────────────────┤│
│ │ Pro Plan                               [Edit] [⋮]  ││
│ │ $39.99/month or $399/year (save 17%)               ││
│ │ • 500 items/month                                  ││
│ │ • Priority support                                 ││
│ │ • Advanced features                                ││
│ │ Active Subscribers: 678                            ││
│ ├────────────────────────────────────────────────────┤│
│ │ Premium Plan                           [Edit] [⋮]  ││
│ │ $79.99/month or $799/year (save 17%)               ││
│ │ • Unlimited items                                  ││
│ │ • 24/7 support                                     ││
│ │ • All features                                     ││
│ │ Active Subscribers: 100                            ││
│ └────────────────────────────────────────────────────┘│
│                                                        │
│ [+ Create New Plan]                                    │
│                                                        │
└────────────────────────────────────────────────────────┘
```

---

## Business Rules

- Trial period: 7-30 days (configurable)
- Cancellation: Effective end of billing period
- Refunds: Prorated for annual plans only
- Downgrades: Effective next billing cycle
- Upgrades: Immediate with proration
- Payment retry: Up to 3 automatic attempts
- Grace period: 14 days before suspension
- Reactivation: Within 30 days without re-signup

---

## Business Rules Applied
- BR-SM-001: Recurring order generation
- BR-SM-002: Subscription modifications
- BR-SM-003: Renewal and cancellation
- BR-SM-004: Trial period management
- BR-SM-005: Payment retry logic
- BR-PM-006: Subscription pricing

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial comprehensive screen design |
