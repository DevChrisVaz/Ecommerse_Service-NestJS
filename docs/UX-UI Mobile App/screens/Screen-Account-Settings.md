# Account Settings Screen

## Screen Metadata
**Platform**: Mobile App | **Screen ID**: MOB-ACC-006 | **Use Cases**: UC-006 | **User Types**: Customer, B2B | **Access**: Authenticated

## Screen Purpose
Manage personal information, preferences, and account settings.

## User Stories
- Edit personal information
- Update email/phone
- Change password
- Manage privacy settings
- Delete account

## Screen Layout

### Header: Back, "Account Settings"

### Settings Sections:
**Personal Information**: Name, Email, Phone, Date of Birth
**Login & Security**: Password, Two-Factor Auth, Biometric Login
**Preferences**: Language, Currency, Measurement Units
**Privacy**: Data sharing, Marketing emails, Analytics
**Notifications**: Push, Email, SMS preferences
**Account Management**: Download data, Delete account

## Components
```
AccountSettingsScreen
├── Header
├── Personal Info Section
├── Login & Security Section
├── Preferences Section
├── Privacy Section
├── Notifications Section
└── Account Management Section
```

## States: View, Edit, Saving, Delete Confirmation

## Interactive Elements
Edit buttons, toggles for preferences, save/cancel, delete account (with confirmation)

## Related Screens
[Profile](Screen-Profile.md), [Notifications](Screen-Notifications.md)

## Design Notes
Clear sections, dangerous actions (delete) require confirmation, privacy controls prominent

## Wireframe Reference
Mobile App Wireframes, Section 9.2: Account Settings
