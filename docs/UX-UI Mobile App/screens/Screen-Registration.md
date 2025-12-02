# Registration Screen

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-AUTH-004
- **Primary Use Case(s)**: UC-009 (Create Account)
- **Business Requirements**: BR-CA-001, BR-CA-002, BR-CA-003
- **User Types**: Guest, New User
- **Access Level**: Public

## Screen Purpose
Enable new users to create accounts with email/password or social authentication. Collect necessary user information while minimizing friction. Support both B2C and B2B account creation flows.

## User Stories
- As a new user, I want to create an account quickly so that I can access personalized features
- As a customer, I want to sign up with social accounts so that registration is fast and easy
- As a B2B buyer, I want to request a business account so that I can access wholesale pricing
- As a user, I want minimal required fields so that registration doesn't take too long

## Screen Layout Structure

### Header
- Back Button
- Help Icon
- Progress Indicator (Step 1 of 2 for multi-step)

### Main Content
**Account Type Selector** (if B2B supported):
- "Personal Account" option (default selected)
- "Business Account" option
- Toggle or segmented control

**Social Registration** (Quick Option):
- Continue with Google
- Continue with Apple
- Continue with Facebook
- OR divider

**Email Registration Form**:
- Full Name (first and last name or combined)
- Email Address
- Phone Number (optional or required based on config)
- Password (with strength indicator)
- Confirm Password
- Terms and Conditions checkbox
- Privacy Policy checkbox
- Marketing opt-in checkbox (optional)

**B2B Additional Fields** (if Business selected):
- Company Name
- Tax ID / Business Number
- Business Type dropdown
- Company Size dropdown
- Industry dropdown

**Submit Button**:
- Create Account (primary CTA)
- Loading state

**Login Link**:
- "Already have an account? Sign In"

## Components Hierarchy
```
RegistrationScreen
├── Header
│   ├── Back Button
│   ├── Help Icon
│   └── Progress Indicator
├── Scrollable Content
│   ├── Title and Subtitle
│   ├── Account Type Selector (conditional)
│   ├── Social Registration Buttons
│   ├── Divider
│   ├── Registration Form
│   │   ├── Full Name Input
│   │   ├── Email Input (with validation)
│   │   ├── Phone Input (with country code)
│   │   ├── Password Input (with strength meter)
│   │   ├── Confirm Password Input
│   │   ├── B2B Fields Section (conditional)
│   │   ├── Terms Checkbox
│   │   ├── Privacy Checkbox
│   │   └── Marketing Opt-in Checkbox
│   ├── Create Account Button
│   └── Sign In Link
└── Footer (Terms links)
```

## Screen States

### Default State
- Personal Account selected
- Empty form fields
- Social options enabled
- Create Account button disabled until required fields filled

### Input/Validation State
- Real-time email format validation
- Password strength indicator (weak/medium/strong)
- Phone number format validation
- Confirm password match validation
- Terms checkboxes must be checked

### Loading State
- Create Account button shows spinner
- All inputs disabled
- Social buttons disabled

### Error State
- Email already exists: "This email is already registered. Sign in instead?"
- Weak password: Red strength indicator, tooltip with requirements
- Invalid phone: "Please enter a valid phone number"
- Terms not accepted: "Please accept Terms and Conditions"
- Network error: Toast with retry

### Success State
- Brief success checkmark animation
- Navigate to email verification or Home Screen
- Welcome email sent
- Account created toast

## Interactive Elements

| Element | Type | Action | Destination/Result |
|---------|------|--------|-------------------|
| Back Button | Icon Button | Tap | Navigate to previous screen |
| Account Type Toggle | Segmented Control | Tap | Switch between Personal/Business |
| Social Login Buttons | Buttons | Tap | Initiate OAuth flow, create account |
| Input Fields | Text Inputs | Type/Blur | Validate on blur, show errors |
| Password Field | Text Input | Type | Show strength indicator |
| Show/Hide Password | Icon Button | Tap | Toggle password visibility |
| Terms Checkbox | Checkbox | Tap | Required for submission |
| Privacy Checkbox | Checkbox | Tap | Required for submission |
| Marketing Opt-in | Checkbox | Tap | Optional, track preference |
| Create Account Button | Button | Tap | Submit form, create account |
| Sign In Link | Link | Tap | Navigate to Login Screen |
| Terms/Privacy Links | Links | Tap | Open respective documents |

## Data Requirements

### Data to Display
- Form field labels and placeholders
- Validation error messages
- Password strength requirements
- Terms and Privacy Policy content

### Data to Collect
- Full name
- Email address (unique, required)
- Phone number (format validated)
- Password (hashed before storage)
- Account type (B2C or B2B)
- B2B: Company info, tax ID, industry
- Terms acceptance timestamp
- Marketing opt-in preference
- Registration source (app, social provider)

### Data Validation Rules
- Email: Valid format, unique in system
- Password: Min 8 chars, 1 uppercase, 1 number, 1 special char
- Phone: Valid format for country
- Name: Min 2 characters
- B2B Tax ID: Valid format for country
- Age verification: Min age 13 (or local requirement)
- Terms and Privacy: Must be accepted

## Navigation

### Entry Points
- Sign Up link from Login Screen
- Sign Up from Home Screen (Logged Out)
- Checkout prompt (guest → create account)
- Wishlist prompt
- Review prompt

### Exit Points
- Success → Email Verification Screen or Home Screen (Logged In)
- Sign In link → Login Screen
- Back → Previous screen
- Social registration success → Home Screen (Logged In)

### Navigation Patterns
- Multi-step for B2B (Step 1: Personal info, Step 2: Business info)
- Single-step for B2C
- Return intent preserved through flow
- Email verification may be required before full access

## Responsive Behavior

### Mobile (<576px)
- Full-width form
- Stacked inputs
- Social buttons full width
- Keyboard avoidance scrolling

### Tablet (576px-992px)
- Centered form with max width
- Two-column layout for name fields
- More generous spacing

## Platform-Specific Considerations

### Mobile App Specific
- Auto-fill from system (iOS/Android)
- Keychain/Credential saving prompt
- Email keyboard for email field
- Phone keyboard for phone field
- Password autofill suggestions
- Biometric enrollment prompt post-registration
- Push notification permission request after registration
- Location permission request (for personalization)

## Business Logic Required

### B2B Account Verification
- **Question**: How are B2B accounts verified?
  - Manual admin approval?
  - Automatic approval with credit check?
  - Document upload required?
  - Phone verification?

### Email Verification Requirement
- **Question**: Is email verification mandatory before account access?
  - Required before any action?
  - Required before checkout?
  - Optional with reminder prompts?

### Duplicate Account Handling
- **Question**: If user tries to register with existing email:
  - Show error and suggest login?
  - Offer password reset?
  - Link accounts (if social)?
  - Block registration entirely?

## Accessibility Requirements
- Screen reader: "Registration screen. Create your account"
- All inputs labeled
- Error messages announced
- Password requirements announced
- Focus on first error field
- Minimum contrast and touch targets

## Performance Considerations
- Load time: <1 second
- Email uniqueness check: Debounced API call
- Password strength: Client-side calculation
- Form validation: Client-side first, server confirmation
- Social OAuth: Handle redirects efficiently

## Related Screens
- [Login Screen](Screen-Login.md)
- [Email Verification Screen] (future)
- [Home Screen (Logged In)](Screen-Home-LoggedIn.md)
- [B2B Account Setup] (future, multi-step)

## Design Notes
- Keep form minimal - only essential fields
- Progressive disclosure for B2B fields
- Clear password requirements upfront
- Social registration faster than email
- Show benefits of creating account
- Optional fields clearly marked
- Success state reassures user
- Email verification link sent immediately
- Welcome email with getting started tips

## Wireframe Reference
- Mobile App Wireframes, Section 1.4: Registration Screen
- Authentication Flows: Registration, Social OAuth, B2B Onboarding
