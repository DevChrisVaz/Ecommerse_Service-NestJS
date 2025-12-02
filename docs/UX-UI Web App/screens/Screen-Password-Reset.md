# Screen: Password Reset

## Screen Metadata

| Attribute | Value |
|-----------|-------|
| **Platform** | Web App (Responsive) |
| **Screen ID** | WEB-AUTH-003 |
| **Screen Name** | Password Reset / Forgot Password |
| **Related Use Cases** | UC-006 (Customer Login), UC-012 (Manage Account) |
| **Related Business Requirements** | BR-CA-002, BR-CA-003, BR-CA-006 |
| **User Types** | All Users (unauthenticated) |
| **Access Level** | Public |
| **Priority** | Critical - Essential security feature for account recovery |

---

## 1. Screen Purpose

The Password Reset screen enables users to securely recover access to their accounts when they forget their password:
- **Email-based recovery** with secure token
- **Multi-step verification** process
- **Password strength requirements** enforcement
- **Security validation** (email verification)
- **Rate limiting** to prevent abuse
- **Clear feedback** at each step
- **Account lockout protection** after multiple attempts

---

## 2. User Stories

**As a user who forgot my password, I want to:**
- Request a password reset link via email
- Receive clear instructions on next steps
- Set a new secure password
- Confirm the password change was successful
- Be notified if someone attempts to reset my password
- Have a time-limited reset link for security
- Get help if I don't receive the reset email

**As a security-conscious user, I want to:**
- Know if someone tried to reset my password
- Have the reset link expire after use
- Be required to create a strong password
- Receive confirmation of password change

---

## 3. Screen Layout Structure

### Step 1: Request Reset (Desktop & Mobile)

```
┌─────────────────────────────────────────┐
│          [Logo]                         │
│                                         │
│     Forgot Your Password?               │
│                                         │
│  Enter your email address and we'll    │
│  send you a link to reset your         │
│  password.                              │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ Email Address                     │ │
│  │ user@example.com                  │ │
│  └───────────────────────────────────┘ │
│                                         │
│  [Send Reset Link]                      │
│                                         │
│  ────────── or ──────────              │
│                                         │
│  Remember your password?                │
│  [Back to Login]                        │
│                                         │
│  Need help? [Contact Support]           │
│                                         │
└─────────────────────────────────────────┘
```

### Step 2: Email Sent Confirmation

```
┌─────────────────────────────────────────┐
│          [Logo]                         │
│                                         │
│     ✉️ Check Your Email                │
│                                         │
│  We've sent a password reset link      │
│  to:                                    │
│                                         │
│  user@example.com                       │
│                                         │
│  Click the link in the email to        │
│  reset your password. The link will    │
│  expire in 1 hour.                      │
│                                         │
│  Didn't receive the email?              │
│  • Check your spam folder              │
│  • Make sure the email is correct      │
│                                         │
│  [Resend Email]                         │
│                                         │
│  [Back to Login]                        │
│                                         │
└─────────────────────────────────────────┘
```

### Step 3: New Password Entry

```
┌─────────────────────────────────────────┐
│          [Logo]                         │
│                                         │
│     Reset Your Password                 │
│                                         │
│  Enter your new password below.         │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ New Password                      │ │
│  │ ••••••••••••                      │ │
│  │                           [👁️]    │ │
│  └───────────────────────────────────┘ │
│                                         │
│  Password Strength: [██████░░] Strong  │
│                                         │
│  ✓ At least 8 characters                │
│  ✓ Contains uppercase letter            │
│  ✓ Contains lowercase letter            │
│  ✓ Contains number                      │
│  ✓ Contains special character           │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ Confirm New Password              │ │
│  │ ••••••••••••                      │ │
│  │                           [👁️]    │ │
│  └───────────────────────────────────┘ │
│                                         │
│  [Reset Password]                       │
│                                         │
│  [Back to Login]                        │
│                                         │
└─────────────────────────────────────────┘
```

### Step 4: Success Confirmation

```
┌─────────────────────────────────────────┐
│          [Logo]                         │
│                                         │
│     ✓ Password Reset Successful         │
│                                         │
│  Your password has been successfully    │
│  changed. You can now sign in with      │
│  your new password.                     │
│                                         │
│  For security, you've been logged       │
│  out of all other devices.              │
│                                         │
│  [Sign In Now]                          │
│                                         │
└─────────────────────────────────────────┘
```

---

## 4. Components Hierarchy

### Step 1: Request Reset Form
1. **Header**
   - Logo (clickable → homepage)
   - Title: "Forgot Your Password?"
   - Subtitle: Instructions

2. **Email Input**
   - Label: "Email Address"
   - Placeholder: "user@example.com"
   - Validation: Valid email format
   - Error state: Red border + message

3. **Submit Button**
   - Text: "Send Reset Link"
   - Primary button style
   - Disabled until valid email
   - Loading state while processing

4. **Alternative Actions**
   - "Back to Login" link
   - "Contact Support" link

### Step 2: Email Sent
1. **Success Icon/Illustration**
   - Email icon ✉️
   - Confirmation visual

2. **Message**
   - Success headline
   - Email address displayed
   - Instructions
   - Expiration notice (1 hour)

3. **Troubleshooting Help**
   - Common issues list
   - Spam folder reminder

4. **Actions**
   - Resend Email button
   - Back to Login link

### Step 3: New Password Form
1. **Password Input**
   - Label: "New Password"
   - Password field with show/hide toggle
   - Real-time validation

2. **Password Strength Indicator**
   - Visual progress bar
   - Label: Weak, Medium, Strong, Very Strong
   - Color-coded (red → yellow → green)

3. **Requirements Checklist**
   - ✓/✗ indicators
   - Real-time updates
   - Requirements:
     - At least 8 characters
     - Uppercase letter
     - Lowercase letter
     - Number
     - Special character

4. **Confirm Password Input**
   - Label: "Confirm New Password"
   - Match validation
   - Error if passwords don't match

5. **Submit Button**
   - Text: "Reset Password"
   - Disabled until all requirements met
   - Loading state

### Step 4: Success State
1. **Success Icon**
   - Checkmark icon ✓
   - Success visual

2. **Confirmation Message**
   - Success headline
   - Security notice (logged out of other devices)

3. **Call to Action**
   - "Sign In Now" button (primary)

---

## 5. Screen States

### 5.1 Initial State (Step 1)
- Empty email field
- Submit button disabled
- No error messages

### 5.2 Email Validation Error
```
⚠️ Please enter a valid email address
```

### 5.3 Email Not Found
```
⚠️ No account found with this email address
   Please check the email or create a new account.
   [Create Account]
```

### 5.4 Rate Limit Exceeded
```
⚠️ Too Many Requests
   You've requested too many password resets.
   Please wait 15 minutes before trying again.
   [Contact Support]
```

### 5.5 Email Sent (Step 2)
- Success message displayed
- Resend button available (after 60s cooldown)

### 5.6 Invalid/Expired Token (Step 3)
```
⚠️ Reset Link Invalid or Expired
   This password reset link has expired or
   has already been used.

   [Request New Link]
```

### 5.7 Password Mismatch
```
⚠️ Passwords don't match
   Please ensure both passwords are identical.
```

### 5.8 Weak Password
```
⚠️ Password doesn't meet requirements
   Please create a stronger password.
```

### 5.9 Success (Step 4)
- Success confirmation displayed
- Sign in button available

---

## 6. Interactive Elements

| Element | Interaction | Behavior |
|---------|-------------|----------|
| **Email Input** | Type | Validate format, enable submit |
| **Send Reset Link** | Click | Submit form, show loading, send email |
| **Resend Email** | Click | Cooldown (60s), send new email |
| **Password Input** | Type | Update strength meter, check requirements |
| **Show/Hide Password** | Click | Toggle password visibility |
| **Confirm Password** | Type | Check match with password |
| **Reset Password** | Click | Submit new password, show loading |
| **Sign In Now** | Click | Navigate to login page |
| **Back to Login** | Click | Navigate to login page |
| **Contact Support** | Click | Navigate to support/help |

---

## 7. Data Requirements

### 7.1 Data to Send

**Step 1: Request Reset Email:**
```
POST /api/v1/auth/password/reset-request
{
  "email": "user@example.com"
}

Response (Success):
{
  "success": true,
  "message": "Password reset email sent"
}

Response (Email Not Found):
{
  "success": false,
  "error": "EMAIL_NOT_FOUND",
  "message": "No account found with this email"
}

Response (Rate Limited):
{
  "success": false,
  "error": "RATE_LIMIT_EXCEEDED",
  "message": "Too many requests",
  "retryAfter": 900
}
```

**Step 3: Submit New Password:**
```
POST /api/v1/auth/password/reset
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "newPassword": "NewSecurePassword123!"
}

Response (Success):
{
  "success": true,
  "message": "Password successfully reset"
}

Response (Invalid Token):
{
  "success": false,
  "error": "INVALID_TOKEN",
  "message": "Reset link is invalid or expired"
}

Response (Weak Password):
{
  "success": false,
  "error": "WEAK_PASSWORD",
  "message": "Password does not meet security requirements"
}
```

**Validate Token (on page load Step 3):**
```
GET /api/v1/auth/password/validate-token?token={token}

Response (Valid):
{
  "valid": true,
  "email": "user@example.com"
}

Response (Invalid):
{
  "valid": false,
  "error": "TOKEN_EXPIRED"
}
```

---

## 8. Navigation

**Entry Points:**
- Login Screen → "Forgot Password?" link
- Email Link → Reset password page (Step 3)
- Direct URL → `/password/reset`

**Exit Points:**
- Success → Login Screen
- Back to Login → Login Screen
- Request New Link → Step 1
- Contact Support → Support page

**URL Structure:**
- Step 1: `/password/forgot`
- Step 2: `/password/check-email?email={email}`
- Step 3: `/password/reset?token={resetToken}`
- Step 4: `/password/success`

---

## 9. Responsive Behavior

### Mobile (<768px)
- Single column layout
- Full-width inputs
- Larger touch targets
- Stack password requirements vertically

### Desktop (≥992px)
- Centered card layout (max-width: 480px)
- More padding
- Side-by-side password requirements

---

## 10. Platform-Specific Considerations

### SEO Optimization
- Page title: "Reset Password | ShopApp"
- Meta description: "Reset your account password"
- Canonical URL: `/password/forgot`
- No-index for security

### Security Considerations
- **Token Expiration:** 1 hour
- **Single-Use Tokens:** Token invalidated after use
- **Rate Limiting:** Max 3 requests per 15 minutes per email
- **HTTPS Only:** All reset requests over SSL
- **CSRF Protection:** Token validation
- **Password Hashing:** bcrypt with salt
- **Email Verification:** Confirm email ownership
- **Account Lockout:** After 5 failed attempts
- **Session Invalidation:** Log out all devices on reset

### Email Template
```
Subject: Reset Your Password - ShopApp

Hi [First Name],

You recently requested to reset your password for your ShopApp account.

Click the button below to reset your password:

[Reset Password Button]
(Link expires in 1 hour)

If you didn't request a password reset, you can safely ignore this email.
Your password won't change until you create a new password.

For security, this link will expire in 1 hour and can only be used once.

Need help? Contact us at support@shopapp.com

Thanks,
The ShopApp Team
```

### Performance Optimization
- Minimal dependencies
- Fast page load
- Instant client-side validation
- Debounced password strength check

---

## 11. Accessibility Requirements (WCAG 2.1 AA)

### Semantic HTML
- `<form>` with proper labels
- `<label>` for all inputs
- Error messages in `<span role="alert">`

### Keyboard Navigation
- Tab through all fields
- Enter to submit
- Escape to clear (if applicable)

### Screen Reader Support
- ARIA labels for all inputs
- Live regions for error messages
- Password strength announcements
- Requirements checklist announced

### Visual Accessibility
- High contrast error messages
- Clear focus indicators
- Password requirements visible
- Success/error color + icon

---

## 12. Performance Considerations

### Loading Strategy
- Minimal JavaScript
- Inline critical CSS
- Fast validation checks

### Caching Strategy
- No caching of reset pages
- Cache static assets only

### Performance Targets
- LCP: <1.5s
- FID: <100ms
- Form submission: <500ms

---

## 13. Related Screens

- ← Login Screen
- → Password Success → Login
- ← Email Template
- → Support/Help

---

## 14. Design Notes

### Visual Hierarchy
- Logo: Top center
- Title: Large, prominent
- Instructions: Clear, readable
- Form: Central focus
- Links: Secondary, smaller

### Color Usage
- Primary button: Brand color
- Success: Green (#10B981)
- Error: Red (#EF4444)
- Warning: Yellow (#F59E0B)
- Password strength:
  - Weak: Red
  - Medium: Yellow
  - Strong: Green

### Typography
- Title: 28px, bold
- Instructions: 16px, regular
- Labels: 14px, medium
- Errors: 14px, medium

### Spacing
- Card padding: 40px (desktop), 24px (mobile)
- Input spacing: 20px
- Section spacing: 32px

### Animations
- Error shake on invalid input
- Success checkmark animation
- Password strength bar smooth transition
- Loading spinner on submit

---

## 15. Acceptance Criteria

**Functional:**
- ✓ Users can request password reset
- ✓ Email sent with valid reset link
- ✓ Token validates correctly
- ✓ Expired tokens rejected
- ✓ Password requirements enforced
- ✓ Password mismatch detected
- ✓ Success confirmation displayed
- ✓ Rate limiting works
- ✓ Single-use tokens enforced

**Security:**
- ✓ Tokens expire after 1 hour
- ✓ Tokens invalidated after use
- ✓ Rate limiting prevents abuse
- ✓ HTTPS enforced
- ✓ CSRF protection enabled
- ✓ All sessions invalidated on reset
- ✓ Password strength validated server-side
- ✓ Security notifications sent

**Performance:**
- ✓ Page load <1.5s
- ✓ Email sent <2s
- ✓ Validation instant (<100ms)

**Accessibility:**
- ✓ WCAG 2.1 AA compliant
- ✓ Keyboard navigation functional
- ✓ Screen reader compatible

---

## 16. Error Messages

| Error Type | Message |
|------------|---------|
| **Invalid Email Format** | Please enter a valid email address |
| **Email Not Found** | No account found with this email address |
| **Rate Limited** | Too many password reset requests. Please try again in 15 minutes. |
| **Invalid Token** | This reset link has expired or is invalid. Please request a new one. |
| **Passwords Don't Match** | Passwords don't match. Please ensure both passwords are identical. |
| **Weak Password** | Password doesn't meet security requirements |
| **Server Error** | Something went wrong. Please try again later. |
| **Network Error** | Unable to connect. Please check your internet connection. |

---

## 17. Security Best Practices

1. **Never reveal** if an email exists in the system (show same message)
2. **Log all reset attempts** for security monitoring
3. **Send notification email** to user even if email not found
4. **Invalidate all active sessions** when password is reset
5. **Require email verification** before allowing reset
6. **Use secure random tokens** (cryptographically strong)
7. **Hash tokens** in database
8. **Implement account lockout** after repeated failures
9. **Monitor for suspicious patterns** (multiple requests, IP-based attacks)
10. **Include IP address** in notification emails

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial password reset specification |

---

**Document Status**: ✅ Complete and Ready for Implementation
