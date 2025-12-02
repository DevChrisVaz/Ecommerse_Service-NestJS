# Screen: Addresses Management

## Screen Metadata

| Attribute | Value |
|-----------|-------|
| **Platform** | Web App (Responsive) |
| **Screen ID** | WEB-ADDRESSES-001 |
| **Screen Name** | Addresses Management / Saved Addresses |
| **Related Use Cases** | UC-007 (Place Order), UC-012 (Manage Account), UC-014 (Guest Checkout) |
| **Related Business Requirements** | BR-CA-006, BR-CO-002, BR-CO-003, BR-CO-004 |
| **User Types** | Registered Customer, B2B Customer |
| **Access Level** | Authenticated users only |
| **Priority** | Critical - Essential for checkout optimization and user convenience |

---

## 1. Screen Purpose

The Addresses Management screen allows users to save and manage shipping and billing addresses:
- **View all saved addresses** in organized layout
- **Add new addresses** with validation
- **Edit existing addresses** with pre-filled form
- **Delete addresses** with confirmation
- **Set default address** for shipping/billing
- **Address validation** (format, completeness)
- **Quick selection** during checkout
- **B2B features** (multiple locations, departments)

---

## 2. User Stories

**As a registered customer, I want to:**
- Save multiple addresses for different shipping locations
- Set a default shipping address
- Set a default billing address
- Edit my addresses when I move
- Delete old addresses I no longer use
- Add nicknames to addresses (Home, Work, Mom's House)
- See which address is my default
- Use saved addresses during checkout without re-entering

**As a B2B customer, I want to:**
- Save multiple office/warehouse locations
- Assign addresses to departments
- Set billing address for invoicing
- Mark addresses as shipping-only or billing-only
- Add delivery instructions for each location
- Export address book to CSV

---

## 3. Screen Layout Structure

### Desktop Layout (≥992px)

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER                                                          │
│ [Logo] Categories Deals  [Search]  🛒(3) ♡(12) John ▼         │
├─────────────────────────────────────────────────────────────────┤
│ Home > My Account > Addresses                                   │
├──────────────┬──────────────────────────────────────────────────┤
│ SIDEBAR NAV  │ SAVED ADDRESSES (4)                              │
│              │                                                  │
│ Overview     │ [+ Add New Address]                              │
│ Orders       │                                                  │
│ Wishlist     │─────────────────────────────────────────────────│
│ Addresses    │                                                  │
│ ────────     │ ┌─────────────────────┬─────────────────────┐  │
│ Payment      │ │ 🏠 HOME (Default)   │ 💼 WORK             │  │
│ Subscription │ │                     │                     │  │
│              │ │ John Doe            │ John Doe            │  │
│ Profile      │ │ 123 Main Street     │ 456 Business Blvd   │  │
│ Settings     │ │ Apt 4B              │ Suite 200           │  │
│              │ │ Anytown, CA 12345   │ Commerce, CA 90001  │  │
│ Logout       │ │ United States       │ United States       │  │
│              │ │ +1 (234) 567-8900   │ +1 (234) 567-8901   │  │
│              │ │                     │                     │  │
│              │ │ ✓ Default Shipping  │                     │  │
│              │ │ ✓ Default Billing   │                     │  │
│              │ │                     │                     │  │
│              │ │ [Edit] [Delete]     │ [Edit] [Delete]     │  │
│              │ │ [Set as Default]    │ [Set as Default]    │  │
│              │ └─────────────────────┴─────────────────────┘  │
│              │                                                  │
│              │ ┌─────────────────────┬─────────────────────┐  │
│              │ │ 🏡 MOM'S HOUSE      │ 🏢 WAREHOUSE        │  │
│              │ │                     │                     │  │
│              │ │ Mary Doe            │ ShopApp Inc.        │  │
│              │ │ 789 Oak Avenue      │ 321 Industrial Way  │  │
│              │ │ Springfield, IL     │ Los Angeles, CA     │  │
│              │ │ 62701               │ 90015               │  │
│              │ │ United States       │ United States       │  │
│              │ │ +1 (555) 123-4567   │ +1 (800) 555-0199   │  │
│              │ │                     │                     │  │
│              │ │                     │ 🚚 Shipping Only    │  │
│              │ │                     │                     │  │
│              │ │ [Edit] [Delete]     │ [Edit] [Delete]     │  │
│              │ │ [Set as Default]    │ [Set as Default]    │  │
│              │ └─────────────────────┴─────────────────────┘  │
│              │                                                  │
└──────────────┴──────────────────────────────────────────────────┘
```

### Mobile Layout (<768px)

```
┌─────────────────────────┐
│ HEADER                  │
│ ← Addresses     + Add   │
├─────────────────────────┤
│ Saved Addresses (4)     │
├─────────────────────────┤
│ ┌─────────────────────┐ │
│ │ 🏠 HOME (Default)   │ │
│ │                     │ │
│ │ John Doe            │ │
│ │ 123 Main Street     │ │
│ │ Apt 4B              │ │
│ │ Anytown, CA 12345   │ │
│ │ United States       │ │
│ │ +1 (234) 567-8900   │ │
│ │                     │ │
│ │ ✓ Default Shipping  │ │
│ │ ✓ Default Billing   │ │
│ │                     │ │
│ │ [Edit] [Delete]     │ │
│ │ [Set as Default]    │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ 💼 WORK             │ │
│ │                     │ │
│ │ John Doe            │ │
│ │ 456 Business Blvd   │ │
│ │ Suite 200           │ │
│ │ Commerce, CA 90001  │ │
│ │ United States       │ │
│ │ +1 (234) 567-8901   │ │
│ │                     │ │
│ │ [Edit] [Delete]     │ │
│ │ [Set as Default]    │ │
│ └─────────────────────┘ │
│                         │
│ [+ Add New Address]     │
└─────────────────────────┘
```

### Add/Edit Address Modal/Form

```
┌─────────────────────────────────────────┐
│ Add New Address                    [✕] │
├─────────────────────────────────────────┤
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ Address Nickname (optional)       │  │
│ │ Home, Work, etc.                  │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ┌────────────────┬──────────────────┐  │
│ │ First Name *   │ Last Name *      │  │
│ │ John           │ Doe              │  │
│ └────────────────┴──────────────────┘  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ Street Address *                  │  │
│ │ 123 Main Street                   │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ Apt, Suite, Unit (optional)       │  │
│ │ Apt 4B                            │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ┌──────────────┬────────┬───────────┐  │
│ │ City *       │ State  │ ZIP Code *│  │
│ │ Anytown      │ CA ▼   │ 12345     │  │
│ └──────────────┴────────┴───────────┘  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ Country *                          │  │
│ │ United States ▼                   │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ Phone Number *                    │  │
│ │ +1 (234) 567-8900                 │  │
│ └───────────────────────────────────┘  │
│                                         │
│ ☐ Set as default shipping address      │
│ ☐ Set as default billing address        │
│ ☐ Use for shipping only                 │
│                                         │
│ ┌───────────────────────────────────┐  │
│ │ Delivery Instructions (optional)  │  │
│ │ Leave package at front door       │  │
│ └───────────────────────────────────┘  │
│                                         │
│ [Cancel]              [Save Address]    │
│                                         │
└─────────────────────────────────────────┘
```

---

## 4. Components Hierarchy

### Address List View
1. **Header**
   - Title: "Saved Addresses"
   - Count: "(4 addresses)"
   - Add New button (primary)

2. **Address Cards Grid** (2 columns desktop, 1 column mobile)
   - Repeating address cards
   - Empty state if no addresses

### Address Card
1. **Card Header**
   - Icon + Nickname: 🏠 HOME
   - Default badge: "(Default)" or "✓ Default Shipping"
   - Type badge: "🚚 Shipping Only"

2. **Address Details**
   - Full name
   - Street address line 1
   - Street address line 2 (if present)
   - City, State ZIP
   - Country
   - Phone number

3. **Default Indicators**
   - ✓ Default Shipping
   - ✓ Default Billing
   - Type restrictions

4. **Actions**
   - Edit button (secondary)
   - Delete button (danger/secondary)
   - Set as Default button/dropdown

### Add/Edit Address Form
1. **Form Header**
   - Title: "Add New Address" or "Edit Address"
   - Close button (X)

2. **Form Fields**
   - Address Nickname (optional text input)
   - First Name (required)
   - Last Name (required)
   - Street Address (required)
   - Apt/Suite/Unit (optional)
   - City (required)
   - State/Province (dropdown/autocomplete)
   - ZIP/Postal Code (required)
   - Country (dropdown, default: US)
   - Phone Number (required, formatted)

3. **Options**
   - Default shipping checkbox
   - Default billing checkbox
   - Shipping only checkbox
   - Delivery instructions (textarea)

4. **Form Actions**
   - Cancel button
   - Save Address button (primary)

### Delete Confirmation Modal
```
┌─────────────────────────────┐
│ Delete Address?             │
├─────────────────────────────┤
│ Are you sure you want to    │
│ delete this address?        │
│                             │
│ 🏠 HOME                     │
│ John Doe                    │
│ 123 Main Street             │
│ Anytown, CA 12345           │
│                             │
│ This action cannot be       │
│ undone.                     │
│                             │
│ [Cancel]    [Delete]        │
└─────────────────────────────┘
```

### Empty State
```
┌─────────────────────────────┐
│ No Saved Addresses          │
│                             │
│ 📍                          │
│                             │
│ Save addresses for faster   │
│ checkout and easier         │
│ shopping.                   │
│                             │
│ [Add Your First Address]    │
└─────────────────────────────┘
```

---

## 5. Screen States

### 5.1 Default State (With Addresses)
- Address cards displayed
- Default addresses marked
- All actions available

### 5.2 Empty State (No Addresses)
- Empty state message
- Add address CTA

### 5.3 Loading State
- Skeleton address cards
- Header loaded

### 5.4 Add Address Modal Open
- Form displayed
- All fields empty
- Save disabled until valid

### 5.5 Edit Address Modal Open
- Form pre-filled
- Title: "Edit Address"
- Save enabled

### 5.6 Form Validation Error
```
⚠️ Please fill in all required fields
   - Street address is required
   - ZIP code format invalid
```

### 5.7 Delete Confirmation
- Modal overlay
- Address details shown
- Confirm/cancel options

### 5.8 Address Saved (Toast)
```
✓ Address Saved Successfully
  [Dismiss]
```

### 5.9 Address Deleted (Toast with Undo)
```
✓ Address Deleted
  [Undo] [Dismiss]
```

### 5.10 Default Changed (Toast)
```
✓ Default Address Updated
  🏠 HOME is now your default shipping address
```

---

## 6. Interactive Elements

| Element | Interaction | Behavior |
|---------|-------------|----------|
| **Add New Address** | Click | Open add address modal/form |
| **Edit** | Click | Open edit modal with pre-filled data |
| **Delete** | Click | Show confirmation modal |
| **Set as Default** | Click | Set as default, update UI, show toast |
| **Save Address** | Click | Validate, submit, close modal, refresh list |
| **Cancel** | Click | Close modal, discard changes |
| **Delete Confirm** | Click | Delete address, close modal, update list |
| **Undo Delete** | Click | Restore deleted address |
| **Address Card** | Click | Select during checkout (if in checkout flow) |
| **Form Fields** | Type | Real-time validation |
| **Country Dropdown** | Change | Update state/province options |

---

## 7. Data Requirements

### 7.1 Data to Fetch

**Get All Addresses:**
```
GET /api/v1/addresses

Response:
{
  "addresses": [
    {
      "id": "addr-001",
      "nickname": "Home",
      "firstName": "John",
      "lastName": "Doe",
      "streetAddress1": "123 Main Street",
      "streetAddress2": "Apt 4B",
      "city": "Anytown",
      "state": "CA",
      "zipCode": "12345",
      "country": "US",
      "countryName": "United States",
      "phone": "+12345678900",
      "phoneFormatted": "+1 (234) 567-8900",
      "isDefaultShipping": true,
      "isDefaultBilling": true,
      "shippingOnly": false,
      "deliveryInstructions": "Leave at front door",
      "createdAt": "2025-01-15T10:00:00Z",
      "updatedAt": "2025-11-19T14:30:00Z"
    }
  ],
  "totalCount": 4
}
```

### 7.2 Data to Send

**Create Address:**
```
POST /api/v1/addresses
{
  "nickname": "Home",
  "firstName": "John",
  "lastName": "Doe",
  "streetAddress1": "123 Main Street",
  "streetAddress2": "Apt 4B",
  "city": "Anytown",
  "state": "CA",
  "zipCode": "12345",
  "country": "US",
  "phone": "+12345678900",
  "isDefaultShipping": true,
  "isDefaultBilling": true,
  "shippingOnly": false,
  "deliveryInstructions": "Leave at front door"
}

Response:
{
  "success": true,
  "address": {...},
  "message": "Address saved successfully"
}
```

**Update Address:**
```
PUT /api/v1/addresses/{addressId}
{
  // Same fields as create
}
```

**Delete Address:**
```
DELETE /api/v1/addresses/{addressId}

Response:
{
  "success": true,
  "message": "Address deleted successfully"
}
```

**Set Default Address:**
```
PUT /api/v1/addresses/{addressId}/set-default
{
  "type": "shipping" | "billing" | "both"
}
```

**Validate Address:**
```
POST /api/v1/addresses/validate
{
  "streetAddress1": "123 Main Street",
  "city": "Anytown",
  "state": "CA",
  "zipCode": "12345",
  "country": "US"
}

Response:
{
  "valid": true,
  "suggestions": [],
  "normalized": {
    "streetAddress1": "123 Main St",
    "city": "Anytown",
    "state": "CA",
    "zipCode": "12345-0001"
  }
}
```

---

## 8. Navigation

**Entry Points:**
- Account Dashboard → "Addresses" sidebar
- Checkout → "Manage Addresses"
- Header → "My Account" → "Addresses"
- Direct URL → `/account/addresses`

**Exit Points:**
- Sidebar → Other account pages
- During Checkout → Return to checkout with selection
- Add/Edit Modal → Close to list view

---

## 9. Responsive Behavior

### Mobile (<768px)
- Single column layout
- Full-screen modal for add/edit
- Simplified address cards
- Bottom sheet for delete confirmation
- Stack form fields vertically

### Tablet (768px-991px)
- 2-column grid
- Modal overlay for add/edit
- Compact form layout

### Desktop (≥992px)
- Sidebar navigation
- 2-column address grid
- Modal or slide-in panel for add/edit
- Inline confirmation for delete

### Large Desktop (≥1400px)
- 3-column grid
- More spacious layout

---

## 10. Platform-Specific Considerations

### SEO Optimization
- Page title: "Manage Addresses - My Account | ShopApp"
- No-index (private account page)
- Canonical URL: `/account/addresses`

### PWA Features
- Offline access to cached addresses
- Sync when online
- Add address offline, sync later

### Address Validation
- Real-time format validation
- API-based address verification (Google Maps, USPS, etc.)
- Normalize addresses
- Suggest corrections

### Auto-Fill Support
- Browser autofill compatible
- Proper autocomplete attributes
- Name, address, phone fields

### International Support
- Different address formats by country
- Province/State options per country
- ZIP/Postal code validation per country
- Phone number formatting per country

---

## 11. Accessibility Requirements (WCAG 2.1 AA)

### Semantic HTML
- `<form>` for address forms
- `<fieldset>` for grouped fields
- Proper `<label>` associations
- `<button>` for actions

### Keyboard Navigation
- Tab through all fields
- Enter to submit
- Escape to close modal
- Arrow keys in dropdowns

### Screen Reader Support
- ARIA labels for all inputs
- Live regions for success/error messages
- Address card structure announced
- Form validation announced

### Visual Accessibility
- High contrast for form fields
- Clear focus indicators
- Error messages visible
- Default badge clearly marked

---

## 12. Performance Considerations

### Loading Strategy
- Load addresses on page mount
- Lazy load address validation
- Prefetch country/state data

### Caching Strategy
- Cache address list (2 min TTL)
- Cache country/state data (1 hour)
- Optimistic UI updates

### Performance Targets
- LCP: <2.0s
- Form submission: <500ms
- Address validation: <300ms

---

## 13. Related Screens

- ← Account Dashboard
- ↔ Checkout (address selection)
- ← Profile Settings
- → Map View (future enhancement)

---

## 14. Design Notes

### Visual Hierarchy
- Default addresses: Most prominent
- Address details: Clear, scannable
- Actions: Accessible but not distracting

### Color Usage
- Default badge: Brand color or green
- Delete button: Red (danger)
- Edit button: Neutral
- Success: Green
- Error: Red

### Typography
- Nickname: 18px, bold
- Address: 14px, regular
- Labels: 12px, medium
- Default badge: 12px, medium

### Spacing
- Card padding: 20px
- Card margin: 16px
- Form field spacing: 16px
- Section spacing: 24px

### Icons
- 🏠 Home
- 💼 Work
- 🏡 House
- 🏢 Building/Warehouse
- 📍 Location
- ✓ Checkmark (default)
- 🚚 Shipping only

### Animations
- Card hover: Subtle shadow
- Modal: Fade in/slide up
- Delete: Fade out
- Success toast: Slide in
- Form validation: Shake on error

---

## 15. Acceptance Criteria

**Functional:**
- ✓ Users can add new addresses
- ✓ Users can edit existing addresses
- ✓ Users can delete addresses
- ✓ Users can set default shipping/billing
- ✓ Form validation works correctly
- ✓ Address cards display all info
- ✓ Delete requires confirmation
- ✓ Undo delete works (within timeout)
- ✓ Default addresses clearly marked

**Validation:**
- ✓ Required fields enforced
- ✓ Phone number format validated
- ✓ ZIP code format validated
- ✓ Address verification works

**Performance:**
- ✓ Page load <2s
- ✓ Form submission <500ms
- ✓ Smooth animations

**Accessibility:**
- ✓ WCAG 2.1 AA compliant
- ✓ Keyboard navigation functional
- ✓ Screen reader compatible

**Security:**
- ✓ Only show user's own addresses
- ✓ Validate all inputs server-side
- ✓ Sanitize address data

---

## 16. Form Validation Rules

| Field | Rules |
|-------|-------|
| **First Name** | Required, 2-50 chars, letters only |
| **Last Name** | Required, 2-50 chars, letters only |
| **Street Address** | Required, 5-100 chars |
| **City** | Required, 2-50 chars |
| **State** | Required, valid state code |
| **ZIP Code** | Required, valid format per country |
| **Country** | Required, valid ISO code |
| **Phone** | Required, valid format, 10-15 digits |
| **Nickname** | Optional, 2-30 chars |

---

## 17. B2B Enhancements

### Additional Fields
- Company Name
- Department
- Cost Center
- Attention To
- Tax ID/VAT Number
- Delivery Contact Name
- Delivery Contact Phone

### Additional Features
- Bulk import addresses (CSV)
- Export address book
- Address approval workflow
- Restricted shipping addresses
- Department-specific addresses

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial addresses management specification |

---

**Document Status**: ✅ Complete and Ready for Implementation
