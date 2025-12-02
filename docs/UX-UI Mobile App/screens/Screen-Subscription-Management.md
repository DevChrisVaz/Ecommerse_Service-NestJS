# Subscription Management Screen

## Screen Metadata
**Platform**: Mobile App | **Screen ID**: MOB-SUB-001 | **Use Cases**: UC-017 | **User Types**: Customer, B2B | **Access**: Authenticated

## Screen Purpose
Manage recurring subscriptions including frequency changes, pausing, and cancellation.

## User Stories
- View all active subscriptions
- Modify subscription frequency
- Pause or cancel subscriptions
- Update subscription payment method
- View subscription history

## Screen Layout
**Header**: Back, "Subscriptions"
**Active Subscriptions**: Cards with product, frequency, next delivery, manage button
**Paused Subscriptions**: Grayed out cards with resume option
**Subscription History**: Past deliveries, skip history
**Empty State**: "No subscriptions", Browse subscription products

## Components
```
SubscriptionManagementScreen
├── Header
├── Active Subscriptions Section
│   └── Subscription Card (repeated)
│       ├── Product Image & Name
│       ├── Frequency (Weekly, Monthly, etc.)
│       ├── Next Delivery Date
│       ├── Price
│       ├── Manage Button
│       └── Cancel Link
├── Paused Subscriptions Section
│   └── Paused Card (repeated)
│       └── Resume Button
├── Subscription History
│   └── History Item (repeated)
└── Empty State
```

## States: Active subscriptions, Paused, Modifying, Cancelling (with retention offer)

## Interactive Elements
Manage → Frequency/quantity change, Pause → Confirm pause, Cancel → Retention flow, Resume → Reactivate, Payment → Update method

## Related Screens
[Home](Screen-Home-LoggedIn.md), [Product Detail](Screen-Product-Detail.md), [Order History](Screen-Order-History.md), [Payment Methods](Screen-Payment-Methods.md)

## Business Logic Required
**Cancellation Flow**: Offer retention incentives? Immediate vs end-of-period cancellation? Refund policy for prepaid?

## Design Notes
Easy modification, clear next delivery, skip delivery option, pause duration, cancellation retention flow, payment failure recovery

## Wireframe Reference
Mobile App Wireframes, Section 11: Subscription Management
