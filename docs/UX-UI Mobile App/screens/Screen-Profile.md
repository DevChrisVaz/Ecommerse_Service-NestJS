# Profile Screen

## Screen Metadata
- **Platform**: Mobile App | **Screen ID**: MOB-ACC-001 | **Use Cases**: UC-006 (Customer Login) | **User Types**: Customer, B2B User | **Access**: Authenticated

## Screen Purpose
Central hub for account management, settings, orders, and personal information.

## User Stories
- View and edit account information
- Access order history and subscriptions
- Manage payment methods and addresses
- Update preferences and settings

## Screen Layout

### Header: Profile photo, Name, Email, Edit button

### Quick Stats: Orders, Wishlist items, Loyalty points

### Menu Sections:
**Account**: Personal Info, Addresses, Payment Methods, Preferences
**Orders**: Order History, Track Orders, Returns
**Shopping**: Wishlist, Recently Viewed
**B2B** (if applicable): Company Info, Team Members, Purchase Orders
**Settings**: Notifications, Privacy, Language, Help
**Actions**: Logout

## Components
```
ProfileScreen
├── Header (Profile photo, name, edit)
├── Quick Stats Row
├── Menu Sections
│   ├── Account Section (repeated items)
│   ├── Orders Section
│   ├── Shopping Section
│   ├── B2B Section (conditional)
│   └── Settings Section
└── Logout Button
```

## States: Logged In (default), B2B User (additional sections), Loading

## Interactive Elements
All menu items navigate to respective screens, Edit button → Edit Profile, Logout → Confirm and logout

## Related Screens
[Personal Info](Screen-Account-Settings.md), [Addresses](Screen-Addresses.md), [Payment Methods](Screen-Payment-Methods.md), [Order History](Screen-Order-History.md), [Wishlist](Screen-Wishlist.md)

## Design Notes
Clean navigation hub, quick access to frequent tasks, B2B-specific options, loyalty points display, profile completion progress

## Wireframe Reference
Mobile App Wireframes, Section 9: Profile & Account
