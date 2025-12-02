# Use Case: Create Account

## Use Case ID
UC-009

## Use Case Name
Create Account

## Actor(s)
- Primary Actor: Prospective Customer
- Secondary Actors: System, Email Service, Validation Service

## Preconditions
- Registration form is accessible
- Email service is operational
- System can create new accounts
- Customer does not have existing account with same email

## Postconditions
- Success: Account created, customer logged in, welcome email sent
- Failure: Account not created, error message displayed

## Triggers
- Customer clicks "Create Account" or "Sign Up"
- Customer chooses to register during checkout
- Customer accepts invitation to register
- Customer registers after guest purchase

## Basic Flow (Happy Path)
1. Customer navigates to registration page
2. System displays registration form with fields:
   - Email address (required)
   - Password (required)
   - Confirm password (required)
   - First name (required)
   - Last name (required)
   - Phone number (optional)
   - Date of birth (optional)
   - Marketing preferences (optional)
   - Terms acceptance checkbox (required)
3. Customer enters email address
4. System validates email format in real-time
5. System checks email uniqueness
6. Customer creates password
7. System displays password requirements:
   - Minimum 8 characters
   - At least one uppercase letter
   - At least one lowercase letter
   - At least one number
   - At least one special character
8. System shows password strength indicator
9. Customer confirms password
10. System validates passwords match
11. Customer enters personal information
12. Customer selects marketing preferences
13. Customer reads and accepts terms of service
14. Customer clicks "Create Account"
15. System performs final validation:
    - All required fields complete
    - Email not already registered
    - Password meets requirements
    - Terms accepted
16. System creates account record
17. System assigns customer segment (BR-CS-001)
18. System generates verification email
19. System sends welcome email with verification link
20. System logs customer in automatically
21. System displays account dashboard or continues checkout
22. System triggers new customer analytics

## Alternative Flows

### Alternative Flow 1: Social Media Registration
- **Condition**: Customer chooses social registration
- **Steps**:
  1. Customer clicks social media button (Google, Facebook, etc.)
  2. System redirects to social provider
  3. Customer authorizes app permissions
  4. System receives profile data from provider
  5. System pre-fills registration with:
     - Email
     - Name
     - Profile picture
  6. Customer completes missing fields
  7. Customer accepts terms
  8. System creates account linked to social profile
  9. System skips email verification
  10. Customer logged in immediately

### Alternative Flow 2: B2B Account Registration
- **Condition**: Business account registration (BR-CA-002)
- **Steps**:
  1. Customer selects "Business Account"
  2. System displays B2B registration form
  3. Additional fields required:
     - Company name
     - Tax ID/Business number
     - Industry type
     - Company size
     - Business address
     - Authorized signatory
  4. Customer provides business documentation
  5. System validates tax ID format
  6. Customer requests NET payment terms
  7. System creates B2B account pending approval
  8. System sends to credit check workflow
  9. System notifies sales team
  10. Customer receives pending approval message

### Alternative Flow 3: Registration During Checkout
- **Condition**: Guest converts during checkout
- **Steps**:
  1. Guest customer in checkout flow
  2. System offers "Create account for faster checkout"
  3. Customer opts to create account
  4. System pre-fills email from checkout
  5. Customer creates password only
  6. System uses checkout data for profile
  7. System creates account
  8. Customer continues checkout as registered user
  9. Order associates with new account

### Alternative Flow 4: Invitation-Based Registration
- **Condition**: Customer has referral/invitation
- **Steps**:
  1. Customer clicks invitation link
  2. System recognizes referral code
  3. System pre-fills referred by information
  4. System displays special offer/bonus
  5. Customer completes registration
  6. System applies referral benefits
  7. System credits referrer
  8. System tracks referral source

### Alternative Flow 5: Age-Restricted Registration
- **Condition**: Business requires age verification
- **Steps**:
  1. Customer begins registration
  2. System requires date of birth
  3. Customer enters birth date
  4. System calculates age
  5. If under required age:
     - System prevents registration
     - Shows age requirement message
  6. If of age:
     - Registration continues
     - Age verification flag set

### Alternative Flow 6: Progressive Registration
- **Condition**: Minimal initial registration
- **Steps**:
  1. Customer provides only email and password
  2. System creates basic account
  3. Customer can browse and shop
  4. At checkout: System requests additional info
  5. Customer provides required details
  6. System updates account progressively
  7. Full profile built over time

## Exception Flows

### Exception 1: Email Already Registered
- **Condition**: Email exists in system
- **Steps**:
  1. Customer enters existing email
  2. System detects duplicate
  3. System shows "Email already registered"
  4. System offers password reset option
  5. System suggests login instead
  6. Customer can try different email
  7. Or customer can recover existing account

### Exception 2: Weak Password
- **Condition**: Password doesn't meet requirements
- **Steps**:
  1. Customer enters weak password
  2. System shows specific requirements not met
  3. System prevents form submission
  4. Customer strengthens password
  5. System re-validates
  6. System shows strength improvement
  7. Registration continues when valid

### Exception 3: Invalid Business Information (B2B)
- **Condition**: Business validation fails
- **Steps**:
  1. System cannot validate tax ID
  2. System shows validation error
  3. System requests correct information
  4. Customer provides updated details
  5. If still invalid:
     - System allows manual review request
     - Account created as pending
  6. Manual verification required

### Exception 4: Email Verification Fails
- **Condition**: Verification email not delivered
- **Steps**:
  1. Customer doesn't receive email
  2. Customer requests resend
  3. System checks email status
  4. System resends verification
  5. If multiple failures:
     - System suggests checking spam
     - Offers alternate email option
  6. Customer can verify later

### Exception 5: Terms Not Accepted
- **Condition**: Customer doesn't accept terms
- **Steps**:
  1. Customer tries to submit without accepting
  2. System highlights terms checkbox
  3. System shows "Terms must be accepted"
  4. System prevents account creation
  5. Customer must accept to proceed
  6. System logs terms acceptance

### Exception 6: Registration Spam/Bot
- **Condition**: Suspicious registration pattern
- **Steps**:
  1. System detects bot-like behavior
  2. System presents CAPTCHA challenge
  3. If CAPTCHA fails:
     - Registration blocked
     - IP temporarily banned
  4. If passes:
     - Registration continues
     - Activity logged for monitoring

## Business Rules
- BR-CA-001: Support both registered and guest checkout
- BR-CA-002: Distinguish between B2C and B2B accounts
- BR-CS-001: Automatic customer classification
- BR-CS-003: Tier-based loyalty status
- Email must be unique per account
- Password minimum 8 characters with complexity
- Age restrictions may apply (13+ or 18+)
- Business accounts require tax ID
- Terms of service acceptance mandatory
- Marketing consent optional
- Account activation may be required

## Data Requirements
- Input Data:
  - Email address
  - Password
  - First and last name
  - Phone number (optional)
  - Birth date (optional)
  - Company details (B2B)
  - Tax ID (B2B)
  - Marketing preferences
  - Terms acceptance
  - Referral code (if applicable)
- Output Data:
  - Customer ID
  - Account credentials
  - Verification token
  - Welcome email
  - Customer segment assignment
  - Loyalty program enrollment
  - Session token
- Data Validation:
  - Email format (RFC 5322)
  - Email uniqueness
  - Password complexity
  - Required fields present
  - Phone number format
  - Tax ID format (B2B)
  - Age calculation

## UI/UX Considerations
- Clean, simple registration form
- Progressive disclosure of fields
- Real-time validation feedback
- Password strength indicator
- Show/hide password toggle
- Clear field labels and help text
- Social registration prominent
- Mobile-optimized layout
- Auto-capitalization for names
- Smart defaults for country/state
- Clear benefits of registration
- Privacy policy link accessible
- Terms of service link
- Loading states during submission
- Success confirmation clear
- Accessibility features:
  - Proper form labels
  - Error announcements
  - Tab navigation
  - Screen reader compatible

## Security Considerations
- Password hashing (bcrypt/PBKDF2)
- HTTPS required for form
- CAPTCHA for bot prevention
- Rate limiting on registrations
- Email verification required
- SQL injection prevention
- XSS protection
- CSRF token validation
- Suspicious pattern detection
- IP-based restrictions
- Password complexity enforcement
- Secure password storage
- Terms acceptance logging
- GDPR compliance for data collection

## Performance Requirements
- Form load: <1 second
- Email uniqueness check: <500ms
- Account creation: <2 seconds
- Email send: <5 seconds
- Auto-login: <1 second
- Social auth: <3 seconds
- Support 100 concurrent registrations
- Database indexing on email
- Async email sending

## Related Use Cases
- UC-006: Customer Login
- UC-007: Guest Checkout
- UC-008: Registered User Checkout
- UC-012: Manage Account
- UC-045: Verify Email
- UC-044: Reset Password
- UC-051: Subscribe to Newsletter

## Notes
- Consider implementing single sign-on (SSO)
- Social registration increases conversion
- Progressive profiling improves completion
- B2B registration may require manual approval
- Referral programs need tracking
- GDPR requires explicit consent
- Welcome email should provide value
- Consider gamification for profile completion
- Two-factor authentication optional setup

## Acceptance Criteria
- [ ] Registration form displays correctly
- [ ] Email validation works in real-time
- [ ] Email uniqueness check functions
- [ ] Password requirements enforced
- [ ] Password strength indicator works
- [ ] All required fields validated
- [ ] Account creates successfully
- [ ] Welcome email sends
- [ ] Verification email sends
- [ ] Auto-login works after registration
- [ ] Social registration functions
- [ ] B2B registration captures business data
- [ ] Terms acceptance required
- [ ] Marketing preferences saved
- [ ] Referral codes process correctly
- [ ] Age verification works if required
- [ ] CAPTCHA prevents bot registration
- [ ] Mobile experience optimized
- [ ] Accessibility standards met
- [ ] Performance requirements achieved