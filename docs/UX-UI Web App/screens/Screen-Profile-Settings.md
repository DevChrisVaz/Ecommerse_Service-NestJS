# Screen: Profile Settings

## Screen Metadata

| Attribute | Value |
|-----------|-------|
| **Platform** | Web App (Responsive) |
| **Screen ID** | WEB-PROFILE-001 |
| **Screen Name** | Profile Settings / Account Settings |
| **Related Use Cases** | UC-012 (Manage Account), UC-006 (Customer Login) |
| **Related Business Requirements** | BR-CA-001 to BR-CA-006 |
| **User Types** | Registered Customer, B2B Customer |
| **Access Level** | Authenticated users only |
| **Priority** | High - Essential for personalization and account management |

---

## 1. Screen Purpose

The Profile Settings screen allows users to manage their personal information, preferences, and account settings:
- **Personal information** (name, email, phone, profile photo)
- **Account preferences** (language, currency, timezone)
- **Communication preferences** (email, SMS, push notifications)
- **Privacy settings** (data sharing, visibility)
- **Security settings** (password change, 2FA, sessions)
- **Marketing preferences** (newsletters, promotions)
- **Account deletion** (with confirmation)
- **B2B settings** (company info, role, departments)

---

## 2. User Stories

**As a registered customer, I want to:**
- Update my personal information when it changes
- Change my email or phone number
- Upload a profile photo
- Set my preferred language and currency
- Control which notifications I receive
- Manage my privacy settings
- Change my password
- Enable two-factor authentication
- View active sessions and log out remotely
- Delete my account if needed

**As a B2B customer, I want to:**
- Update company information
- Manage my role and department
- Set approval preferences
- Configure invoice delivery
- Manage team member settings (if admin)

---

## 3. Screen Layout Structure

### Desktop Layout (≥992px)

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER                                                          │
│ [Logo] Categories Deals  [Search]  🛒(3) ♡(12) John ▼         │
├─────────────────────────────────────────────────────────────────┤
│ Home > My Account > Profile Settings                            │
├──────────────┬──────────────────────────────────────────────────┤
│ SIDEBAR NAV  │ PROFILE SETTINGS                                 │
│              │                                                  │
│ Overview     │ ┌────────────────────────────────────────────┐  │
│ Orders       │ │ PERSONAL INFORMATION                       │  │
│ Wishlist     │ │                                            │  │
│ Addresses    │ │ [Photo]  John Doe                          │  │
│ Payment      │ │ 👤       Member since Nov 2023             │  │
│ Subscription │ │          [Change Photo] [Remove]           │  │
│              │ │                                            │  │
│ Profile      │ │ ┌────────────┬─────────────┐              │  │
│ ────────     │ │ │First Name *│Last Name *  │              │  │
│ Settings     │ │ │John        │Doe          │              │  │
│              │ │ └────────────┴─────────────┘              │  │
│ Logout       │ │                                            │  │
│              │ │ ┌──────────────────────────┐              │  │
│              │ │ │Email Address *           │              │  │
│              │ │ │user@example.com   ✓      │              │  │
│              │ │ └──────────────────────────┘              │  │
│              │ │                                            │  │
│              │ │ ┌──────────────────────────┐              │  │
│              │ │ │Phone Number              │              │  │
│              │ │ │+1 (234) 567-8900         │              │  │
│              │ │ └──────────────────────────┘              │  │
│              │ │                                            │  │
│              │ │ [Save Changes]                             │  │
│              │ └────────────────────────────────────────────┘  │
│              │                                                  │
│              │ ┌────────────────────────────────────────────┐  │
│              │ │ PREFERENCES                                │  │
│              │ │                                            │  │
│              │ │ Language: [English ▼]                      │  │
│              │ │ Currency: [USD ($) ▼]                      │  │
│              │ │ Timezone: [PST (UTC-8) ▼]                  │  │
│              │ │                                            │  │
│              │ │ [Save Preferences]                         │  │
│              │ └────────────────────────────────────────────┘  │
│              │                                                  │
│              │ ┌────────────────────────────────────────────┐  │
│              │ │ NOTIFICATIONS                              │  │
│              │ │                                            │  │
│              │ │ Email Notifications                        │  │
│              │ │ ☑ Order updates                            │  │
│              │ │ ☑ Shipping notifications                   │  │
│              │ │ ☑ Promotions and offers                    │  │
│              │ │ ☐ Product recommendations                  │  │
│              │ │                                            │  │
│              │ │ SMS Notifications                          │  │
│              │ │ ☑ Order confirmations                      │  │
│              │ │ ☑ Delivery updates                         │  │
│              │ │ ☐ Marketing messages                       │  │
│              │ │                                            │  │
│              │ │ Push Notifications                         │  │
│              │ │ ☑ Price drops on wishlist                  │  │
│              │ │ ☑ Back in stock alerts                     │  │
│              │ │                                            │  │
│              │ │ [Save Notification Settings]               │  │
│              │ └────────────────────────────────────────────┘  │
│              │                                                  │
│              │ ┌────────────────────────────────────────────┐  │
│              │ │ SECURITY                                   │  │
│              │ │                                            │  │
│              │ │ Password                                   │  │
│              │ │ Last changed: 30 days ago                  │  │
│              │ │ [Change Password]                          │  │
│              │ │                                            │  │
│              │ │ Two-Factor Authentication                  │  │
│              │ │ ✓ Enabled (SMS)                            │  │
│              │ │ [Manage 2FA]                               │  │
│              │ │                                            │  │
│              │ │ Active Sessions (3)                        │  │
│              │ │ • This device (Chrome, MacOS)              │  │
│              │ │ • iPhone 15 Pro (Mobile App)               │  │
│              │ │ • Work Computer (Chrome, Windows)          │  │
│              │ │ [View All Sessions]                        │  │
│              │ └────────────────────────────────────────────┘  │
│              │                                                  │
│              │ ┌────────────────────────────────────────────┐  │
│              │ │ PRIVACY                                    │  │
│              │ │                                            │  │
│              │ │ ☑ Allow order history for recommendations  │  │
│              │ │ ☐ Share data with partners                 │  │
│              │ │ ☑ Keep browsing history                    │  │
│              │ │                                            │  │
│              │ │ [Download My Data] [Delete Account]        │  │
│              │ └────────────────────────────────────────────┘  │
└──────────────┴──────────────────────────────────────────────────┘
```

### Mobile Layout (<768px)

```
┌─────────────────────────┐
│ HEADER                  │
│ ← Profile Settings      │
├─────────────────────────┤
│ PERSONAL INFO           │
│ ┌─────────────────────┐ │
│ │ [Photo] 👤          │ │
│ │ John Doe            │ │
│ │ Member since 2023   │ │
│ │ [Change] [Remove]   │ │
│ └─────────────────────┘ │
│                         │
│ First Name *            │
│ [John          ]        │
│                         │
│ Last Name *             │
│ [Doe           ]        │
│                         │
│ Email Address * ✓       │
│ [user@example.com]      │
│                         │
│ Phone Number            │
│ [+1 234 567 8900]       │
│                         │
│ [Save Changes]          │
│                         │
├─────────────────────────┤
│ PREFERENCES             │
│ Language: [English ▼]   │
│ Currency: [USD ▼]       │
│ Timezone: [PST ▼]       │
│ [Save]                  │
│                         │
├─────────────────────────┤
│ NOTIFICATIONS           │
│ Email                   │
│ ☑ Order updates         │
│ ☑ Shipping              │
│ ☑ Promotions            │
│                         │
│ SMS                     │
│ ☑ Order confirmations   │
│ ☑ Delivery updates      │
│                         │
│ [Save]                  │
│                         │
├─────────────────────────┤
│ SECURITY                │
│ Password                │
│ Changed 30 days ago     │
│ [Change Password]       │
│                         │
│ 2FA: ✓ Enabled          │
│ [Manage]                │
│                         │
│ Active Sessions (3)     │
│ [View All]              │
│                         │
├─────────────────────────┤
│ PRIVACY                 │
│ ☑ Recommendations       │
│ ☐ Share data            │
│ ☑ Browsing history      │
│                         │
│ [Download My Data]      │
│ [Delete Account]        │
└─────────────────────────┘
```

---

## 4. Components Hierarchy

### Personal Information Section
1. **Profile Photo**
   - Avatar display (150x150px)
   - Upload/Change button
   - Remove button
   - Format support: JPG, PNG (max 5MB)

2. **Name Fields**
   - First name (required)
   - Last name (required)
   - Display name (optional)

3. **Contact Information**
   - Email address (required, verified)
   - Phone number (optional, with country code)
   - Verification badges

4. **Membership Info** (read-only)
   - Member since date
   - Membership tier
   - Customer ID

### Preferences Section
1. **Language Selector**
   - Dropdown: English, Spanish, French, etc.
   - Affects UI language

2. **Currency Selector**
   - Dropdown: USD, EUR, GBP, etc.
   - Affects pricing display

3. **Timezone Selector**
   - Dropdown: PST, EST, UTC, etc.
   - Affects timestamps

### Notifications Section
1. **Email Notifications**
   - Order updates (checkbox)
   - Shipping notifications (checkbox)
   - Promotions (checkbox)
   - Product recommendations (checkbox)
   - Newsletter (checkbox)

2. **SMS Notifications**
   - Order confirmations (checkbox)
   - Delivery updates (checkbox)
   - Marketing messages (checkbox)

3. **Push Notifications**
   - Price drops (checkbox)
   - Back in stock (checkbox)
   - Order updates (checkbox)

### Security Section
1. **Password Management**
   - Last changed date
   - Change password button
   - Password strength requirements

2. **Two-Factor Authentication**
   - Status indicator
   - Enable/Disable toggle
   - Method selection (SMS, Authenticator App)
   - Backup codes

3. **Active Sessions**
   - List of devices
   - Last active timestamp
   - Location (if available)
   - Log out button per session
   - Log out all devices

### Privacy Section
1. **Data Preferences**
   - Use for recommendations (checkbox)
   - Share with partners (checkbox)
   - Keep browsing history (checkbox)

2. **Data Management**
   - Download my data (GDPR)
   - Delete account (with confirmation)

### Account Deletion Modal
```
┌─────────────────────────────┐
│ Delete Account?             │
├─────────────────────────────┤
│ ⚠️ This action cannot be   │
│    undone                   │
│                             │
│ Deleting your account will: │
│ • Remove all personal data  │
│ • Cancel active orders      │
│ • Delete saved addresses    │
│ • Remove payment methods    │
│ • Delete order history      │
│                             │
│ To confirm, type:           │
│ DELETE MY ACCOUNT           │
│ ┌─────────────────────────┐ │
│ │                         │ │
│ └─────────────────────────┘ │
│                             │
│ [Cancel]  [Delete Account]  │
└─────────────────────────────┘
```

---

## 5. Screen States

### 5.1 Default State
- All fields populated with user data
- Verified email badge shown
- Current settings displayed

### 5.2 Edit Mode
- Fields editable
- Save/Cancel buttons active
- Validation on blur

### 5.3 Saving State
```
[Saving... ⟳]
```

### 5.4 Success State (Toast)
```
✓ Profile Updated Successfully
  [Dismiss]
```

### 5.5 Error State
```
⚠️ Unable to Save Changes
   Please check the following:
   - Email address already in use
   - Phone number format invalid
```

### 5.6 Email Verification Pending
```
⚠️ Email Not Verified
   We sent a verification email to user@example.com
   [Resend Email] [Change Email]
```

### 5.7 2FA Setup Modal
```
┌─────────────────────────────┐
│ Enable Two-Factor Auth      │
├─────────────────────────────┤
│ Choose your method:         │
│                             │
│ ○ SMS (Text Message)        │
│   Send code to +1 234...    │
│                             │
│ ○ Authenticator App         │
│   Use Google Auth, Authy... │
│                             │
│ [Continue]                  │
└─────────────────────────────┘
```

---

## 6. Interactive Elements

| Element | Interaction | Behavior |
|---------|-------------|----------|
| **Change Photo** | Click | Open file picker, validate, upload |
| **Remove Photo** | Click | Delete photo, show default avatar |
| **Input Fields** | Type | Real-time validation, debounced |
| **Email Field** | Change | Show verification warning, send code |
| **Save Changes** | Click | Validate, submit, show toast |
| **Change Password** | Click | Navigate to password change flow |
| **Manage 2FA** | Click | Open 2FA management modal |
| **View All Sessions** | Click | Navigate to sessions page |
| **Download My Data** | Click | Generate export, download ZIP |
| **Delete Account** | Click | Show confirmation modal |
| **Notification Toggle** | Click | Toggle setting, auto-save |
| **Language/Currency** | Change | Update preference, reload page |

---

## 7. Data Requirements

### 7.1 Data to Fetch

**Profile Data:**
```
GET /api/v1/profile

Response:
{
  "user": {
    "id": "user-456",
    "firstName": "John",
    "lastName": "Doe",
    "displayName": "John D.",
    "email": "user@example.com",
    "emailVerified": true,
    "phone": "+12345678900",
    "phoneVerified": true,
    "profilePhoto": "https://cdn.example.com/avatars/user-456.jpg",
    "memberSince": "2023-11-01",
    "membershipTier": "gold",
    "customerId": "CUST-123456",
    "preferences": {
      "language": "en",
      "currency": "USD",
      "timezone": "America/Los_Angeles"
    },
    "notifications": {
      "email": {
        "orderUpdates": true,
        "shipping": true,
        "promotions": true,
        "recommendations": false
      },
      "sms": {
        "orderConfirmations": true,
        "deliveryUpdates": true,
        "marketing": false
      },
      "push": {
        "priceDrops": true,
        "backInStock": true,
        "orderUpdates": true
      }
    },
    "privacy": {
      "useForRecommendations": true,
      "shareWithPartners": false,
      "keepBrowsingHistory": true
    },
    "security": {
      "passwordLastChanged": "2024-10-19T10:00:00Z",
      "twoFactorEnabled": true,
      "twoFactorMethod": "sms",
      "activeSessions": 3
    }
  }
}
```

### 7.2 Data to Send

**Update Profile:**
```
PUT /api/v1/profile
{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+12345678900"
}
```

**Update Email:**
```
PUT /api/v1/profile/email
{
  "email": "newemail@example.com",
  "password": "current_password"
}

Response:
{
  "success": true,
  "message": "Verification email sent to newemail@example.com"
}
```

**Upload Profile Photo:**
```
POST /api/v1/profile/photo
Content-Type: multipart/form-data

photo: [file]

Response:
{
  "success": true,
  "photoUrl": "https://cdn.example.com/avatars/user-456.jpg"
}
```

**Update Preferences:**
```
PUT /api/v1/profile/preferences
{
  "language": "en",
  "currency": "USD",
  "timezone": "America/Los_Angeles"
}
```

**Update Notifications:**
```
PUT /api/v1/profile/notifications
{
  "email": {...},
  "sms": {...},
  "push": {...}
}
```

**Delete Account:**
```
DELETE /api/v1/profile
{
  "password": "current_password",
  "confirmation": "DELETE MY ACCOUNT"
}
```

---

## 8. Navigation

**Entry Points:**
- Account Dashboard → "Profile" sidebar
- Header → "My Account" → "Profile Settings"
- Direct URL → `/account/profile`

**Exit Points:**
- Change Password → Password change flow
- Manage 2FA → 2FA setup flow
- View Sessions → Active sessions page
- Delete Account → Account deleted → Homepage (logged out)

---

## 9. Responsive Behavior

### Mobile (<768px)
- Accordion/tabs for sections
- Stacked form fields
- Full-width buttons
- Simplified session list

### Desktop (≥992px)
- Sidebar navigation
- Multi-column forms
- Inline editing
- Full session details

---

## 10. Platform-Specific Considerations

### Photo Upload
- Client-side image resize before upload
- Crop tool for square aspect ratio
- Format conversion (to WebP)
- CDN upload with signed URLs

### Email Verification
- Send verification code
- 6-digit code entry
- 15-minute expiration
- Rate limiting (3 attempts)

### Security
- Require password for sensitive changes (email, 2FA)
- Log security events
- Session management
- CSRF protection

---

## 11. Accessibility Requirements (WCAG 2.1 AA)

### Semantic HTML
- `<form>` for each section
- Proper `<fieldset>` grouping
- `<legend>` for sections
- Labels for all inputs

### Keyboard Navigation
- Tab through all fields
- Enter to submit forms
- Escape to cancel modals

### Screen Reader Support
- Section headings announced
- Verification status announced
- Success/error messages announced
- Checkbox states clear

---

## 12. Performance Considerations

### Loading Strategy
- Load profile data on mount
- Lazy load photo uploader
- Debounced auto-save (2s)

### Caching Strategy
- Cache profile data (5 min TTL)
- Optimistic UI updates
- Background sync

### Performance Targets
- LCP: <2.0s
- Photo upload: <3s
- Form submission: <500ms

---

## 13. Acceptance Criteria

**Functional:**
- ✓ Users can update all profile fields
- ✓ Email changes require verification
- ✓ Photo upload works with validation
- ✓ Preferences save and apply
- ✓ Notification settings save
- ✓ Password change works
- ✓ 2FA can be enabled/disabled
- ✓ Account deletion requires confirmation
- ✓ Data export generates complete file

**Security:**
- ✓ Sensitive changes require password
- ✓ Email verification enforced
- ✓ Session management secure
- ✓ Photo uploads scanned for malware

**Performance:**
- ✓ Page load <2s
- ✓ Form submission <500ms
- ✓ Photo upload <3s

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial profile settings specification |

---

**Document Status**: ✅ Complete and Ready for Implementation
