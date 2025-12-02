# Mobile App - Interaction Patterns

## Document Information
- **Version**: 1.0
- **Date**: November 17, 2025
- **Platform**: iOS and Android Mobile Applications
- **Status**: Draft

## 1. Introduction

This document defines all interaction patterns, gestures, animations, transitions, and feedback mechanisms for the mobile e-commerce application.

## 2. Gesture Patterns

### 2.1 Touch & Tap Interactions

#### Single Tap
- **Purpose**: Primary interaction, selection, activation
- **Target Size**: Minimum 44x44pt (iOS), 48x48dp (Android)
- **Feedback**: Visual state change + optional haptic
- **Response Time**: <100ms
- **Usage**:
  - Navigate to screen
  - Select item
  - Activate button
  - Toggle state

#### Long Press
- **Duration Threshold**: 500ms
- **Feedback**: Haptic vibration at trigger point + visual scale/glow
- **Cancel**: Lift finger before threshold
- **Usage**:
  - Context menu
  - Quick actions (reorder, delete)
  - Preview/peek content
  - Activate drag mode

#### Double Tap
- **Timing Window**: <300ms between taps
- **Feedback**: Action specific (zoom, favorite)
- **Usage**:
  - Zoom in/out on images
  - Like/favorite (heart animation)
  - Quick add to cart (on product cards)

### 2.2 Swipe Gestures

#### Horizontal Swipe
**Left/Right Navigation**:
- **Velocity Threshold**: 200pt/second
- **Distance Threshold**: 30% of screen width
- **Animation**: Ease-out, 300ms
- **Usage**:
  - Navigate between images in gallery
  - Swipe between carousel items
  - Back navigation (iOS edge swipe)
  - Reveal actions on list items

**Swipe-to-Delete (iOS)**:
```
[List Item Content] ────→
                     [Delete]
                     ← Reveals
```
- Swipe left reveals delete button
- Full swipe auto-deletes
- Swipe right to cancel

**Swipe Actions (Android)**:
- Swipe reveals icons (delete, archive, etc.)
- Icons remain until tap or swipe back
- Different actions left vs right swipe

#### Vertical Swipe
**Pull-to-Refresh**:
- Threshold: 80pt pull distance
- Release to trigger
- Spinner appears during refresh
- Content bounces back

**Dismiss Modal**:
- Swipe down to dismiss bottom sheets/modals
- Requires 40% vertical travel
- Accelerating swipe lowers threshold
- Elastic resistance animation

### 2.3 Multi-Touch Gestures

#### Pinch-to-Zoom
- **Context**: Product images, photos
- **Scale Range**: 1x to 3x maximum
- **Anchor Point**: Center of pinch
- **Smoothness**: 60fps animation
- **Exit**: Double-tap or zoom out to 1x

#### Two-Finger Pan
- **Usage**: Scroll maps while zoomed
- **Alternative**: Pan with single finger when zoomed

### 2.4 Scroll Behaviors

#### Standard Scroll
- **Momentum**: Natural physics-based deceleration
- **Bounce**: Elastic effect at list boundaries (iOS)
- **Overscroll**: Indicator at boundaries (Android)
- **Performance**: 60fps minimum

#### Snap Scrolling
- **Context**: Carousels, image galleries, onboarding
- **Behavior**: Settles on discrete items
- **Velocity**: Faster swipe = skip multiple items

#### Infinite Scroll
- **Trigger**: 3 items before end of list
- **Loading**: Show skeleton cards
- **Feedback**: "Loading more..." indicator
- **Error Handling**: "Load more" button if network fails

## 3. Loading States

### 3.1 Skeleton Screens

**Product Card Skeleton**:
```
┌──────────────┐
│ ▭▭▭▭▭▭▭▭▭▭ │ ← Animated shimmer
│ ▭▭▭▭▭▭▭▭▭▭ │    (light sweeping effect)
│ ▭▭▭▭▭▭▭▭▭▭ │
│              │
│ ▭▭▭▭▭▭      │
│ ▭▭▭         │
│ ▭▭▭▭▭▭▭▭   │
└──────────────┘
```

**Characteristics**:
- Grey placeholders matching content layout
- Subtle shimmer animation (1.5s loop)
- Matches final content dimensions
- Fades out when content loads

**Usage**:
- Initial page loads
- Infinite scroll loading
- Content refresh
- Search results pending

### 3.2 Progress Indicators

#### Spinner (Circular)
- **Size**: 24pt (small), 36pt (medium), 48pt (large)
- **Color**: Primary brand color
- **Animation**: Continuous rotation, 800ms per revolution
- **Usage**:
  - Button loading states
  - Small content areas
  - Processing indicators

#### Progress Bar (Linear)
- **Height**: 4pt
- **Color**: Primary with lighter track
- **Types**:
  - Determinate (0-100%)
  - Indeterminate (sweeping animation)
- **Usage**:
  - File uploads
  - Multi-step processes
  - Download progress

### 3.3 Optimistic UI

**Add to Cart**:
1. Immediate visual update (cart badge +1)
2. Product "flies" to cart icon animation
3. Server request in background
4. Rollback if fails (rare)

**Quantity Changes**:
1. Update display immediately
2. Debounce server request (500ms)
3. Optimistic total calculation
4. Revert on error

## 4. Animations & Transitions

### 4.1 Screen Transitions

#### iOS Navigation
**Push** (Forward Navigation):
- Duration: 350ms
- Easing: Ease-in-out
- Effect: Slide from right, current slides left
- Concurrent title fade

**Pop** (Back Navigation):
- Duration: 350ms
- Effect: Slide from left, current to right
- Gesture: Edge swipe from left

**Modal Present**:
- Duration: 300ms
- Effect: Slide up from bottom
- Scrim: 50% black background fade-in

#### Android Navigation
**Activity Transition**:
- Duration: 300ms
- Easing: FastOutSlowIn
- Effect: Fade + slight scale

**Shared Element Transition**:
- Product image morphs from card to detail
- Duration: 300ms
- Maintains aspect during transform

#### Tab Switching
- Duration: 200ms
- Effect: Cross-fade content
- Tab indicator slides to new position

### 4.2 Micro-interactions

#### Button Press
```yaml
On Touch Down:
  - Scale: 0.97
  - Duration: 150ms
  - Easing: Ease-out

On Touch Up:
  - Scale: 1.0
  - Duration: 100ms
  - Easing: Ease-in
  - Haptic: Light impact (if supported)
```

#### Add to Cart Animation
```yaml
Stage 1 - Initiation:
  - Product image duplicates
  - Duration: 100ms

Stage 2 - Flight:
  - Image scales down to 20pt
  - Bezier curve path to cart icon
  - Duration: 400ms
  - Easing: Ease-in

Stage 3 - Impact:
  - Cart icon bounces (scale 1.2 → 1.0)
  - Badge number increments
  - Duration: 200ms
  - Haptic: Success notification
```

#### Heart Favorite
```yaml
Un-favorited → Favorited:
  - Heart fills with color
  - Scale pulse: 1.0 → 1.3 → 1.0
  - Duration: 400ms
  - Haptic: Light impact

Favorited → Un-favorited:
  - Heart empties
  - Scale: 1.0 → 0.9 → 1.0
  - Duration: 300ms
```

#### Quantity Stepper
```yaml
+ Button Pressed:
  - Number scales up (1.1x) while changing
  - Color pulse
  - Duration: 200ms
  - Haptic: Selection feedback

- Button Pressed:
  - Number scales down (0.9x) while changing
  - Same effects as +
```

### 4.3 Content Animations

#### List Item Entrance
```yaml
Method: Staggered fade-in from bottom
Delay: 50ms per item (max 300ms)
Duration: 300ms per item
Effect:
  - Opacity: 0 → 1
  - TranslateY: 20pt → 0
  - Easing: Ease-out
```

#### Filter Apply
```yaml
Products fade out:
  - Duration: 150ms
  - Opacity: 1 → 0

New products fade in:
  - Duration: 300ms
  - Opacity: 0 → 1
  - Stagger: 30ms per row
```

#### Pull-to-Refresh
```yaml
Pull Phase (0-80pt):
  - Spinner rotates proportionally
  - Opacity increases

Release Phase:
  - Spinner animates continuously
  - List settles to top

Complete Phase:
  - Checkmark appears
  - Duration: 200ms
  - Fade out
  - List content cross-fades
```

## 5. Feedback Mechanisms

### 5.1 Visual Feedback

#### State Changes
- **Default → Pressed**: Background darkens 10%, slight scale
- **Default → Selected**: Primary color background, white text
- **Default → Disabled**: 38% opacity, desaturated
- **Empty → Filled**: Green checkmark, success color

#### Error States
- **Input Field**: Red border (2pt), red label
- **Form**: Shake animation (horizontal 10pt, 3 cycles, 300ms)
- **Banner**: Red background, white text, error icon

#### Success States
- **Order Placed**: Green checkmark animation (scale + fade-in)
- **Added to Cart**: Green toast notification
- **Form Submitted**: Success icon + color change

### 5.2 Haptic Feedback Requirements

#### Impact Feedback Types

**Light Impact**:
- Intensity: Subtle, brief vibration
- Duration: <50ms
- Platform: iOS light impact / Android CLICK equivalent
- Usage:
  - Button tap
  - Selection change in lists
  - Toggle switches
  - Checkbox/radio button selection

**Medium Impact**:
- Intensity: Noticeable vibration
- Duration: ~75ms
- Platform: iOS medium impact / Android platform default
- Usage:
  - Quantity stepper change
  - Significant action confirmation
  - Filter application
  - Tab switching

**Heavy Impact**:
- Intensity: Strong, pronounced vibration
- Duration: ~100ms
- Platform: iOS heavy impact / Android LONG_PRESS equivalent
- Usage:
  - Destructive action (delete, remove)
  - Order completion
  - Major state changes
  - Error confirmation

#### Notification Feedback Types

**Success Notification**:
- Pattern: Double-pulse vibration
- Platform: iOS success notification / Android custom pattern
- Usage:
  - Order placed successfully
  - Item added to cart
  - Payment processed
  - Form saved
  - Account created

**Warning Notification**:
- Pattern: Single medium pulse
- Platform: iOS warning notification / Android attention pattern
- Usage:
  - Low stock alert
  - Approaching quantity limit
  - Form validation issues
  - Session timeout warning

**Error Notification**:
- Pattern: Triple short pulses
- Platform: iOS error notification / Android REJECT feedback
- Usage:
  - Payment failed
  - Out of stock
  - Validation error
  - Network error
  - Invalid action

#### Selection Feedback

**Selection Change**:
- Pattern: Crisp, brief tap
- Platform: iOS selection feedback / Android KEYBOARD_TAP equivalent
- Usage:
  - Picking product variants (size, color)
  - Filter option selection
  - Quantity stepper increment/decrement
  - Dropdown selection
  - Segmented control change

### 5.3 Haptic Feedback Best Practices

**Implementation Guidelines**:
- Trigger haptics on touch up (not touch down) for consistency
- Never use haptics alone - always pair with visual feedback
- Respect user system settings for haptic intensity
- Provide settings toggle to disable app haptics
- Limit frequency to avoid overwhelming users
- Test on actual devices (simulators don't replicate accurately)
- Consider battery impact - use sparingly

**Accessibility Considerations**:
- Ensure visual alternatives for all haptic feedback
- Support AssistiveTouch and switch control navigation
- Maintain functionality when haptics disabled
- Test with accessibility features enabled

### 5.4 Audio Feedback

**Subtle Sounds** (Optional, user-controlled):
- Add to cart: Soft "pop" sound (~100ms)
- Order placed: Success chime (~300ms)
- Error: Gentle alert tone (~200ms)
- Notification: Custom notification sound

**Best Practices**:
- Always provide visual alternative
- Respect system sound settings
- Allow disabling in app settings
- Keep volume modest
- Never rely on audio alone for critical information
- Use sparingly to avoid annoyance
- Test with various device speakers

### 5.5 Toast/Snackbar Notifications

**iOS Toast** (Custom):
```
┌──────────────────────────────┐
│ [✓] Added to cart            │
└──────────────────────────────┘
```
- Position: Top or bottom (avoids content)
- Duration: 2-3 seconds
- Dismissible: Tap or auto-dismiss
- Animation: Slide in from top/bottom

**Android Snackbar**:
```
┌───────────────────────────────────┐
│ Item removed  [UNDO]              │
└───────────────────────────────────┘
```
- Position: Bottom (above tab bar)
- Duration: 4 seconds (if action), 2s (if not)
- Action: Optional button
- Dismissible: Swipe or auto-dismiss

## 6. Empty States

### 6.1 First-Time Use
```
[Illustration]
"Welcome to ShopApp"
"Start browsing to see products here"
[Primary Action Button]
```

### 6.2 No Data
```
[Icon]
"No orders yet"
"Your order history will appear here"
[Browse Products]
```

### 6.3 No Search Results
```
[Search Icon]
"No results for '[query]'"
"Try different keywords"
[Suggestions]
```

### 6.4 No Internet
```
[Cloud Error Icon]
"You're offline"
"Check your connection"
[Retry Button]
```

## 7. Error Handling Patterns

### 7.1 Inline Validation
- **Trigger**: On blur (field loses focus)
- **Display**: Below field, red text, 12pt
- **Icon**: Red exclamation circle
- **Prevent**: Disable submit until resolved

### 7.2 Form-Level Errors
- **Trigger**: On submit with invalid fields
- **Display**: Scroll to first error
- **Highlight**: Red borders on all invalid fields
- **Summary**: Error banner at top

### 7.3 Network Errors
- **Retry Pattern**: Automatic with exponential backoff
- **User Action**: Manual retry button after 3 failures
- **Offline Mode**: Graceful degradation, queue actions

### 7.4 Payment Errors
- **Display**: Full-screen modal with specific error
- **Options**: Try different payment, contact support
- **Data Preservation**: Keep cart and details intact

## 8. Search Interaction Patterns

### 8.1 Search Bar States

**Inactive**:
- Placeholder: "Search products..."
- Icon: Magnifying glass (leading)

**Active (Focused)**:
- Keyboard appears
- Cancel button appears (iOS)
- Recent searches shown
- Cursor blinking

**Typing**:
- Clear button (×) appears
- Autocomplete after 2 characters
- Debounced: 300ms after last keystroke

**Results**:
- Replace screen with results
- Keep search bar at top
- Filters/sort available

### 8.2 Autocomplete
```
┌──────────────────────────────────┐
│ [🔍] wirele_           [×]       │
├──────────────────────────────────┤
│ Suggestions                      │
│ • wireless headphones            │
│ • wireless earbuds               │
│ • wireless speakers              │
├──────────────────────────────────┤
│ Recent Searches                  │
│ • laptop backpack         [×]    │
│ • running shoes           [×]    │
└──────────────────────────────────┘
```

Behavior:
- Tap suggestion: Execute search
- Tap [×] on recent: Remove from history
- Arrow keys: Navigate suggestions (tablet/keyboard)

### 8.3 Voice Search
1. Tap microphone icon
2. Show voice input modal
3. Display waveform animation
4. Convert speech to text
5. Show recognized text
6. Confirm or edit
7. Execute search

### 8.4 Barcode Scanner
1. Tap scanner icon
2. Request camera permission (if needed)
3. Show camera viewfinder
4. Overlay scanning guide
5. Auto-detect barcode
6. Haptic + visual feedback on detect
7. Navigate to product

## 9. Modal & Overlay Patterns

### 9.1 Bottom Sheet (Android) / Modal (iOS)

**Presentation**:
- Slide up from bottom
- Scrim (dimmed background) 50% black
- Drag handle (Android)
- Rounded top corners (16pt)

**Interaction**:
- Swipe down to dismiss
- Tap scrim to dismiss
- Height: Auto (content) or Full

**Types**:
- Filter panel
- Share sheet
- Actions menu
- Quick view

### 9.2 Full-Screen Modal
- Slide up animation
- Close button top-left or top-right
- Own navigation bar
- Example: Image gallery, AR view

### 9.3 Alert Dialog
```
┌──────────────────────────────┐
│        Remove Item?          │
│                              │
│ This item will be removed    │
│ from your cart               │
│                              │
│ [Cancel]      [Remove]       │
└──────────────────────────────┘
```

- Center screen
- Scrim background
- 2 buttons (cancel + action)
- Destructive action in red (iOS) or right (Android)

### 9.4 Action Sheet (iOS)
```
┌──────────────────────────────┐
│ [Share Product]              │
│ [Add to Wishlist]            │
│ [Report Issue]               │
│ [Cancel]                     │
└──────────────────────────────┘
```

- Slides up from bottom
- Multiple action buttons
- Cancel button separated
- Dismissible by tap outside or swipe down

## 10. Navigation Patterns

### 10.1 Tab Bar Navigation
- 5 primary tabs
- Icons + labels
- Active state: Primary color
- Badge for notifications (cart count)
- Tap current tab: Scroll to top

### 10.2 Hierarchical Navigation
- Back button top-left
- Breadcrumbs in subtitle (if deep)
- Swipe from edge to go back (iOS)
- Hardware back button (Android)

### 10.3 Deep Linking
- Handle app links (https://shopapp.com/products/123)
- Open to specific product/order
- Auth required: Redirect to login → destination

## 11. Data Entry Patterns

### 11.1 Smart Defaults
- Auto-select default address
- Pre-fill last-used shipping method
- Remember payment method (with re-auth)
- Location-based country selection

### 11.2 Input Assistance
- Auto-format phone numbers
- Credit card number spacing
- ZIP code validation
- Email format checking
- Password strength indicator

### 11.3 Autofill Support
- iOS: UITextContentType
- Android: Autofill Framework
- Suggested addresses
- Saved passwords
- OTP auto-detection

## 12. Accessibility Interaction Patterns

### 12.1 Screen Reader Navigation
- Logical reading order
- Descriptive labels
- State announcements
- Action hints

### 12.2 Large Text Support
- Layout adapts to text size
- Truncation where needed
- Scroll for overflow

### 12.3 Voice Control
- "Add to cart"
- "Go back"
- "Search for headphones"
- All actions voice-accessible

### 12.4 Switch Control
- Full keyboard navigation
- Focus indicators
- Skip links
- Group navigation

## 13. Performance Patterns

### 13.1 Image Loading
- Progressive JPEG
- Low-res placeholder → High-res
- Lazy loading (off-screen)
- Blur-up technique

### 13.2 List Rendering
- Recycle views (UITableView, RecyclerView)
- Windowed rendering (virtual scrolling)
- Pagination (20-50 items per page)

### 13.3 Data Caching
- Cache product images (50MB max)
- Cache API responses (5-minute TTL)
- Offline product catalog
- Background sync

## Revision History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2025-11-17 | Initial comprehensive interaction patterns |

---

**Related Documents:**
- UX/UI Requirements
- Component Library
- User Flows
- Wireframes
