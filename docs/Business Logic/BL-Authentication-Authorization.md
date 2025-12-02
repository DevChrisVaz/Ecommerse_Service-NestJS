# Business Rules - Authentication & Authorization

## Document Metadata
- **Document ID**: BR-DOC-001
- **Version**: 1.0
- **Date**: November 19, 2024
- **Related Screens**: MOB-AUTH-003, MOB-AUTH-004, WEB-AUTH-001, WEB-AUTH-002, ADMIN-DASH-001
- **Related Use Cases**: UC-006, UC-009, UC-012
- **Related Requirements**: BR-CA-001, BR-CA-002, BR-CA-003

## Business Rules

### BR-AUTH-001: Password Complexity Requirements

**Description:**
Passwords must meet minimum security requirements to protect user accounts from unauthorized access.

**Trigger Condition:**
- User creates new account
- User changes password
- User resets password

**Rule Logic:**
- IF password length < 8 characters THEN reject with error
- IF password does not contain uppercase letter THEN reject with error
- IF password does not contain lowercase letter THEN reject with error
- IF password does not contain number THEN reject with error
- IF password does not contain special character THEN reject with error
- IF password matches any of last 5 passwords THEN reject with error
- IF password contains user email or name THEN reject with error
- ELSE accept password

**Examples:**
- Example 1: "Pass123!" - REJECTED (too short)
- Example 2: "MySecurePass123!" - ACCEPTED
- Example 3: "password123" - REJECTED (no uppercase, no special char)

**Affected Screens:**
- MOB-AUTH-004 Registration - Password field validation
- WEB-AUTH-002 Registration Page - Password creation
- Account Settings - Password change functionality

**Validation Requirements:**
- Real-time validation as user types
- Clear indicator of requirements met/unmet
- Strength meter showing password quality
- Prevent common passwords (top 10000 list)

**Error Handling:**
- Error condition: Password doesn't meet requirements
- Error message: "Password must be at least 8 characters and contain uppercase, lowercase, number, and special character"

**Exceptions:**
- Federated login users (OAuth) don't set passwords
- Temporary passwords for B2B accounts may have different rules

**Business Rationale:**
Strong passwords reduce account compromise risk and potential fraud losses. Industry standard security practices require complex passwords.

---

### BR-AUTH-002: Account Lockout Policy

**Description:**
Accounts are temporarily locked after multiple failed login attempts to prevent brute force attacks.

**Trigger Condition:**
Failed login attempt detected

**Rule Logic:**
- IF failed attempts = 3 within 15 minutes THEN show CAPTCHA
- IF failed attempts = 5 within 15 minutes THEN lock account for 15 minutes
- IF failed attempts = 10 within 1 hour THEN lock account for 1 hour
- IF failed attempts = 20 within 24 hours THEN lock account for 24 hours and notify security
- ELSE allow login attempt

**Examples:**
- Example 1: 3 failed attempts → CAPTCHA required
- Example 2: 5 failed attempts in 10 minutes → Account locked for 15 minutes
- Example 3: 2 failed attempts, wait 20 minutes, 2 more attempts → No lockout (outside window)

**Affected Screens:**
- MOB-AUTH-003 Login - Shows lockout message
- WEB-AUTH-001 Login Page - Displays remaining lockout time
- Admin Panel - Security dashboard shows locked accounts

**Validation Requirements:**
- Track attempts by email AND IP address
- Clear countdown timer for lockout period
- Option to unlock via email verification
- Admin override capability

**Error Handling:**
- Error condition: Account locked
- Error message: "Account temporarily locked due to multiple failed attempts. Try again in [X] minutes."

**Exceptions:**
- Admin accounts have stricter policy (3 attempts = lock)
- B2B accounts may have custom policies
- Password reset bypasses lockout

**Business Rationale:**
Prevents automated attacks while allowing legitimate users to recover. Progressive lockout minimizes user frustration while maintaining security.

---

### BR-AUTH-003: Session Management Rules

**Description:**
User sessions must be managed securely with appropriate timeouts based on user type and activity.

**Trigger Condition:**
- User logs in
- User activity detected
- Timeout period reached

**Rule Logic:**
- IF user inactive for 30 minutes (web) THEN expire session
- IF user inactive for 7 days (mobile) THEN expire session
- IF user selects "Remember Me" THEN extend session to 30 days
- IF admin user inactive for 15 minutes THEN expire session
- IF suspicious activity detected THEN immediately terminate session
- IF user logs in from new device THEN notify via email
- ELSE maintain active session

**Examples:**
- Example 1: Customer shops for 20 minutes, idle 31 minutes → Session expired
- Example 2: Mobile user with "Remember Me", idle 6 days → Session active
- Example 3: Admin idle for 16 minutes → Must re-authenticate

**Affected Screens:**
- All authenticated screens - Session validation
- Login screens - New session creation
- Account dashboard - Active sessions display

**Validation Requirements:**
- Validate session token on each request
- Refresh token rotation for extended sessions
- Device fingerprinting for security
- Concurrent session limits (5 for regular, 1 for admin)

**Error Handling:**
- Error condition: Session expired
- Error message: "Your session has expired for security. Please log in again."

**Exceptions:**
- API tokens for B2B integration have different rules
- Guest sessions last 2 hours
- Checkout process extends timeout to prevent loss

**Business Rationale:**
Balances security with user convenience. Shorter timeouts for sensitive operations, longer for general browsing.

---

### BR-AUTH-004: Two-Factor Authentication (2FA)

**Description:**
Optional or required two-factor authentication for enhanced account security.

**Trigger Condition:**
- User enables 2FA
- High-value transaction initiated
- Admin account login
- Suspicious login attempt

**Rule Logic:**
- IF user has 2FA enabled THEN require second factor on login
- IF transaction > $1000 AND 2FA not enabled THEN prompt to enable
- IF admin account THEN 2FA mandatory
- IF login from new country THEN require 2FA even if not enabled
- IF 2FA code incorrect 3 times THEN lock 2FA for 1 hour
- ELSE proceed with single factor

**Examples:**
- Example 1: Regular login with 2FA enabled → Enter code from authenticator app
- Example 2: $1500 order, no 2FA → Prompted to verify via email/SMS
- Example 3: Admin login → Must use 2FA (no option to skip)

**Affected Screens:**
- Login screens - 2FA code entry
- Account Security Settings - 2FA setup
- Checkout - High-value order verification

**Validation Requirements:**
- Support TOTP (Time-based One-Time Password)
- SMS backup codes (10 single-use codes)
- 30-second window for code validity
- QR code for easy authenticator setup

**Error Handling:**
- Error condition: Invalid 2FA code
- Error message: "Invalid verification code. Please check your authenticator app."

**Exceptions:**
- Trusted devices can skip 2FA for 30 days
- Emergency access codes for account recovery
- Customer service can temporarily disable with verification

**Business Rationale:**
Significantly reduces account takeover risk. Mandatory for high-risk operations, optional for regular users to maintain usability.

---

### BR-AUTH-005: B2B Authorization Hierarchy

**Description:**
Business accounts have hierarchical authorization levels with different permissions.

**Trigger Condition:**
- B2B user performs action
- Purchase order creation
- Account management task

**Rule Logic:**
- IF user role = "Viewer" THEN read-only access
- IF user role = "Purchaser" AND order < $5000 THEN allow direct purchase
- IF user role = "Purchaser" AND order >= $5000 THEN require approval
- IF user role = "Approver" THEN can approve orders up to limit
- IF user role = "Admin" THEN full account management
- IF action exceeds role permissions THEN deny with explanation
- ELSE allow action

**Examples:**
- Example 1: Purchaser creates $3000 PO → Processed immediately
- Example 2: Purchaser creates $8000 PO → Routed for approval
- Example 3: Viewer tries to place order → Denied, read-only access

**Affected Screens:**
- MOB-B2B-001 B2B Dashboard - Role-based UI
- WEB-B2B-002 Create PO Page - Approval thresholds shown
- ADMIN-CUST-003 B2B Accounts - Role management

**Validation Requirements:**
- Role assignment by account admin only
- Approval limits configurable per role
- Audit trail of all authorization changes
- Cannot delete last admin

**Error Handling:**
- Error condition: Insufficient permissions
- Error message: "You don't have permission to [action]. Contact your account administrator."

**Exceptions:**
- Emergency override by customer service
- Temporary elevation for specific transactions
- Custom roles for enterprise accounts

**Business Rationale:**
Maintains financial controls and purchasing governance required by business customers. Enables delegation while maintaining oversight.

---

### BR-AUTH-006: Guest Checkout Permissions

**Description:**
Guest users can make purchases without registration but with certain limitations.

**Trigger Condition:**
Guest user proceeds to checkout

**Rule Logic:**
- IF guest checkout enabled for store THEN allow
- IF order contains subscription products THEN require registration
- IF order contains age-restricted items THEN require age verification
- IF order value > $500 THEN require email verification
- IF shipping to high-risk location THEN require additional verification
- IF B2B products in cart THEN require business account
- ELSE allow guest checkout

**Examples:**
- Example 1: $50 regular product order → Guest checkout allowed
- Example 2: Subscription product in cart → Must create account
- Example 3: $750 order → Email verification required before proceeding

**Affected Screens:**
- MOB-CHK-001 Checkout - Guest vs registered options
- WEB-CHK-001 Checkout Page - Guest limitations shown
- Cart screens - Registration prompts for restricted items

**Validation Requirements:**
- Email address required and validated
- Phone number for shipping notifications
- Cannot access order history without account
- Limited to 1 order per email per 24 hours

**Error Handling:**
- Error condition: Guest checkout not allowed
- Error message: "This order requires an account due to [reason]. Registration is quick and free."

**Exceptions:**
- Charitable/non-profit orders may have different rules
- Digital products may not require full information
- In-store pickup may have relaxed requirements

**Business Rationale:**
Reduces checkout friction for new customers while maintaining security and enabling required features for complex orders.

---

### BR-AUTH-007: Account Creation Validation

**Description:**
New account creation requires validation to prevent fraud and ensure data quality.

**Trigger Condition:**
User submits registration form

**Rule Logic:**
- IF email already exists THEN show login option
- IF email domain is disposable/temporary THEN reject
- IF phone number invalid format THEN reject
- IF age < 13 THEN reject (COPPA compliance)
- IF age < 18 AND restricted products THEN require parental consent
- IF B2B registration AND no tax ID THEN require verification
- IF suspicious patterns detected THEN require CAPTCHA
- ELSE create account

**Examples:**
- Example 1: user@tempmail.com → Rejected, disposable email
- Example 2: Age entered as 12 → Rejected, too young
- Example 3: B2B without tax ID → Pending verification status

**Affected Screens:**
- MOB-AUTH-004 Registration - Form validation
- WEB-AUTH-002 Registration Page - Real-time validation
- Admin customer creation - Override capabilities

**Validation Requirements:**
- Email format validation (RFC 5322)
- Email deliverability check
- Phone number format per country
- Age calculation from birth date
- Business verification for B2B

**Error Handling:**
- Error condition: Invalid registration data
- Error message: Specific to validation failure with guidance

**Exceptions:**
- Admin can create accounts with overrides
- Bulk B2B account creation via CSV
- Social login bypasses some validation

**Business Rationale:**
Ensures account quality, prevents fraud, maintains regulatory compliance, and enables proper communication with customers.

---

### BR-AUTH-008: Single Sign-On (SSO) Integration

**Description:**
Support for federated authentication via OAuth providers and enterprise SSO.

**Trigger Condition:**
User chooses SSO login option

**Rule Logic:**
- IF SSO provider is configured THEN allow authentication
- IF email from SSO matches existing account THEN merge accounts
- IF first SSO login THEN create account with provider data
- IF B2B domain has SAML configured THEN redirect to identity provider
- IF SSO token expired THEN re-authenticate with provider
- IF provider unavailable THEN fallback to password login
- ELSE proceed with SSO authentication

**Examples:**
- Example 1: Login with Google → Account created/matched by email
- Example 2: B2B user with SAML → Redirected to company identity provider
- Example 3: Facebook login fails → Show password login option

**Affected Screens:**
- Login screens - SSO provider buttons
- Registration - Skip for SSO users
- Account settings - Link/unlink providers

**Validation Requirements:**
- Verify SSO token signature
- Check token expiration
- Validate email from provider
- Map provider roles to system roles

**Error Handling:**
- Error condition: SSO provider error
- Error message: "Unable to sign in with [provider]. Try password login or another provider."

**Exceptions:**
- Admin accounts cannot use consumer SSO
- Some regions may restrict certain providers
- Enterprise SSO may override standard rules

**Business Rationale:**
Reduces password fatigue, improves conversion, enables enterprise integration, while maintaining security standards.

---

### BR-AUTH-009: Account Recovery Process

**Description:**
Secure account recovery process for forgotten passwords or locked accounts.

**Trigger Condition:**
User initiates password reset or account recovery

**Rule Logic:**
- IF email exists THEN send reset link (always show success for security)
- IF reset link clicked within 1 hour THEN allow password reset
- IF reset link expired THEN require new request
- IF account locked THEN include unlock in reset process
- IF 2FA enabled THEN require backup code or admin verification
- IF multiple reset requests (>3 in 1 hour) THEN add CAPTCHA
- IF B2B account THEN notify account admin
- ELSE standard reset process

**Examples:**
- Example 1: Forgot password → Email sent → Click link → Set new password
- Example 2: Account locked + forgot password → Reset unlocks account
- Example 3: 2FA enabled, lost device → Requires backup code

**Affected Screens:**
- MOB-AUTH-005 Password Recovery
- WEB-AUTH-003 Password Reset Page
- Email templates for reset flow

**Validation Requirements:**
- Reset token single-use only
- Strong random token generation
- Clear password requirements shown
- Cannot reuse recent passwords

**Error Handling:**
- Error condition: Invalid/expired reset token
- Error message: "This password reset link has expired. Please request a new one."

**Exceptions:**
- Admin accounts may require phone verification
- High-value accounts need customer service verification
- B2B accounts may have custom recovery workflow

**Business Rationale:**
Balances security with user self-service. Reduces support burden while preventing account takeover through recovery process.

---

### BR-AUTH-010: Role-Based Access Control (RBAC)

**Description:**
System permissions are controlled through role assignments with specific capabilities.

**Trigger Condition:**
User attempts to access feature or perform action

**Rule Logic:**
- IF user.role.permissions includes required permission THEN allow
- IF accessing own data AND user.role allows self-management THEN allow
- IF admin role AND not restricted admin area THEN allow
- IF customer service role AND viewing customer data THEN allow read-only
- IF no matching permission THEN deny access
- IF permission requires additional verification THEN prompt for verification
- ELSE check inherited permissions from role hierarchy

**Examples:**
- Example 1: Customer Service views order → Read-only access granted
- Example 2: Customer Service tries to refund → Requires Finance role
- Example 3: Admin accesses system settings → Full access granted

**Affected Screens:**
- Admin Panel - All screens check permissions
- Customer screens - Feature availability
- B2B screens - Role-specific functions

**Validation Requirements:**
- Permission check on every protected action
- Role assignment audit trail
- Cannot remove own admin role
- Regular permission audit

**Error Handling:**
- Error condition: Permission denied
- Error message: "You need [permission_name] permission to perform this action."

**Exceptions:**
- Break-glass emergency access with logging
- Temporary permission elevation with expiry
- System maintenance mode overrides

**Business Rationale:**
Ensures proper segregation of duties, maintains data security, enables compliance with regulations, and prevents unauthorized actions.

---

## Cross-Functional Rules

### Session Security Headers
All authenticated sessions must include:
- CSRF tokens for state-changing operations
- Secure flag on session cookies
- HttpOnly flag to prevent XSS
- SameSite attribute for CSRF protection

### Audit Logging Requirements
All authentication events must be logged:
- Login attempts (success/failure)
- Password changes
- Permission changes
- Account locks/unlocks
- 2FA events
- Session terminations

### Compliance Requirements
- GDPR: Right to data access and deletion
- PCI DSS: Secure authentication for payment data access
- SOC 2: Access controls and audit trails
- COPPA: Age verification for under-13 users

### Integration Points
- Identity providers (OAuth, SAML)
- Email service for notifications
- SMS gateway for 2FA
- Fraud detection service
- Customer service tools

---

**Document Version**: 1.0
**Last Updated**: November 19, 2024
**Next Review**: Q1 2025
**Owner**: Security Team / Business Analysis