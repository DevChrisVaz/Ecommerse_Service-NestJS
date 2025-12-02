# Checkout Address Screen

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-CHK-004
- **Primary Use Case(s)**: UC-008 (Registered User Checkout)
- **Business Requirements**: BR-CO-002, BR-CA-004
- **User Types**: Customer, B2B User
- **Access Level**: Authenticated

## Screen Purpose
Dedicated screen for selecting or adding shipping/billing addresses during checkout. Provides address validation and quick selection from saved addresses.

## User Stories
- As a customer, I want to select from saved addresses so that checkout is faster
- As a user, I want to add a new address so that I can ship to different locations
- As a shopper, I want address validation so that my order isn't delayed

## Screen Layout Structure

### Header
- Back Button
- Title: "Shipping Address" or "Billing Address"

### Main Content
**Saved Addresses** (if available):
- List of saved addresses
- Each address card:
  - Label (Home, Work, etc.)
  - Full address
  - Edit icon
  - Delete icon
  - Default badge (if applicable)
  - Radio selection

**Add New Address Button**

**Address Form** (when adding/editing):
- Full Name
- Address Line 1
- Address Line 2 (optional)
- City
- State/Province dropdown
- ZIP/Postal Code
- Country dropdown
- Phone Number
- Save address checkbox
- Set as default checkbox

**Address Suggestions** (as typing):
- Google Places autocomplete
- Previous addresses

### Footer
- Use This Address button (primary)
- Cancel button

## Components Hierarchy
```
CheckoutAddressScreen
├── Header
├── Saved Addresses List
│   └── Address Card (repeated)
│       ├── Radio Selection
│       ├── Address Label
│       ├── Address Text
│       ├── Edit Icon
│       └── Delete Icon
├── Add New Address Button
├── Address Form (conditional)
│   ├── Name Input
│   ├── Address Line 1 Input (with autocomplete)
│   ├── Address Line 2 Input
│   ├── City Input
│   ├── State Dropdown
│   ├── ZIP Input
│   ├── Country Dropdown
│   ├── Phone Input
│   ├── Save Checkbox
│   └── Default Checkbox
└── Footer
    ├── Use Address Button
    └── Cancel Button
```

## Screen States

### Selection Mode
- Saved addresses displayed
- One selected (radio)
- Use Address enabled

### Add/Edit Mode
- Form displayed
- Inputs validated on blur
- Address suggestions shown
- Use Address enabled when valid

### Validation
- Real-time validation
- Address verification service
- Suggest corrections

### Error State
- Invalid address format
- Undeliverable address
- Missing required fields

## Interactive Elements

| Element | Type | Action | Result |
|---------|------|--------|--------|
| Back Button | Icon Button | Tap | Return to checkout |
| Address Card | Radio Card | Tap | Select address |
| Edit Icon | Icon Button | Tap | Open edit form |
| Delete Icon | Icon Button | Tap | Confirm delete, remove address |
| Add New Address | Button | Tap | Show address form |
| Address Input | Text Input | Type | Show suggestions, validate |
| State Dropdown | Dropdown | Tap | Select state/province |
| Country Dropdown | Dropdown | Tap | Select country |
| Use Address | Button | Tap | Return to checkout with selected address |
| Cancel | Button | Tap | Return without selecting |

## Data Requirements

### Data to Display
- Saved addresses list
- Country and state options
- Address suggestions

### Data to Collect
- Selected address or new address details
- Save preference
- Default preference

### Data Validation Rules
- Name: Required, 2-50 characters
- Address Line 1: Required
- City: Required
- State: Required (select from list)
- ZIP: Required, valid format for country
- Country: Required
- Phone: Valid format
- Address deliverability validation

## Navigation

### Entry Points
- Checkout Step 1 - Select Address
- Edit Address from Checkout Review
- Add Address from Account Settings

### Exit Points
- Use Address → Return to Checkout
- Cancel → Return to Checkout

## Platform-Specific Considerations

### Mobile App Specific
- Google Places API for autocomplete
- Location services for current address
- System address book import option
- Keyboard optimization (address, numeric for ZIP)
- Auto-capitalize address fields

## Accessibility Requirements
- Form labels for all inputs
- Error messages announced
- Focus on first error field
- Minimum touch targets

## Performance Considerations
- Debounced address autocomplete
- Cache address suggestions
- Validate address with service (Google, SmartyStreets)

## Related Screens
- [Checkout Screen](Screen-Checkout.md)
- [Addresses Management Screen](Screen-Addresses.md)

## Design Notes
- Quick selection from saved addresses
- Address autocomplete speeds entry
- Validation prevents shipping errors
- Option to save for future use
- Default address pre-selected
- Undeliverable address suggestions

## Wireframe Reference
- Mobile App Wireframes, Section 6.2: Address Selection
