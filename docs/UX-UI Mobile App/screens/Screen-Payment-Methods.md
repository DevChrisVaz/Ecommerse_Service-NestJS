# Payment Methods Screen

## Screen Metadata
**Platform**: Mobile App | **Screen ID**: MOB-ACC-004 | **Use Cases**: UC-008 | **User Types**: Customer, B2B | **Access**: Authenticated

## Screen Purpose
Manage saved payment methods for faster checkout and subscriptions.

## User Stories
- View saved payment methods
- Add/remove cards
- Set default payment method
- Update card information

## Screen Layout
**Header**: Back, "Payment Methods", Add button
**Payment List**: Cards with brand, last 4 digits, expiry, default badge, edit/delete
**Empty State**: "No payment methods", Add Card CTA

## Components
```
PaymentMethodsScreen
├── Header (Back, Title, Add)
├── Payment List
│   └── Card Item (repeated)
│       ├── Brand Icon
│       ├── Masked Number
│       ├── Expiry
│       ├── Default Badge
│       └── Edit/Delete
└── Empty State
```

## States: List, Adding card, Editing, Delete confirmation

## Interactive Elements
Add → Card form, Edit → Update, Delete → Confirm, Set Default → Update

## Related Screens
[Checkout Payment](Screen-Checkout-Payment.md), [Profile](Screen-Profile.md)

## Design Notes
Secure display, PCI compliance, default selection, expiry warnings

## Wireframe Reference
Mobile App Wireframes, Section 9.4: Payment Methods
