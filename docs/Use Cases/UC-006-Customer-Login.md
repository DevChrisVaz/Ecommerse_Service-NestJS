# Use Case: Customer Login

## Use Case ID
UC-006

## Use Case Name
Customer Login

## Actor(s)
- Primary Actor: Customer (Registered User)
- Secondary Actors: System, Authentication Service, Cart Service

## Preconditions
- Customer has existing account
- Login page/interface is accessible
- Authentication service is operational
- Customer knows credentials or has password reset option

## Postconditions
- Success: Customer is authenticated and gains access to account features
- Failure: Customer remains unauthenticated, error message displayed

## Triggers
- Customer clicks "Sign In" or "Login" button
- Customer attempts to access restricted feature
- Customer proceeds to checkout as guest and chooses to login
- System redirects to login for protected resources

## Basic Flow (Happy Path)
1. Customer navigates to login page/modal
2. System displays login form with:
   - Email/username field
   - Password field
   - "Remember me" checkbox
   - "Forgot password" link
   - "Sign in" button
   - Social login options (if configured)
   - "Create account" link
3. Customer enters email/username
4. Customer enters password
5. Customer optionally checks "Remember me"
6. Customer clicks "Sign In" button
7. System validates input format:
   - Email format valid
   - Password meets minimum length
8. System authenticates credentials:
   - Verifies email/username exists
   - Validates password hash
   - Checks account status
9. System checks for account restrictions:
   - Account not suspended
   - Email verified (if required)
   - No security holds
10. System creates authenticated session
11. System retrieves customer profile:
    - Personal information
    - Preferences
    - Customer segment (BR-CA-002)
    - Loyalty status
12. System merges guest cart if exists:
    - Combines guest and saved cart items
    - Updates pricing for customer segment
13. System logs successful login
14. System redirects to:
    - Previous page (if coming from protected resource)
    - Account dashboard (if direct login)
    - Checkout (if login during checkout)
15. System displays welcome message
16. System updates UI to show logged-in state

## Alternative Flows

### Alternative Flow 1: Social Login
- **Condition**: Customer chooses social authentication
- **Steps**:
  1. Customer clicks social provider button (Google, Facebook, etc.)
  2. System redirects to provider authentication
  3. Customer authorizes application
  4. Provider returns authentication token
  5. System validates token with provider
  6. System checks if social account linked
  7. If linked: System logs customer in
  8. If new: System prompts to link or create account
  9. System completes login process

### Alternative Flow 2: Two-Factor Authentication
- **Condition**: Account has 2FA enabled
- **Steps**:
  1. Customer enters valid credentials
  2. System detects 2FA requirement
  3. System sends verification code via:
     - SMS to registered phone
     - Email to registered address
     - Authenticator app
  4. System displays code entry form
  5. Customer enters verification code
  6. System validates code and expiry
  7. If valid: Login proceeds
  8. If invalid: System allows retry
  9. System provides backup code option

### Alternative Flow 3: B2B Account Login
- **Condition**: Customer has B2B account (BR-CA-002)
- **Steps**:
  1. B2B customer enters credentials
  2. System authenticates user
  3. System identifies B2B account type
  4. System retrieves:
     - Company information
     - Account hierarchy (BR-CA-003)
     - Credit limits
     - Contract pricing
     - Approval workflows
  5. System loads B2B specific features
  6. System displays company name in UI
  7. If sub-account: Shows parent account info

### Alternative Flow 4: First-Time Login
- **Condition**: Customer logging in for first time
- **Steps**:
  1. Customer uses temporary password
  2. System detects first login
  3. System prompts password change
  4. Customer creates new password
  5. System validates password strength
  6. System updates password
  7. System prompts for profile completion
  8. Customer optionally completes profile
  9. System continues with normal login

### Alternative Flow 5: Remember Me Selected
- **Condition**: Customer selects "Remember me"
- **Steps**:
  1. Customer checks "Remember me" box
  2. System authenticates successfully
  3. System creates persistent cookie
  4. System generates refresh token
  5. System sets extended session timeout
  6. On return visit: Auto-authenticates
  7. System validates token validity
  8. System refreshes if near expiry

### Alternative Flow 6: Login During Checkout
- **Condition**: Guest customer logs in during checkout
- **Steps**:
  1. Guest customer at checkout chooses to login
  2. System preserves checkout progress
  3. Customer enters credentials
  4. System authenticates user
  5. System merges guest cart with account
  6. System populates saved addresses
  7. System loads saved payment methods
  8. System returns to checkout with data filled
  9. Customer continues checkout process

## Exception Flows

### Exception 1: Invalid Credentials
- **Condition**: Email/password combination incorrect
- **Steps**:
  1. Customer enters wrong credentials
  2. System validates and fails
  3. System increments failed attempt counter
  4. System displays generic error message
  5. System doesn't specify which field wrong
  6. System logs failed attempt
  7. Customer can retry
  8. After 5 attempts: System triggers security measures

### Exception 2: Account Locked
- **Condition**: Too many failed login attempts
- **Steps**:
  1. Customer exceeds attempt limit
  2. System locks account temporarily
  3. System displays lock message
  4. System shows unlock time (15 minutes)
  5. System sends security email
  6. System provides password reset option
  7. Customer must wait or reset password

### Exception 3: Account Suspended
- **Condition**: Account has been suspended
- **Steps**:
  1. Customer enters valid credentials
  2. System detects suspended status
  3. System displays suspension notice
  4. System provides reason if appropriate
  5. System shows contact information
  6. System prevents login
  7. System logs attempt

### Exception 4: Email Not Verified
- **Condition**: Account requires email verification
- **Steps**:
  1. Customer attempts login
  2. System detects unverified email
  3. System displays verification required message
  4. System offers to resend verification
  5. Customer requests new email
  6. System sends verification link
  7. Customer must verify to proceed

### Exception 5: Password Expired
- **Condition**: Password requires periodic change
- **Steps**:
  1. Customer enters expired password
  2. System detects expiration
  3. System prompts password change
  4. Customer enters new password
  5. System validates password rules
  6. System updates password
  7. Login continues with new password

### Exception 6: Concurrent Login Limit
- **Condition**: Account already logged in elsewhere
- **Steps**:
  1. Customer attempts login
  2. System detects active session
  3. System displays active session warning
  4. System offers options:
     - Continue and logout other session
     - Cancel login
  5. Customer chooses option
  6. If continue: System terminates other session
  7. System proceeds with new login

## Business Rules
- BR-CA-001: Support both registered and guest checkout
- BR-CA-002: Distinguish between B2C and B2B accounts
- BR-CA-003: Support account hierarchies
- BR-CA-006: Order history and reorder capabilities
- Password minimum 8 characters
- Account locks after 5 failed attempts
- Session timeout: 30 minutes inactive
- Remember me duration: 30 days
- Email verification may be required
- Strong password requirements enforced
- B2B accounts require additional validation

## Data Requirements
- Input Data:
  - Email or username
  - Password
  - Remember me preference
  - Device/browser information
  - IP address
  - Return URL (if redirected)
- Output Data:
  - Authentication token
  - Session ID
  - Customer profile data
  - Cart merge status
  - Login timestamp
  - Account preferences
  - Customer segment
- Data Validation:
  - Valid email format
  - Password not empty
  - Input sanitization
  - SQL injection prevention
  - XSS prevention

## UI/UX Considerations
- Clear, simple login form
- Password visibility toggle
- Inline validation feedback
- Loading state during authentication
- Clear error messages
- Password strength indicator
- Auto-focus on first field
- Enter key submits form
- Mobile-optimized layout
- Social login buttons prominent
- Accessibility features:
  - Label associations
  - Error announcements
  - Keyboard navigation
  - Screen reader support
- Remember username separately
- Caps lock warning
- Session timeout warning
- Keep me logged in explanation

## Security Considerations
- Password hashing (bcrypt/PBKDF2)
- HTTPS required
- CSRF token validation
- Account lockout mechanism
- Failed attempt logging
- IP-based rate limiting
- Session hijacking prevention
- Secure session storage
- Login anomaly detection
- Two-factor authentication
- CAPTCHA after failed attempts
- Audit trail of logins
- No password in logs
- Secure password reset

## Performance Requirements
- Login response: <2 seconds
- Session creation: <500ms
- Cart merge: <1 second
- Page redirect: <500ms
- Social login: <3 seconds
- 2FA code delivery: <5 seconds
- Support 1000 concurrent logins
- Session cache optimization
- Database query optimization

## Related Use Cases
- UC-007: Guest Checkout
- UC-008: Registered User Checkout
- UC-009: Create Account
- UC-012: Manage Account
- UC-044: Reset Password
- UC-045: Verify Email
- UC-046: Logout

## Notes
- Consider implementing single sign-on (SSO)
- Login location tracking for security
- Device fingerprinting for fraud prevention
- Progressive authentication for sensitive actions
- Consider passwordless login options
- Social login requires API keys
- Compliance with privacy regulations
- Consider biometric authentication for mobile

## Acceptance Criteria
- [ ] Valid credentials allow login
- [ ] Invalid credentials show error
- [ ] Account lockout after 5 attempts
- [ ] Remember me keeps session
- [ ] Password visibility toggle works
- [ ] Forgot password link accessible
- [ ] Social login functions (if enabled)
- [ ] 2FA process works (if enabled)
- [ ] Guest cart merges on login
- [ ] B2B accounts access special features
- [ ] Suspended accounts cannot login
- [ ] Session timeout works correctly
- [ ] HTTPS enforced
- [ ] Performance requirements met
- [ ] Mobile experience optimized
- [ ] Accessibility standards met
- [ ] Security measures in place