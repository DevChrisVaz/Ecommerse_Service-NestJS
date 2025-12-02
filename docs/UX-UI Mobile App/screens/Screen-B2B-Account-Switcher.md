# B2B Account Switcher Screen

## Screen Metadata
**Platform**: Mobile App | **Screen ID**: MOB-B2B-006 | **Use Cases**: UC-012, UC-013 | **User Types**: B2B User (Multi-Account Manager) | **Access**: Authenticated B2B

## Screen Purpose
Allow B2B users to switch between multiple company accounts they manage.

## User Stories
- Switch between managed B2B accounts
- View account details at a glance
- Quick access to each account's features

## Screen Layout
**Header**: Back, "Switch Account"
**Current Account**: Highlighted card with checkmark
**Other Accounts List**: Cards with company name, account number, role, credit available
**Add Account**: Link to request access to additional accounts

## Components
```
B2BAccountSwitcherScreen
├── Header
├── Current Account Card (highlighted)
├── Other Accounts List
│   └── Account Card (repeated)
│       ├── Company Logo
│       ├── Company Name
│       ├── Account Number
│       ├── User Role
│       ├── Credit Available
│       └── Switch Button
└── Add Account Link
```

## States: Current account, Switching accounts, Loading new account context

## Interactive Elements
Account card tap → Switch to that account, Add Account → Request access form

## Related Screens
[Home B2B](Screen-Home-B2B.md), [B2B Account Management](Screen-Profile.md)

## Design Notes
Quick switching, account context preserved, role displayed, credit limits shown, seamless transition

## Wireframe Reference
Mobile App Wireframes, Section 10: B2B Features
