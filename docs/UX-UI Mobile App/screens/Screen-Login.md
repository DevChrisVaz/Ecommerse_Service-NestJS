# Login Screen

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-AUTH-003
- **Primary Use Case(s)**: UC-006 (Customer Login)
- **Business Requirements**: BR-CA-001, BR-CA-002
- **User Types**: Guest, Returning Customer
- **Access Level**: Public

## Screen Purpose
Authenticate users through email/password, social login, or biometric authentication. Provide secure access to account features, saved data, and personalized experiences.

## User Stories
- As a returning customer, I want to log in quickly so that I can access my account and saved items
- As a user, I want to use biometric login so that I can access my account securely without typing
- As a customer, I want to log in with social accounts so that I don't need to remember another password
- As a forgetful user, I want to reset my password easily so that I can regain account access

## Screen Layout Structure

### Header
- **Back Button**: Return to previous screen
- **Help Icon**: Access login help/support

### Main Content Area
**Logo Section**:
- App logo centered
- Welcome message: "Welcome Back"
- Subtitle: "Sign in to continue"

**Biometric Auth Section** (if available):
- Fingerprint or Face ID icon
- "Use [Biometric Type] to Sign In" button
- Shown only if biometric is set up

**Login Form**:
- **Email/Phone Input**:
  - Label: "Email or Phone Number"
  - Input field with email/phone icon
  - Email/phone keyboard type
  - Clear button (X) when filled

- **Password Input**:
  - Label: "Password"
  - Input field with lock icon
  - Show/hide password toggle (eye icon)
  - Secure text entry

- **Remember Me** checkbox (optional)

- **Forgot Password** link (right-aligned)

**Primary Action**:
- **Sign In** button (full width, primary color)
- Loading spinner when processing

**Divider**:
- Horizontal line with "OR" text

**Social Login Options**:
- **Continue with Google** button
- **Continue with Apple** button
- **Continue with Facebook** button
- Icons + text, full width buttons

**Registration Link**:
- "Don't have an account?" text
- **Sign Up** link (colored, bold)

**Guest Browse Option**:
- "Skip for now" link
- "Continue as Guest" button (subtle)

### Footer
- Terms & Privacy links
- Version number (small text)

## Components Hierarchy
```
LoginScreen
├── Header Component
│   ├── Back Button
│   └── Help Icon
├── Scrollable Content
│   ├── Logo Section
│   │   ├── App Logo
│   │   ├── Welcome Text
│   │   └── Subtitle
│   ├── Biometric Auth Button (conditional)
│   │   ├── Biometric Icon
│   │   └── Button Text
│   ├── Login Form
│   │   ├── Email/Phone Input
│   │   │   ├── Label
│   │   │   ├── Input Field
│   │   │   ├── Input Icon
│   │   │   └── Clear Button
│   │   ├── Password Input
│   │   │   ├── Label
│   │   │   ├── Input Field
│   │   │   ├── Lock Icon
│   │   │   └── Show/Hide Toggle
│   │   ├── Remember Me Checkbox
│   │   └── Forgot Password Link
│   ├── Sign In Button
│   ├── Divider with OR Text
│   ├── Social Login Buttons
│   │   ├── Google Login Button
│   │   ├── Apple Login Button
│   │   └── Facebook Login Button
│   ├── Registration Link Section
│   │   ├── Prompt Text
│   │   └── Sign Up Link
│   └── Guest Option
│       └── Continue as Guest Button
├── Footer Component
│   ├── Terms Link
│   ├── Privacy Link
│   └── Version Text
```

## Screen States

### Default State
- Empty input fields
- Sign In button enabled
- All login options visible
- Biometric shown if device supports and user enrolled

### Input State
- Email/phone validation on blur
- Password field shows/hides on toggle
- Clear button appears when email filled
- Sign In enabled when both fields have content

### Loading State
- Sign In button shows spinner, disabled
- All inputs disabled during authentication
- Social login buttons disabled
- Biometric prompt shown (if applicable)

### Error State
- **Invalid Credentials**:
  - Error message: "Email or password is incorrect"
  - Red border on email and password fields
  - Shake animation on form
  - Forgot Password link highlighted

- **Network Error**:
  - Toast: "Unable to connect. Please try again."
  - Retry button

- **Account Locked**:
  - Error message: "Account temporarily locked due to multiple failed attempts"
  - Support contact link

- **Biometric Failed**:
  - Fallback to password entry
  - Error toast: "Biometric authentication failed"

### Success State
- Success checkmark animation (brief)
- Navigate to intended destination or Home Screen
- Store authentication token
- Sync user data

## Interactive Elements

| Element | Type | Action | Destination/Result |
|---------|------|--------|-------------------|
| Back Button | Icon Button | Tap | Navigate to previous screen |
| Help Icon | Icon Button | Tap | Open login help/support modal |
| Biometric Auth Button | Button | Tap | Trigger biometric authentication |
| Email/Phone Input | Text Input | Type | Validate format on blur |
| Clear Button | Icon Button | Tap | Clear email/phone field |
| Password Input | Text Input | Type | Secure text entry |
| Show/Hide Password | Icon Button | Tap | Toggle password visibility |
| Remember Me | Checkbox | Tap | Toggle remember me state |
| Forgot Password | Link | Tap | Navigate to Password Recovery Screen |
| Sign In Button | Button (Primary) | Tap | Authenticate user, navigate on success |
| Google Login | Button | Tap | Initiate Google OAuth flow |
| Apple Login | Button | Tap | Initiate Apple Sign In flow |
| Facebook Login | Button | Tap | Initiate Facebook OAuth flow |
| Sign Up Link | Link | Tap | Navigate to Registration Screen |
| Continue as Guest | Button | Tap | Navigate to Home Screen (Guest mode) |
| Terms Link | Link | Tap | Open Terms of Service |
| Privacy Link | Link | Tap | Open Privacy Policy |

## Data Requirements

### Data to Display
- Placeholder text for inputs
- Error messages
- Biometric availability status
- Social login provider icons

### Data to Collect
- Email address or phone number
- Password
- Remember me preference
- Login method analytics (email, social, biometric)
- Failed attempt tracking (security)

### Data Validation Rules
- **Email**: Valid email format (regex validation)
- **Phone**: Valid phone number format (if supported)
- **Password**: Minimum length (no validation beyond presence for login)
- **Rate limiting**: Max 5 failed attempts before temporary lockout
- **Input sanitization**: Prevent injection attacks

## Navigation

### Entry Points
- Sign In button from Home Screen (Logged Out)
- Account tab when not logged in
- Checkout process (if cart requires authentication)
- Wishlist action (requires login)
- Write review (requires login)
- Deep link with return intent

### Exit Points
- Successful login → Intended destination or Home Screen (Logged In)
- Sign Up link → Registration Screen
- Forgot Password → Password Recovery Screen
- Continue as Guest → Home Screen (Guest mode)
- Back button → Previous screen
- Social login success → Home Screen (Logged In)

### Navigation Patterns
- **Return intent**: After login, navigate to originally intended screen
- **Deep linking**: Support login with return URL
- **Stack management**: Clear login from stack after successful authentication
- **Session persistence**: Stay logged in across app launches

## Responsive Behavior (for Mobile App)

### Mobile (<576px - Small Phones)
- Full-screen layout
- Stacked inputs (full width)
- Social buttons full width
- Logo smaller on compact screens
- Keyboard avoidance (scroll form up)

### Tablet (576px-992px)
- Centered login card with max width
- More generous spacing
- Larger logo and branding
- Side padding for readability

## Platform-Specific Considerations

### Mobile App Specific
- **Biometric Authentication**:
  - Face ID (iOS)
  - Touch ID (iOS)
  - Fingerprint (Android)
  - Platform-specific prompts

- **Auto-fill**:
  - iOS Password AutoFill
  - Android Autofill Framework
  - Credential manager integration

- **Keyboard Management**:
  - Auto-focus on email field
  - Next/Done keyboard buttons
  - Keyboard dismissal on outside tap
  - Scroll to keep inputs visible

- **Social Login**:
  - Native iOS Sign in with Apple
  - Google Sign-In SDK
  - Facebook Login SDK
  - Handle callback URLs

- **Security**:
  - Secure text entry for password
  - No password caching
  - SSL pinning for auth requests
  - Jailbreak/root detection

- **Haptic Feedback**: On error, success
- **Dark Mode**: Adaptive form styling

## Accessibility Requirements
- **Screen reader announcements**:
  - "Login screen. Enter your email and password to sign in"
  - "Email or phone number, required field"
  - "Password, required field, secure text entry"
  - "Sign in button"
  - Error messages announced immediately

- **Keyboard navigation**: External keyboard support
  - Tab through inputs
  - Enter to submit form

- **Focus management**:
  - Auto-focus on email field on load
  - Focus on error field after validation failure

- **Color contrast**: All text minimum 4.5:1
- **Touch targets**: All buttons minimum 44x44pt
- **Labels**: All inputs have associated labels

## Performance Considerations
- **Load time targets**: <1 second initial render
- **Authentication speed**: <2 seconds for credential validation
- **Biometric speed**: <1 second for biometric check
- **Social login**: <3 seconds for provider handshake
- **Network optimization**: Retry logic with exponential backoff
- **Offline handling**: Show clear offline message
- **Token storage**: Secure keychain storage (iOS), Keystore (Android)

## Related Screens
- [Home Screen (Logged Out)](Screen-Home-LoggedOut.md) - Pre-login state
- [Home Screen (Logged In)](Screen-Home-LoggedIn.md) - Post-login destination
- [Registration Screen](Screen-Registration.md) - New account creation
- [Password Recovery Screen](Screen-Password-Recovery.md) - Forgot password flow
- [Profile Screen](Screen-Profile.md) - Account management

## Design Notes
- **Biometric Priority**:
  - Show biometric option prominently if available
  - Faster authentication UX
  - Fallback to password always available

- **Social Login Order**:
  - Apple first (iOS requirement if supported)
  - Google second (most common)
  - Facebook third
  - Platform-specific ordering

- **Error Handling**:
  - Friendly, non-technical error messages
  - Actionable solutions ("Try forgot password")
  - Never reveal which field is wrong (security)
  - Clear retry mechanisms

- **Security Best Practices**:
  - Rate limiting to prevent brute force
  - Account lockout after repeated failures
  - Security notifications for new device logins
  - Two-factor authentication option (future)

- **Remember Me**:
  - Store encrypted token securely
  - Clear on logout or token expiration
  - Option to log out of all devices

- **Guest Mode**:
  - Allow browsing without account
  - Prompt to log in for certain actions
  - Seamless transition from guest to logged in
  - Merge guest cart with user cart

- **UX Enhancements**:
  - Show password strength indicator on registration
  - Suggest password reset after 3 failed attempts
  - Pre-fill email if coming from registration verification
  - Show last login date after successful login

## Wireframe Reference
- Mobile App Wireframes, Section 1.3: Login Screen
- Component Library: Input Field, Button, Social Login Button
- Authentication Flows: Login, Social Login, Biometric Auth
