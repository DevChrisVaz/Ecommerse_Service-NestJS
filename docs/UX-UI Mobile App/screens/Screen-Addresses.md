# Addresses Screen

## Screen Metadata
**Platform**: Mobile App | **Screen ID**: MOB-ACC-003 | **Use Cases**: UC-008 | **User Types**: Customer, B2B | **Access**: Authenticated

## Screen Purpose
Manage saved shipping and billing addresses for faster checkout.

## User Stories
- View all saved addresses
- Add/edit/delete addresses
- Set default address
- Validate addresses

## Screen Layout
**Header**: Back, "Addresses", Add button
**Address List**: Cards with name, address, default badge, edit/delete icons
**Empty State**: "No addresses saved", Add Address CTA

## Components
```
AddressesScreen
├── Header (Back, Title, Add button)
├── Address List
│   └── Address Card (repeated)
│       ├── Address Label
│       ├── Full Address
│       ├── Default Badge
│       ├── Edit Icon
│       └── Delete Icon
└── Empty State
```

## States: List view, Edit mode, Adding new, Delete confirmation

## Interactive Elements
Add → Address form, Edit → Edit address, Delete → Confirm and remove, Set Default → Update default

## Related Screens
[Checkout Address](Screen-Checkout-Address.md), [Profile](Screen-Profile.md)

## Design Notes
Quick add from list, address validation, set default easily, swipe to delete

## Wireframe Reference
Mobile App Wireframes, Section 9.3: Address Management
