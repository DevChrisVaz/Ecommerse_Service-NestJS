# Screen: Registration

## Screen Metadata

| Attribute | Value |
|-----------|-------|
| **Platform** | Web App (Responsive) |
| **Screen ID** | WEB-AUTH-002 |
| **Screen Name** | Registration / Sign Up / Create Account |
| **Related Use Cases** | UC-009 (Create Account), UC-012 (B2B Account Creation) |
| **Related Business Requirements** | BR-CA-001, BR-CA-002, BR-CA-003, BR-CS-001, BR-CS-003 |
| **User Types** | Guest (becoming registered), Prospective B2C Customer, Prospective B2B Customer |
| **Access Level** | Public (unauthenticated users) |
| **Priority** | Critical - User acquisition and onboarding |

---

## 1. Screen Purpose

The Registration screen enables new customers to create an account, providing:
- **Account creation** with email/password or social registration
- **Profile information** collection (name, contact details)
- **Account type selection** (B2C personal vs B2B business)
- **Email verification** initiation
- **Terms acceptance** and privacy compliance
- **Marketing opt-in** options
- **Immediate benefits** (welcome discount, saved cart)
- **Seamless onboarding** with minimal friction

---

## 2. User Stories

**As a new customer, I want to:**
- Create an account quickly and easily
- Use social login to skip manual registration
- Understand the benefits of having an account
- Save my cart items when I register
- Receive a welcome discount or incentive
- Know my data is secure and private
- Verify my email address easily

**As a guest who just made a purchase, I want to:**
- Create an account to track my order
- Have my order and shipping info pre-filled
- Access my order history immediately
- Not have to re-enter all my information

**As a business customer, I want to:**
- Register a company account
- Provide company information (name, tax ID)
- Request NET payment terms
- Access B2B pricing and features
- Add team members to my account later

**As any user, I want to:**
- Know exactly what information is required
- See password strength requirements clearly
- Understand what emails I'll receive
- Be able to opt out of marketing emails
- Complete registration in minimal steps

---

## 3. Screen Layout Structure

### Desktop Layout (≥992px)

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER (Simplified)                                             │
│ [Logo]                         Already have an account? Sign in │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│         ┌─────────────────────────────────────┐                │
│         │                                     │                │
│         │     Create Your Account             │                │
│         │     Get 10% off your first order    │                │
│         │                                     │                │
│         │  ┌─────────────────────────────────┐│                │
│         │  │ 🔵 Continue with Google         ││                │
│         │  └─────────────────────────────────┘│                │
│         │  ┌─────────────────────────────────┐│                │
│         │  │ 📘 Continue with Facebook       ││                │
│         │  └─────────────────────────────────┘│                │
│         │  ┌─────────────────────────────────┐│                │
│         │  │ 🍎 Continue with Apple          ││                │
│         │  └─────────────────────────────────┘│                │
│         │                                     │                │
│         │  ──────── OR ────────               │                │
│         │                                     │                │
│         │  Account Type                       │                │
│         │  ○ Personal Account                 │                │
│         │  ○ Business Account                 │                │
│         │                                     │                │
│         │  ┌─────────────────────────────────┐│                │
│         │  │ First Name *                    ││                │
│         │  └─────────────────────────────────┘│                │
│         │  ┌─────────────────────────────────┐│                │
│         │  │ Last Name *                     ││                │
│         │  └─────────────────────────────────┘│                │
│         │  ┌─────────────────────────────────┐│                │
│         │  │ Email Address *                 ││                │
│         │  └─────────────────────────────────┘│                │
│         │  ┌─────────────────────────────────┐│                │
│         │  │ Phone Number (Optional)         ││                │
│         │  └─────────────────────────────────┘│                │
│         │                                     │                │
│         │  ┌─────────────────────────────────┐│                │
│         │  │ Password *            [👁 Show] ││                │
│         │  └─────────────────────────────────┘│                │
│         │  Password strength: [████░░]        │                │
│         │  • At least 8 characters            │                │
│         │  • One uppercase letter             │                │
│         │  • One number                       │                │
│         │                                     │                │
│         │  ┌─────────────────────────────────┐│                │
│         │  │ Confirm Password *    [👁 Show] ││                │
│         │  └─────────────────────────────────┘│                │
│         │                                     │                │
│         │  ☑ I agree to the Terms of Service │                │
│         │     and Privacy Policy              │                │
│         │                                     │                │
│         │  ☐ Send me exclusive deals and      │                │
│         │     updates (optional)              │                │
│         │                                     │                │
│         │  ┌─────────────────────────────────┐│                │
│         │  │     Create Account              ││                │
│         │  └─────────────────────────────────┘│                │
│         │                                     │                │
│         │  🔒 Your information is secure      │                │
│         │                                     │                │
│         └─────────────────────────────────────┘                │
│                                                                 │
│         ┌─────────────────────────────────────┐                │
│         │  Member Benefits                    │                │
│         │  ✓ Track your orders easily         │                │
│         │  ✓ Faster checkout                  │                │
│         │  ✓ Exclusive member discounts       │                │
│         │  ✓ Early access to sales            │                │
│         │  ✓ Birthday rewards                 │                │
│         │  ✓ Free shipping on all orders      │                │
│         └─────────────────────────────────────┘                │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Mobile Layout (<768px)

```
┌─────────────────────────┐
│ HEADER                  │
│ ← [Logo]   Have account?│
│            Sign in       │
├─────────────────────────┤
│ Create Your Account     │
│ Get 10% off first order │
│                         │
│ ┌─────────────────────┐ │
│ │ 🔵 Google           │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ 📘 Facebook         │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ 🍎 Apple            │ │
│ └─────────────────────┘ │
│                         │
│ ──────── OR ────────    │
│                         │
│ Account Type            │
│ ○ Personal              │
│ ○ Business              │
│                         │
│ ┌─────────────────────┐ │
│ │ First Name *        │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ Last Name *         │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ Email Address *     │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ Phone (Optional)    │ │
│ └─────────────────────┘ │
│                         │
│ ┌─────────────────────┐ │
│ │ Password *    [👁]  │ │
│ └─────────────────────┘ │
│ Strength: [████░░]      │
│ • 8+ characters         │
│ • Uppercase             │
│ • Number                │
│                         │
│ ┌─────────────────────┐ │
│ │ Confirm Pass * [👁] │ │
│ └─────────────────────┘ │
│                         │
│ ☑ I agree to Terms &    │
│   Privacy Policy        │
│                         │
│ ☐ Send me deals         │
│   (optional)            │
│                         │
│ ┌─────────────────────┐ │
│ │ Create Account      │ │
│ └─────────────────────┘ │
│                         │
│ 🔒 Secure signup        │
│                         │
│ Member Benefits         │
│ ✓ Track orders          │
│ ✓ Faster checkout       │
│ ✓ Exclusive discounts   │
│ ✓ Early access to sales │
│                         │
└─────────────────────────┘
```

---

## 4. Components Hierarchy

### Page Header
1. **Logo** (left)
   - Clickable, returns to homepage
   - Maintains cart context if from checkout

2. **Sign In Link** (right)
   - "Already have an account? Sign in"
   - Navigates to login page
   - Maintains context

### Registration Form Card
1. **Heading**
   - "Create Your Account" or "Join Us"
   - Subheading: "Get 10% off your first order"
   - Welcome incentive prominent

2. **Social Registration Buttons** (Top)
   - **Google**: Blue button with Google logo
   - **Facebook**: Blue button with Facebook logo
   - **Apple**: Black button with Apple logo
   - Each full width, stacked vertically
   - Opens OAuth flow
   - Auto-creates account or links existing

3. **Divider**
   - Text: "OR"
   - Visual separators (lines)

4. **Account Type Selection**
   - **Radio Buttons**:
     - ○ Personal Account (default)
     - ○ Business Account
   - Conditional fields based on selection

5. **Personal Information**
   - **First Name** (required)
     - Autocomplete: given-name
     - Validation: Non-empty, letters only

   - **Last Name** (required)
     - Autocomplete: family-name
     - Validation: Non-empty, letters only

   - **Email Address** (required)
     - Autocomplete: email
     - Validation: Email format, unique
     - Check: Email already registered

   - **Phone Number** (optional)
     - Autocomplete: tel
     - Validation: Valid phone format
     - Format: International or local

6. **Business Information** (If Business Account Selected)
   - **Company Name** (required)
     - Autocomplete: organization

   - **Tax ID / VAT Number** (required for B2B)
     - Validation: Format by country

   - **Company Size** (optional)
     - Dropdown: 1-10, 11-50, 51-200, 201-500, 500+

7. **Password Fields**
   - **Password** (required)
     - Type: password (toggle to text)
     - Show/Hide button (eye icon)
     - Autocomplete: new-password
     - Validation:
       - Minimum 8 characters
       - At least one uppercase letter
       - At least one number
       - At least one special character (optional)

   - **Password Strength Indicator**
     - Visual bar: Weak (red), Medium (orange), Strong (green)
     - Requirements list:
       - ✓ At least 8 characters
       - ✓ One uppercase letter
       - ✓ One number
       - ✗ One special character

   - **Confirm Password** (required)
     - Must match password field
     - Show/Hide button
     - Validation: Real-time match check

8. **Terms & Privacy**
   - **Checkbox** (required): "I agree to the Terms of Service and Privacy Policy"
   - Links open in modal or new tab
   - Must be checked to submit

9. **Marketing Opt-In** (optional)
   - **Checkbox**: "Send me exclusive deals and updates"
   - Default: Unchecked
   - Clear opt-out option
   - GDPR/CCPA compliant

10. **Create Account Button**
    - Primary button, full width
    - Large, prominent
    - Disabled until form valid
    - Loading state during registration

11. **Security Badge**
    - 🔒 Icon + "Your information is secure"
    - SSL/TLS indicator
    - Trust signal

### Benefits Section (Below Form)
1. **Section Title**
   - "Member Benefits" or "Why Join?"

2. **Benefits List**
   - ✓ Track your orders easily
   - ✓ Faster checkout with saved info
   - ✓ Exclusive member discounts
   - ✓ Early access to sales
   - ✓ Birthday rewards
   - ✓ Free shipping on all orders

---

## 5. Screen States

### 5.1 Default State (Personal Account)
**Characteristics:**
- Empty form fields
- Personal Account selected by default
- Social registration options visible
- Create Account button disabled
- Password strength indicator visible
- Terms checkbox unchecked

### 5.2 Business Account State
**Additional Fields:**
- Company Name (required)
- Tax ID / VAT Number (required)
- Company Size (optional)
- Industry (optional)

**Different Messaging:**
- "Create Your Business Account"
- "Access B2B pricing and terms"
- "Apply for NET 30 payment terms"

### 5.3 Loading State (Registration in Progress)
**During Account Creation:**
- Create Account button shows spinner
- Button text: "Creating account..."
- Disable all form inputs
- Disable social registration buttons
- Show overlay to prevent navigation

**Performance Target:**
- Account creation: <2 seconds
- Redirect after success: <500ms

### 5.4 Error States

**Email Already Registered:**
```
┌─────────────────────────────┐
│ ⚠️ Email Already Registered │
│                             │
│ An account with this email  │
│ already exists.             │
│                             │
│ [Sign In Instead]           │
│ [Use Different Email]       │
│ [Forgot Password?]          │
└─────────────────────────────┘
```

**Invalid Email Format:**
- Red border on email field
- Error icon (exclamation mark)
- Error message: "Please enter a valid email address"

**Password Mismatch:**
- Red border on confirm password field
- Error message: "Passwords do not match"

**Weak Password:**
- Orange border on password field
- Warning: "Password is too weak. Please use a stronger password"
- Show unmet requirements in red

**Terms Not Accepted:**
- Red outline on checkbox
- Error message: "You must accept the Terms of Service to continue"

**Network Error:**
```
┌─────────────────────────────┐
│ ❌ Connection Error         │
│                             │
│ Unable to create account.   │
│ Please check your connection│
│ and try again.              │
│                             │
│ [Retry]                     │
└─────────────────────────────┘
```

**Social Registration Error:**
```
┌─────────────────────────────┐
│ ⚠️ Registration Failed      │
│                             │
│ Unable to sign up with      │
│ [Provider]. Please try      │
│ another method or create    │
│ account manually.           │
│                             │
│ [Try Again]                 │
│ [Use Email Instead]         │
└─────────────────────────────┘
```

### 5.5 Success State
**After Successful Registration:**
- Success message: "Welcome, [First Name]!"
- Verification email sent notice
- Redirect options:
  - Email verification prompt
  - Account dashboard
  - Complete profile
  - Continue shopping
  - Checkout (if from checkout flow)

**Transition:**
```
┌─────────────────────────────┐
│ ✓ Account Created!          │
│                             │
│ Welcome, John!              │
│                             │
│ We've sent a verification   │
│ email to:                   │
│ user@example.com            │
│                             │
│ [Continue to Dashboard]     │
│ [Verify Email Later]        │
└─────────────────────────────┘
```

### 5.6 Email Verification State
**Post-Registration:**
- Banner: "Please verify your email address"
- Sent to: user@example.com
- "Resend verification email" link
- "I'll do this later" option

### 5.7 Social Registration Success
**After OAuth Success:**
- Auto-created account
- Pre-filled with social profile data
- "Complete Your Profile" prompt (if missing info)
- Immediate dashboard access

---

## 6. Interactive Elements

| Element | Interaction Type | Behavior | Feedback |
|---------|------------------|----------|----------|
| **Social Register** | Click | Open OAuth flow | Button shows loading |
| **Account Type Radio** | Select | Toggle personal/business fields | Radio fills, form updates |
| **First Name Input** | Type, Blur | Validate on blur | Border color: red (invalid), green (valid) |
| **Last Name Input** | Type, Blur | Validate on blur | Border color change |
| **Email Input** | Type, Blur | Validate format, check uniqueness | Async validation, show spinner |
| **Phone Input** | Type, Blur | Format and validate | Auto-format (xxx) xxx-xxxx |
| **Password Input** | Type | Update strength indicator, validate | Strength bar updates real-time |
| **Show Password** | Click | Toggle password visibility | Eye icon changes |
| **Confirm Password** | Type, Blur | Validate match | Error if mismatch |
| **Terms Checkbox** | Check | Enable/disable submit button | Checkbox fills |
| **Marketing Checkbox** | Check | Toggle marketing opt-in | Checkbox fills |
| **Create Account** | Click | Submit registration | Show spinner, disable form |
| **Terms Link** | Click | Open terms modal/page | Modal appears |
| **Privacy Link** | Click | Open privacy modal/page | Modal appears |
| **Sign In Link** | Click | Navigate to login | Maintain context |
| **Logo** | Click | Return to homepage | Confirm if form filled |

---

## 7. Data Requirements

### 7.1 Data to Send (Registration)

**Email/Password Registration:**
```
POST /api/v1/auth/register
{
  "accountType": "personal" | "business",
  "firstName": "John",
  "lastName": "Doe",
  "email": "user@example.com",
  "phone": "+1234567890",
  "password": "SecurePassword123!",
  "companyName": "Acme Corp", // If business
  "taxId": "12-3456789", // If business
  "agreeToTerms": true,
  "marketingOptIn": false,
  "referralCode": "FRIEND20", // If provided
  "returnUrl": "/checkout" // If from checkout
}

Response (Success):
{
  "success": true,
  "userId": "user-456",
  "token": "jwt-token-xyz",
  "refreshToken": "refresh-token-abc",
  "user": {
    "id": "user-456",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "type": "personal",
    "emailVerified": false
  },
  "verificationEmailSent": true,
  "welcomeDiscount": {
    "code": "WELCOME10",
    "value": 10,
    "type": "percentage"
  },
  "redirectUrl": "/email-verification-sent"
}

Response (Error):
{
  "success": false,
  "error": "EMAIL_ALREADY_EXISTS",
  "message": "An account with this email already exists",
  "suggestedAction": "sign_in"
}
```

**Social Registration (OAuth):**
```
GET /api/v1/auth/google/callback?code={authCode}&state={state}

Response (Success - New User):
{
  "success": true,
  "userId": "user-789",
  "token": "jwt-token-xyz",
  "isNewUser": true,
  "user": {
    "id": "user-789",
    "email": "user@gmail.com",
    "firstName": "John",
    "lastName": "Doe",
    "emailVerified": true, // Auto-verified from provider
    "profileImage": "https://..."
  },
  "needsProfileCompletion": false,
  "redirectUrl": "/welcome"
}
```

**Check Email Availability:**
```
GET /api/v1/auth/check-email?email=user@example.com

Response:
{
  "available": false,
  "message": "Email already registered"
}
```

### 7.2 Data to Fetch

**Pre-fill Data (if from checkout/order):**
```
GET /api/v1/registration/prefill?source=checkout

Response:
{
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "address": {...} // Saved for later use
}
```

**Referral Code Validation:**
```
GET /api/v1/referrals/validate?code=FRIEND20

Response:
{
  "valid": true,
  "discount": {
    "value": 20,
    "type": "percentage"
  }
}
```

### 7.3 Local Storage

**Form Draft (Auto-save):**
```javascript
{
  "registrationDraft": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "user@example.com",
    "accountType": "personal",
    "marketingOptIn": false,
    "lastUpdated": "2025-11-19T12:00:00Z"
  }
}
```

**Session Data:**
```javascript
{
  "authToken": "jwt-token-xyz",
  "userId": "user-456",
  "emailVerified": false
}
```

---

## 8. Navigation

### 8.1 Entry Points
- **Homepage** → "Sign Up" or "Create Account" link
- **Login Page** → "Create an account" link
- **Checkout** → "Create account for faster checkout"
- **Order Confirmation** → "Create account to track order" (guest users)
- **Product Detail** → "Sign up to review"
- **Wishlist** → "Create account to save items"
- **Direct URL** → `/register` or `/signup`

### 8.2 Exit Points
- **Success** → Email Verification Page → Account Dashboard
- **Success (from checkout)** → Checkout Page
- **Sign In Link** → Login Page
- **Logo** → Homepage (with confirmation if form filled)
- **Terms/Privacy** → Modal or new page (returns to registration)

### 8.3 Navigation Patterns

**From Checkout:**
```
Checkout → Register → Email Verification → Checkout
```

**Direct Registration:**
```
Any Page → Register → Email Verification → Welcome/Dashboard
```

**Social Registration:**
```
Register → OAuth → Auto-Account Creation → Welcome
```

---

## 9. Responsive Behavior

### 9.1 Mobile (<768px)

**Layout Changes:**
- Full-width form
- Larger input fields (48px height)
- Stacked social buttons (condensed text)
- Single column layout
- Benefits list below form (collapsed)
- Simplified password requirements

**Optimizations:**
- Touch-friendly (16px font minimum)
- Large tap targets (44x44px)
- Auto-advance on complete (optional)
- Mobile keyboard types (email, tel)

### 9.2 Tablet (768px - 991px)

**Layout:**
- Centered form card (650px max width)
- Medium-sized inputs
- Full social buttons
- Benefits sidebar (optional)

### 9.3 Desktop (≥992px)

**Layout:**
- Centered form card (550px max width)
- 2-column option (form | benefits)
- Full-sized inputs
- All requirements visible

---

## 10. Platform-Specific Considerations

### 10.1 SEO Optimization

**Meta Tags:**
```html
<title>Create Account | ShopApp</title>
<meta name="description" content="Join ShopApp today and get 10% off your first order. Track orders, save addresses, and enjoy exclusive member benefits.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://example.com/register">
```

### 10.2 Security Considerations

**Password Security:**
- Client-side validation (strength check)
- Server-side hashing (bcrypt, Argon2)
- No password logging
- HTTPS required

**Email Verification:**
- Send verification email immediately
- Unique token with expiration (24 hours)
- Rate limiting on resend (1 per 5 minutes)

**Account Protection:**
- CAPTCHA after 3 failed attempts (optional)
- Email uniqueness check
- Phone verification (optional)

**GDPR/CCPA Compliance:**
- Clear consent for data collection
- Marketing opt-in separate from terms
- Right to be forgotten
- Data export capability

### 10.3 Email Verification Flow

**Verification Email Contents:**
- Welcome message
- Verification link (unique token)
- Expires in 24 hours
- Instructions
- Support contact

**Verification Process:**
1. User clicks link in email
2. Server validates token
3. Marks email as verified
4. Redirects to welcome page
5. Awards welcome discount

### 10.4 Performance Optimization

**Critical Path:**
1. HTML + Critical CSS
2. Form JavaScript
3. Validation library
4. OAuth SDK (lazy loaded)

**Optimization:**
- Lazy load social buttons
- Preconnect to OAuth providers
- Defer non-critical scripts
- Optimize form bundle

**Performance Targets:**
- Page load: <1s
- Time to Interactive: <1.5s
- Registration: <2s

---

## 11. Accessibility Requirements (WCAG 2.1 AA)

### 11.1 Semantic HTML

```html
<main role="main" id="main-content">
  <h1>Create Your Account</h1>

  <form aria-labelledby="registration-form-heading">
    <h2 id="registration-form-heading" class="sr-only">Registration Form</h2>

    <fieldset>
      <legend>Account Type</legend>
      <label>
        <input type="radio" name="accountType" value="personal" checked>
        Personal Account
      </label>
      <label>
        <input type="radio" name="accountType" value="business">
        Business Account
      </label>
    </fieldset>

    <div>
      <label for="firstName">First Name <span aria-label="required">*</span></label>
      <input type="text"
        id="firstName"
        name="firstName"
        autocomplete="given-name"
        aria-required="true"
        aria-describedby="firstName-error">
      <span id="firstName-error" role="alert" style="display:none;">
        First name is required
      </span>
    </div>

    <!-- More fields... -->

    <button type="submit">Create Account</button>
  </form>
</main>
```

### 11.2 Keyboard Navigation

**Requirements:**
- Tab through all fields
- Space to toggle checkboxes/radios
- Enter to submit form
- Visible focus indicators

### 11.3 Screen Reader Support

**ARIA Labels:**
```html
<div role="group" aria-labelledby="password-requirements">
  <p id="password-requirements">Password must have:</p>
  <ul>
    <li aria-label="At least 8 characters">At least 8 characters</li>
    <li aria-label="One uppercase letter">One uppercase letter</li>
    <li aria-label="One number">One number</li>
  </ul>
</div>
```

**Live Regions:**
```html
<div role="alert" aria-live="assertive">
  Email already registered. Please sign in or use a different email.
</div>

<div role="status" aria-live="polite">
  Password strength: Strong
</div>
```

---

## 12. Performance Considerations

### 12.1 Form Validation

**Real-Time:**
- Email format (client-side)
- Password strength (client-side)
- Password match (client-side)

**Async:**
- Email uniqueness check (debounced, 500ms)
- Tax ID validation (if business)

### 12.2 Welcome Experience

**Post-Registration:**
- Welcome email (immediate)
- Account setup guide (optional)
- Profile completion prompt
- First purchase discount code

---

## 13. Related Screens

- → Email Verification (after registration)
- → Account Dashboard (after verification)
- → Checkout (if from checkout flow)
- ← Login (sign in link)
- → Terms of Service (modal/page)
- → Privacy Policy (modal/page)
- ← Homepage (logo click)

---

## 14. Design Notes

### 14.1 Conversion Optimization
- Minimize required fields
- Social registration for convenience
- Welcome discount incentive
- Clear benefits
- Guest checkout alternative

### 14.2 Trust Building
- Security badges
- Privacy policy link
- Optional marketing opt-in
- Clear data usage

### 14.3 Error Prevention
- Real-time validation
- Clear requirements
- Helpful error messages
- Email uniqueness check

---

## 15. Acceptance Criteria

**Functional:**
- ✓ Email/password registration works
- ✓ Social registration works
- ✓ Email uniqueness validated
- ✓ Password strength enforced
- ✓ Terms acceptance required
- ✓ Verification email sent
- ✓ Welcome discount applied
- ✓ Account created in database

**Security:**
- ✓ HTTPS enforced
- ✓ Passwords hashed
- ✓ Email verification required
- ✓ CAPTCHA for bot prevention

**Performance:**
- ✓ Page load <1s
- ✓ Registration <2s

**Accessibility:**
- ✓ WCAG 2.1 AA compliant
- ✓ Keyboard navigation works
- ✓ Screen reader tested

**Compliance:**
- ✓ GDPR compliant
- ✓ CCPA compliant
- ✓ Marketing opt-in separate

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial registration specification |

---

**Document Status**: ✅ Complete and Ready for Implementation
