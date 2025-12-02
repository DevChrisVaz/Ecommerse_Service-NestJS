# Screen: Login

## Screen Metadata

| Attribute | Value |
|-----------|-------|
| **Platform** | Web App (Responsive) |
| **Screen ID** | WEB-AUTH-001 |
| **Screen Name** | Login / Sign In |
| **Related Use Cases** | UC-006 (Customer Login), UC-008 (Registered User Checkout), UC-012 (B2B Account Creation) |
| **Related Business Requirements** | BR-CA-001, BR-CA-002, BR-CA-003, BR-CA-006 |
| **User Types** | Guest (becoming registered), B2C Customer, B2B Customer |
| **Access Level** | Public (unauthenticated users) |
| **Priority** | Critical - Gateway to personalized features and account access |

---

## 1. Screen Purpose

The Login screen enables existing customers to authenticate and access their accounts, providing:
- **Account access** with email/password credentials
- **Alternative login methods** (social login, SSO for B2B)
- **Security features** (2FA, account recovery)
- **Session management** (remember me, secure session)
- **Account benefits** reminder for new visitors
- **Seamless checkout** integration for shopping customers
- **B2B authentication** with company account support

---

## 2. User Stories

**As a returning customer, I want to:**
- Sign in quickly with my email and password
- Have my cart and wishlist synced after login
- Use social login for faster access
- Stay signed in on trusted devices
- Reset my password if forgotten
- Enable two-factor authentication for security

**As a B2B user, I want to:**
- Sign in with my company credentials
- Access company-specific pricing and catalogs
- Use single sign-on (SSO) if available
- View my company's purchase history and invoices

**As a first-time visitor, I want to:**
- Understand the benefits of creating an account
- Easily find the registration link
- See that my data will be secure
- Know I can checkout as a guest if preferred

**As a user during checkout, I want to:**
- Sign in without losing my cart
- Return to checkout immediately after login
- Optionally check out as a guest instead

---

## 3. Screen Layout Structure

### Desktop Layout (≥992px)

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER (Simplified)                                             │
│ [Logo]                                    Need help? [Support]  │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│         ┌─────────────────────────────────────┐                │
│         │                                     │                │
│         │          Sign In                    │                │
│         │                                     │                │
│         │  ┌─────────────────────────────────┐│                │
│         │  │ Email Address *                 ││                │
│         │  │ user@example.com                ││                │
│         │  └─────────────────────────────────┘│                │
│         │                                     │                │
│         │  ┌─────────────────────────────────┐│                │
│         │  │ Password *            [👁 Show] ││                │
│         │  │ ••••••••••••                    ││                │
│         │  └─────────────────────────────────┘│                │
│         │                                     │                │
│         │  ☐ Remember me     Forgot password? │                │
│         │                                     │                │
│         │  ┌─────────────────────────────────┐│                │
│         │  │       Sign In                   ││                │
│         │  └─────────────────────────────────┘│                │
│         │                                     │                │
│         │  ──────── OR ────────               │                │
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
│         │  ──────────────────────────         │                │
│         │                                     │                │
│         │  New customer?                      │                │
│         │  [Create an account →]              │                │
│         │                                     │                │
│         │  🔒 Your information is secure      │                │
│         │                                     │                │
│         └─────────────────────────────────────┘                │
│                                                                 │
│         ┌─────────────────────────────────────┐                │
│         │  Why create an account?             │                │
│         │  ✓ Track your orders                │                │
│         │  ✓ Save addresses & payment methods │                │
│         │  ✓ Faster checkout                  │                │
│         │  ✓ Wishlist & saved items           │                │
│         │  ✓ Exclusive member deals           │                │
│         └─────────────────────────────────────┘                │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Mobile Layout (<768px)

```
┌─────────────────────────┐
│ HEADER                  │
│ ← [Logo]       [Help ?] │
├─────────────────────────┤
│                         │
│ Sign In                 │
│                         │
│ ┌─────────────────────┐ │
│ │ Email Address *     │ │
│ │ user@example.com    │ │
│ └─────────────────────┘ │
│                         │
│ ┌─────────────────────┐ │
│ │ Password *  [👁]    │ │
│ │ ••••••••••••        │ │
│ └─────────────────────┘ │
│                         │
│ ☐ Remember me           │
│ Forgot password?        │
│                         │
│ ┌─────────────────────┐ │
│ │    Sign In          │ │
│ └─────────────────────┘ │
│                         │
│ ──────── OR ────────    │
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
│ New customer?           │
│ [Create an account →]   │
│                         │
│ 🔒 Secure login         │
│                         │
│ Why create account?     │
│ ✓ Track orders          │
│ ✓ Save addresses        │
│ ✓ Faster checkout       │
│ ✓ Exclusive deals       │
│                         │
└─────────────────────────┘
```

---

## 4. Components Hierarchy

### Page Header
1. **Logo** (left)
   - Clickable, returns to homepage
   - Maintains checkout context if from checkout

2. **Help Link** (right)
   - "Need help?" text link
   - Opens support chat or help page

### Login Form Card
1. **Heading**
   - "Sign In" or "Welcome Back"
   - Subheading (optional): "Sign in to access your account"

2. **Email Input**
   - **Label**: "Email Address *"
   - **Type**: email
   - **Autocomplete**: email
   - **Validation**: Email format, required
   - **Error**: "Please enter a valid email address"

3. **Password Input**
   - **Label**: "Password *"
   - **Type**: password (toggle to text)
   - **Autocomplete**: current-password
   - **Show/Hide Toggle**: Eye icon
   - **Validation**: Required, minimum 8 characters
   - **Error**: "Password is required"

4. **Remember Me Checkbox**
   - Label: "Remember me on this device"
   - Keeps user signed in for 30 days
   - Security notice: "Don't check on shared devices"

5. **Forgot Password Link**
   - Right-aligned
   - Opens password reset flow
   - Text: "Forgot password?"

6. **Sign In Button**
   - Primary button, full width
   - Large, prominent
   - Disabled until form valid
   - Loading state during authentication

7. **Divider**
   - Text: "OR"
   - Visual separators (lines)

8. **Social Login Buttons**
   - **Google**: Blue button with Google logo
   - **Facebook**: Blue button with Facebook logo
   - **Apple**: Black button with Apple logo
   - Each full width, stacked vertically
   - Opens OAuth flow

9. **Registration Link**
   - "New customer?"
   - "Create an account" link
   - Maintains checkout context

10. **Security Badge**
    - 🔒 Icon + "Your information is secure"
    - SSL/TLS indicator
    - Trust signal

### Benefits Section (Below Form)
1. **Section Title**
   - "Why create an account?"

2. **Benefits List**
   - ✓ Track your orders easily
   - ✓ Save addresses & payment methods
   - ✓ Faster checkout
   - ✓ Wishlist & saved items
   - ✓ Exclusive member deals
   - ✓ Early access to sales

---

## 5. Screen States

### 5.1 Default State
**Characteristics:**
- Empty form fields
- Sign In button enabled (but will validate)
- Social login options visible
- Remember me unchecked by default
- No error messages

### 5.2 Form Filled State
**Characteristics:**
- Email and password entered
- Sign In button active/enabled
- Real-time validation on blur
- Show/Hide password toggle functional

### 5.3 Loading State (Authentication in Progress)
**During Sign In:**
- Sign In button shows spinner
- Button text: "Signing in..."
- Disable all form inputs
- Disable social login buttons
- Show subtle overlay (prevent double submit)

**Performance Target:**
- Authentication: <2 seconds
- Redirect after success: <500ms

### 5.4 Error States

**Invalid Credentials:**
```
┌─────────────────────────────┐
│ ❌ Invalid email or password│
│                             │
│ Please check your          │
│ credentials and try again.  │
│                             │
│ [Forgot password?]          │
└─────────────────────────────┘
```

**Email Format Invalid:**
- Red border on email field
- Error message: "Please enter a valid email address"
- Icon: Exclamation mark

**Account Locked:**
```
┌─────────────────────────────┐
│ 🔒 Account Locked           │
│                             │
│ Your account has been locked│
│ due to multiple failed login│
│ attempts.                   │
│                             │
│ [Reset password]            │
│ [Contact support]           │
└─────────────────────────────┘
```

**Email Not Registered:**
```
┌─────────────────────────────┐
│ ⚠️ Email Not Found          │
│                             │
│ This email is not registered│
│                             │
│ [Create an account]         │
│ [Try different email]       │
└─────────────────────────────┘
```

**Network Error:**
```
┌─────────────────────────────┐
│ ❌ Connection Error         │
│                             │
│ Unable to sign in. Please   │
│ check your connection and   │
│ try again.                  │
│                             │
│ [Retry]                     │
└─────────────────────────────┘
```

**Session Expired:**
```
┌─────────────────────────────┐
│ ⏱️ Session Expired          │
│                             │
│ Your session has timed out. │
│ Please sign in again.       │
│                             │
│ [OK]                        │
└─────────────────────────────┘
```

### 5.5 Success State
**After Successful Login:**
- Brief success message: "Welcome back, John!"
- Loading indicator
- Redirect to:
  - Checkout (if from checkout flow)
  - Account Dashboard (if direct login)
  - Previous page (if from any page)
  - Homepage (default)

**Transition:**
- Smooth fade or slide transition
- Show loading spinner briefly
- Preserve cart state

### 5.6 2FA Required State
**If 2FA enabled:**
```
┌─────────────────────────────┐
│ 🔐 Two-Factor Authentication│
│                             │
│ Enter the 6-digit code from │
│ your authenticator app      │
│                             │
│ ┌─────┐                     │
│ │  □□□□□□  │                │
│ └─────┘                     │
│                             │
│ [Verify]                    │
│                             │
│ Didn't receive code?        │
│ [Use backup code]           │
│ [Send SMS code]             │
└─────────────────────────────┘
```

### 5.7 Social Login Flow State
**After Clicking Social Login:**
- Opens OAuth popup/redirect
- Shows loading state on button
- Button text: "Connecting..."
- Handles OAuth callback
- Creates/links account if new user

**Error Handling:**
- OAuth cancelled: Return to login
- OAuth failed: Show error message
- Account already exists: Offer to link accounts

### 5.8 B2B Login State
**For B2B Users:**
- Additional field: "Company ID" or "Company Domain"
- SSO option: "Sign in with your company"
- Different welcome message
- Redirects to B2B dashboard after login

---

## 6. Interactive Elements

| Element | Interaction Type | Behavior | Feedback |
|---------|------------------|----------|----------|
| **Email Input** | Type, Blur | Validate email format on blur | Border color: red (invalid), green (valid) |
| **Password Input** | Type, Blur | Validate required field | Error message if empty |
| **Show Password** | Click | Toggle password visibility | Eye icon changes (open/closed) |
| **Remember Me** | Check | Toggle remember me option | Checkbox fills |
| **Forgot Password** | Click | Navigate to password reset | Underline on hover |
| **Sign In Button** | Click | Authenticate user | Show spinner, disable inputs |
| **Social Login** | Click | Open OAuth flow | Button shows loading |
| **Create Account** | Click | Navigate to registration | Maintain checkout context |
| **Logo** | Click | Return to homepage | Confirm if from checkout |
| **Help Link** | Click | Open support chat/page | Underline on hover |

---

## 7. Data Requirements

### 7.1 Data to Send (Authentication)

**Email/Password Login:**
```
POST /api/v1/auth/login
{
  "email": "user@example.com",
  "password": "SecurePassword123!",
  "rememberMe": true,
  "returnUrl": "/checkout" // If from checkout flow
}

Response (Success):
{
  "success": true,
  "userId": "user-456",
  "token": "jwt-token-xyz",
  "refreshToken": "refresh-token-abc",
  "expiresIn": 3600,
  "user": {
    "id": "user-456",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "type": "b2c" | "b2b"
  },
  "redirectUrl": "/checkout",
  "requires2FA": false
}

Response (2FA Required):
{
  "success": false,
  "requires2FA": true,
  "tempToken": "temp-token-xyz",
  "message": "Two-factor authentication required"
}

Response (Error):
{
  "success": false,
  "error": "INVALID_CREDENTIALS",
  "message": "Invalid email or password",
  "attemptsRemaining": 2
}
```

**Social Login (OAuth):**
```
GET /api/v1/auth/google/callback?code={authCode}&state={state}

Response (Success):
{
  "success": true,
  "userId": "user-789",
  "token": "jwt-token-xyz",
  "isNewUser": false,
  "user": {...},
  "redirectUrl": "/checkout"
}

Response (Account Linking Required):
{
  "success": false,
  "requiresLinking": true,
  "socialEmail": "user@gmail.com",
  "existingEmail": "user@example.com",
  "message": "An account with this email already exists"
}
```

**2FA Verification:**
```
POST /api/v1/auth/verify-2fa
{
  "tempToken": "temp-token-xyz",
  "code": "123456",
  "trustDevice": false
}

Response (Success):
{
  "success": true,
  "token": "jwt-token-xyz",
  "user": {...}
}
```

### 7.2 Data to Fetch

**Pre-fill Email (if available):**
- From URL parameter: `?email=user@example.com`
- From localStorage (previous session)
- From checkout flow

**Checkout Context:**
- Cart items
- Return URL after login
- Pre-checkout state

### 7.3 Local Storage

**Remember Me:**
```javascript
{
  "rememberedEmail": "user@example.com",
  "lastLoginDate": "2025-11-19T12:00:00Z"
}
```

**Session Data:**
```javascript
{
  "authToken": "jwt-token-xyz",
  "refreshToken": "refresh-token-abc",
  "userId": "user-456",
  "expiresAt": "2025-11-19T13:00:00Z"
}
```

---

## 8. Navigation

### 8.1 Entry Points
- **Homepage** → "Sign In" link in header
- **Checkout** → "Sign in for faster checkout"
- **Account Pages** → Redirect if not authenticated
- **Wishlist** → "Sign in to save items"
- **Product Detail** → "Sign in to review"
- **Direct URL** → `/login` or `/sign-in`
- **Email Links** → Password reset, order tracking

### 8.2 Exit Points
- **Sign In Success** → Checkout, Account Dashboard, or Previous Page
- **Create Account** → Registration Page
- **Forgot Password** → Password Reset Page
- **Logo** → Homepage
- **Help** → Support Page/Chat

### 8.3 Navigation Patterns

**From Checkout:**
```
Checkout → Sign In → (Success) → Checkout
```

**Direct Login:**
```
Any Page → Sign In → (Success) → Account Dashboard
```

**First Time User:**
```
Sign In → Create Account → Registration → Welcome
```

---

## 9. Responsive Behavior

### 9.1 Mobile (<768px)

**Layout Changes:**
- Full-width form
- Larger input fields (48px height)
- Stacked social login buttons
- Simplified header
- Benefits list below form (collapsed)

**Optimizations:**
- Touch-friendly inputs (16px font minimum)
- Large tap targets (44x44px)
- Mobile keyboard optimization
- Auto-focus on email input (optional)

### 9.2 Tablet (768px - 991px)

**Layout:**
- Centered form card (600px max width)
- Medium-sized inputs
- Full social login buttons
- Benefits sidebar (optional)

### 9.3 Desktop (≥992px)

**Layout:**
- Centered form card (500px max width)
- 2-column layout option (form | benefits)
- Full-sized inputs
- Social login buttons with full text

---

## 10. Platform-Specific Considerations

### 10.1 SEO Optimization

**Meta Tags:**
```html
<title>Sign In | ShopApp</title>
<meta name="description" content="Sign in to your ShopApp account to track orders, save addresses, and enjoy exclusive member benefits.">
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="https://example.com/login">
```

**Note:** Login pages typically `noindex` but `follow` - allow crawling of links but don't index the page itself.

### 10.2 Security Considerations

**Password Security:**
- HTTPS required (TLS 1.2+)
- Password hashing (bcrypt, Argon2)
- No password logging
- Rate limiting (max 5 attempts per 15 min)
- Account lockout after 5 failed attempts
- CAPTCHA after 3 failed attempts (optional)

**Session Security:**
- JWT with secure tokens
- HttpOnly, Secure cookies
- Short token expiration (1 hour)
- Refresh token rotation
- Device fingerprinting (optional)

**OAuth Security:**
- CSRF protection (state parameter)
- PKCE for public clients
- Secure callback URLs
- Token validation

### 10.3 Social Login Integration

**Supported Providers:**
- Google OAuth 2.0
- Facebook Login
- Apple Sign In
- LinkedIn (B2B)
- Microsoft (B2B SSO)

**Implementation:**
- Client-side OAuth libraries
- Popup or redirect flow
- Handle OAuth errors gracefully
- Account linking for existing users

### 10.4 Performance Optimization

**Critical Path:**
1. HTML + Critical CSS
2. Form JavaScript
3. Validation library
4. OAuth SDK (deferred)

**Optimization:**
- Lazy load OAuth buttons
- Preconnect to OAuth providers
- Minimize form JavaScript
- Cache static assets

**Performance Targets:**
- Page load: <1s
- Time to Interactive: <1.5s
- Authentication: <2s

---

## 11. Accessibility Requirements (WCAG 2.1 AA)

### 11.1 Semantic HTML

```html
<main role="main" id="main-content">
  <h1>Sign In</h1>

  <form aria-labelledby="login-form-heading" method="post" action="/api/auth/login">
    <h2 id="login-form-heading" class="sr-only">Login Form</h2>

    <div>
      <label for="email">Email Address <span aria-label="required">*</span></label>
      <input type="email"
        id="email"
        name="email"
        autocomplete="email"
        aria-required="true"
        aria-invalid="false"
        aria-describedby="email-error">
      <span id="email-error" role="alert" style="display:none;">
        Please enter a valid email address
      </span>
    </div>

    <div>
      <label for="password">Password <span aria-label="required">*</span></label>
      <input type="password"
        id="password"
        name="password"
        autocomplete="current-password"
        aria-required="true"
        aria-describedby="password-error">
      <button type="button" aria-label="Show password">
        <span aria-hidden="true">👁</span>
      </button>
      <span id="password-error" role="alert" style="display:none;">
        Password is required
      </span>
    </div>

    <button type="submit">Sign In</button>
  </form>
</main>
```

### 11.2 Keyboard Navigation

**Requirements:**
- Tab through all form fields
- Enter to submit form
- Space to toggle checkboxes
- Tab to social login buttons
- Escape to close error modals

**Focus Management:**
- Auto-focus email field on page load (optional, can be disruptive)
- Focus on error message if login fails
- Visible focus indicators (2px outline)

### 11.3 Screen Reader Support

**ARIA Labels:**
```html
<button aria-label="Sign in with Google">
  <span aria-hidden="true">🔵 Continue with Google</span>
</button>

<input type="checkbox" id="remember-me" aria-label="Remember me on this device">
```

**Live Regions:**
```html
<div role="alert" aria-live="assertive">
  Invalid email or password. Please try again.
</div>

<div role="status" aria-live="polite">
  Signing in...
</div>
```

---

## 12. Performance Considerations

### 12.1 Form Validation

**Client-Side:**
- Email format validation (regex)
- Required field validation
- Password length validation
- Real-time feedback on blur

**Server-Side:**
- Credentials validation
- Account status check
- Rate limiting
- Brute force protection

### 12.2 Session Management

**Token Expiration:**
- Access token: 1 hour
- Refresh token: 30 days (if remember me)
- Automatic refresh before expiration
- Logout on explicit user action

**Multi-Device:**
- Allow concurrent sessions
- Session management in account settings
- Logout from all devices option

---

## 13. Related Screens

- → Account Dashboard (successful login)
- → Checkout (if from checkout flow)
- → Registration (create account link)
- → Password Reset (forgot password)
- ← Homepage (logo click)
- → 2FA Verification (if enabled)
- → Email Verification (if not verified)

---

## 14. Design Notes

### 14.1 Trust & Security
- Prominent security badges
- HTTPS indicator
- Clear password policies
- Privacy policy link

### 14.2 Conversion Optimization
- Benefits of creating account
- Social login for convenience
- Guest checkout option reminder
- Minimize friction

### 14.3 Error Handling
- Helpful error messages
- Clear corrective actions
- No blame language
- Contact support easily

---

## 15. Acceptance Criteria

**Functional:**
- ✓ Email/password login works
- ✓ Social login works (Google, Facebook, Apple)
- ✓ Remember me persists session
- ✓ Forgot password link navigates correctly
- ✓ Form validation works (client + server)
- ✓ Error messages display correctly
- ✓ Redirects to correct page after login
- ✓ Cart syncs after login

**Security:**
- ✓ HTTPS enforced
- ✓ Rate limiting implemented
- ✓ Account lockout after failed attempts
- ✓ Secure session tokens
- ✓ No password in URLs or logs

**Performance:**
- ✓ Page load <1s
- ✓ Authentication <2s

**Accessibility:**
- ✓ WCAG 2.1 AA compliant
- ✓ Keyboard navigation works
- ✓ Screen reader tested

**Business:**
- ✓ Login attempts tracked
- ✓ Conversion funnel analytics

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial login screen specification |

---

**Document Status**: ✅ Complete and Ready for Implementation
