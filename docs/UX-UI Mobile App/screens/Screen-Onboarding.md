# Onboarding Screen

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-AUTH-002
- **Primary Use Case(s)**: First-Time User Experience
- **Business Requirements**: N/A (User Experience Enhancement)
- **User Types**: New User (First App Launch)
- **Access Level**: Public

## Screen Purpose
Welcome new users to the app with a carousel of screens highlighting key features and value propositions. Guide users through the app's main benefits and encourage account creation or immediate exploration.

## User Stories
- As a first-time user, I want to understand what the app offers so that I can decide if it's useful for me
- As a new user, I want to see key features so that I know how to use the app
- As a potential customer, I want to skip onboarding so that I can start browsing immediately
- As a new user, I want a quick tour so that I can get started efficiently

## Screen Layout Structure

### Main Content Area
**Carousel of Onboarding Slides** (3-4 slides):

**Slide 1 - Welcome**:
- Hero illustration/animation
- App logo
- Headline: "Welcome to [App Name]"
- Subheading: "Your one-stop shop for everything you need"
- Features highlight: "Fast delivery • Great deals • Easy returns"

**Slide 2 - Feature Highlight (Discovery)**:
- Illustration showing product browsing
- Headline: "Discover Amazing Products"
- Description: "Browse thousands of products with personalized recommendations just for you"
- Visual: Phone mockup showing product grid

**Slide 3 - Feature Highlight (Convenience)**:
- Illustration showing delivery/cart
- Headline: "Shop with Confidence"
- Description: "Secure checkout, multiple payment options, and hassle-free returns"
- Visual: Delivery truck or checkout illustration

**Slide 4 - Feature Highlight (Deals)**:
- Illustration showing discounts
- Headline: "Exclusive Deals & Rewards"
- Description: "Get access to member-only discounts and earn rewards on every purchase"
- Visual: Gift box or discount badge

### Bottom Section (Fixed)
**Page Indicators**:
- Dots showing current slide position
- Total number of slides
- Active dot highlighted

**Navigation Buttons**:
- **Skip** button (top right, all slides)
- **Next** button (right arrow or "Next" text)
- **Get Started** button (last slide, primary CTA)
- **Sign In** link (last slide, secondary)

## Components Hierarchy
```
OnboardingScreen
├── Slide Carousel Container
│   ├── Slide 1 - Welcome
│   │   ├── Hero Illustration
│   │   ├── App Logo
│   │   ├── Headline Text
│   │   ├── Subheading Text
│   │   └── Features List
│   ├── Slide 2 - Discovery
│   │   ├── Feature Illustration
│   │   ├── Headline Text
│   │   ├── Description Text
│   │   └── Visual Mockup
│   ├── Slide 3 - Convenience
│   │   ├── Feature Illustration
│   │   ├── Headline Text
│   │   ├── Description Text
│   │   └── Visual Mockup
│   └── Slide 4 - Deals
│       ├── Feature Illustration
│       ├── Headline Text
│       ├── Description Text
│       └── Visual Mockup
├── Bottom Navigation Section
│   ├── Skip Button
│   ├── Page Indicator Dots
│   ├── Next Button
│   ├── Get Started Button (last slide)
│   └── Sign In Link (last slide)
```

## Screen States

### Default State
- First slide displayed
- Page indicators show slide 1 of 4
- Skip button visible
- Next button enabled
- Auto-advance optional (after 3-5 seconds per slide)

### Navigation State
- Swipe gesture changes slides
- Next button advances to next slide
- Smooth transition animations between slides
- Last slide shows Get Started and Sign In instead of Next

### Completion State
- Get Started → Navigate to Home Screen (Logged Out)
- Sign In → Navigate to Login Screen
- Skip → Navigate to Home Screen (Logged Out)
- User preference saved (don't show again)

## Interactive Elements

| Element | Type | Action | Destination/Result |
|---------|------|--------|-------------------|
| Slide Container | Swipeable | Swipe Left/Right | Navigate between slides |
| Skip Button | Button | Tap | Navigate to Home Screen, mark onboarding complete |
| Next Button | Button | Tap | Advance to next slide |
| Page Indicator Dot | Indicator/Button | Tap | Jump to specific slide |
| Get Started Button | Button (Primary) | Tap | Navigate to Home Screen (Logged Out) |
| Sign In Link | Link | Tap | Navigate to Login Screen |
| Auto-Advance | Timer | After 4s | Auto-advance to next slide (optional) |

## Data Requirements

### Data to Display
- Onboarding slide content (images, text)
- App branding (logo, colors)
- Key value propositions
- Feature highlights

### Data to Collect
- Onboarding completion analytics
- Slide view duration
- Skip vs. complete behavior
- Which slide users skip on
- User preference (don't show again)

### Data Validation Rules
- Shown only on first app launch
- Skippable at any point
- Completion tracked in user preferences
- Can be re-accessed from settings

## Navigation

### Entry Points
- First app launch (new installation)
- Settings → View Onboarding (optional re-view)
- App update with new features (version-specific onboarding)

### Exit Points
- Skip button → Home Screen (Logged Out)
- Get Started button → Home Screen (Logged Out)
- Sign In link → Login Screen
- All exits mark onboarding as complete

### Navigation Patterns
- Linear carousel navigation (left to right)
- Can skip forward but not backward
- Swipe gestures supported
- Auto-advance optional (user-controlled)

## Responsive Behavior (for Mobile App)

### Mobile (<576px - Small Phones)
- Full-screen slides
- Larger text for readability
- Illustrations optimized for portrait
- Bottom navigation bar with adequate spacing

### Tablet (576px-992px)
- Wider slide content
- Larger illustrations
- More generous spacing
- Landscape mode shows side-by-side text and image

## Platform-Specific Considerations

### Mobile App Specific
- **Swipe gestures**: Natural left-right navigation
- **Auto-advance**: Optional 4-second per-slide timer
- **Skip option**: Always visible for user control
- **Haptic feedback**: Light tap on slide change
- **Status bar**: Transparent or light background
- **Safe area**: Respect notch and bottom bar
- **Dark mode**: Adaptive onboarding visuals
- **Animations**: Smooth slide transitions (slide/fade)
- **Accessibility**: VoiceOver announces each slide content
- **Persistence**: Never shown again after completion

## Accessibility Requirements
- **Screen reader announcements**:
  - "Welcome to [App Name]. Slide 1 of 4"
  - Full slide content read aloud
  - "Skip button", "Next button", "Get Started button"
- **Keyboard navigation**: N/A (touch-first mobile app)
- **Focus management**: Focus on slide content when changed
- **Color contrast**: All text minimum 4.5:1
- **Touch targets**: Skip and Next buttons minimum 44x44pt
- **Dynamic type**: Text scales with system font size
- **Animations**: Respect reduced motion settings

## Performance Considerations
- **Load time targets**: <1 second initial render
- **Image optimization**: WebP illustrations, pre-loaded
- **Animation performance**: 60fps slide transitions
- **Memory**: Lazy load slides (load next slide ahead)
- **Bundle size**: Onboarding assets in initial app bundle
- **No network required**: All content local/bundled

## Related Screens
- [Home Screen (Logged Out)](Screen-Home-LoggedOut.md) - Main entry after onboarding
- [Login Screen](Screen-Login.md) - If user chooses Sign In
- [Registration Screen](Screen-Registration.md) - Account creation flow

## Design Notes
- **Slide Content Strategy**:
  - Keep it brief: 3-4 slides maximum
  - Focus on core value propositions
  - Use friendly, conversational tone
  - Visual-first approach (less text, more images)
- **Skip vs. Complete**:
  - Always provide skip option
  - Track skip behavior for UX insights
  - Don't force users through onboarding
- **Illustrations**:
  - Consistent art style across slides
  - Brand-aligned color palette
  - Light/dark mode variants
  - Animations to engage users (subtle)
- **CTA Strategy**:
  - Last slide: Strong CTA for Get Started
  - Offer both immediate browsing and sign-in
  - No pressure to create account immediately
- **Personalization** (Future):
  - A/B test different onboarding flows
  - Customize based on acquisition source
  - Highlight features based on user segment
- **Re-engagement**:
  - Allow users to re-view from settings
  - Show feature-specific onboarding for new features
  - Version-specific onboarding for major updates

## Wireframe Reference
- Mobile App Wireframes, Section 1.2: Onboarding Carousel
- Component Library: Carousel Component, Page Indicators
- Animation Patterns: Slide Transitions
