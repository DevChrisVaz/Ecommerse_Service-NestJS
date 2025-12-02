# Mobile App - Component Library Specification

## Document Information
- **Version**: 1.0
- **Date**: November 17, 2025
- **Platform**: iOS and Android Mobile Applications
- **Status**: Draft
- **Design System**: Atomic Design Methodology

## 1. Introduction

### 1.1 Purpose
This document defines all reusable UI components for the mobile e-commerce application, organized using Atomic Design principles (Atoms → Molecules → Organisms → Templates).

### 1.2 Component Philosophy
- **Platform-aware**: Respects iOS/Android conventions
- **Reusable**: Single source of truth
- **Accessible**: WCAG 2.1 AA compliant
- **Performant**: Optimized for mobile
- **Themeable**: Supports light/dark modes
- **Responsive**: Adapts to screen sizes

## 2. ATOMS - Fundamental Building Blocks

### 2.1 Buttons

#### Primary Button
**Purpose**: Main call-to-action on each screen

**Variants**:
- **Filled** (default): Solid background, white text
- **Outlined**: Border only, colored text
- **Text**: No background, colored text

**States**:
- **Default**: Primary color fill
- **Pressed**: Darker shade (iOS ripple, Android elevation change)
- **Disabled**: 38% opacity, no interaction
- **Loading**: Spinner replaces text

**Specifications**:
```yaml
Height: 48pt (iOS), 48dp (Android)
Padding: Horizontal 24pt, Vertical 12pt
Border Radius: 24pt (pill shape)
Typography: 17pt Semibold (iOS), 14sp Medium (Android)
Min Width: 120pt
Touch Target: 48x48pt minimum
```

**Accessibility**:
- VoiceOver/TalkBack label: Button text + action result
- Minimum contrast ratio: 4.5:1
- Disabled state announced

**Visual State Specifications**:

**Default State**:
- Background: Primary color fill (#1976D2)
- Text: White, 17pt Semibold (iOS) / 14sp Medium (Android)
- Height: 48pt/dp
- Border radius: 24pt (pill shape)
- Shadow: None

**Pressed State**:
- Background: Darker shade of primary (#1565C0)
- Scale: 0.97
- iOS: Brief opacity change
- Android: Ripple effect overlay

**Disabled State**:
- Background: Primary color at 38% opacity
- Text: White at 38% opacity
- No interaction states
- Announced as "disabled" to screen readers

**Loading State**:
- Background: Primary color
- Content: Circular spinner (white, centered)
- Text: Hidden while spinner visible
- No interaction allowed
- Announced as "loading" to screen readers

**Usage**:
- Add to Cart
- Proceed to Checkout
- Place Order
- Sign In

#### Secondary Button
**Same as Primary but**:
- Outlined variant by default
- Used for alternative actions
- Lower visual priority

#### Icon Button
**Purpose**: Compact action buttons

**Specifications**:
```yaml
Size: 44x44pt (iOS), 48x48dp (Android)
Icon Size: 24x24pt
Padding: 10pt
Ripple: Circular (Android)
```

**Variants**:
- Standard (grey icon)
- Primary colored
- With badge (notification count)

**States**:
- Default, Pressed, Disabled

#### Floating Action Button (FAB) - Android Primary
**Purpose**: Primary screen action

**Specifications**:
```yaml
Size: 56x56dp
Icon: 24x24dp
Elevation: 6dp default, 12dp pressed
Position: Bottom-right, 16dp margins
Color: Secondary color
```

### 2.2 Text Inputs

#### Text Field
**Purpose**: Single-line text entry

**Specifications**:
```yaml
Height: 56pt
Padding: 16pt horizontal
Border: 1pt solid (neutral-300)
Border Radius: 8pt
Font: 17pt Regular (iOS), 16sp Regular (Android)
```

**States**:
- **Default**: Neutral border, placeholder visible
- **Focused**: Primary color border, thicker (2pt), label moves up
- **Filled**: Label remains up, text visible
- **Error**: Red border, error message below
- **Disabled**: Grey background, no interaction

**Anatomy**:
```
┌─────────────────────────────────┐
│ Label (12pt, above field)       │
├─────────────────────────────────┤
│ [Icon]  Input Text  [Clear X]   │
├─────────────────────────────────┤
│ Helper text / Error message     │
└─────────────────────────────────┘
```

**Variants**:
- Standard
- With leading icon (search, email)
- With trailing action (clear, password visibility toggle)
- Multiline (text area)

**Accessibility**:
- Label announced before content
- Error messages announced
- Autocorrect/suggestions configurable

#### Search Field
**Purpose**: Product/content search

**Specifications**:
- Leading magnifying glass icon
- Trailing clear button (when text present)
- Voice input button (microphone)
- Rounded corners (20pt) for softer look

**Behavior**:
- Autocomplete suggestions appear below
- Recent searches on focus
- Cancel button appears on focus (iOS)

### 2.3 Icons

#### Icon System
**iOS**: SF Symbols 5.0
**Android**: Material Icons

**Sizes**:
- **Small**: 16pt (annotations)
- **Medium**: 24pt (standard)
- **Large**: 32pt (emphasis)

**Common Icons**:
```yaml
Navigation:
  - home: House/home icon
  - shop: Shopping bag
  - search: Magnifying glass
  - cart: Shopping cart (with badge)
  - account: Person/user icon

Actions:
  - add: Plus sign
  - remove: Minus sign
  - delete: Trash can
  - edit: Pencil
  - share: Share arrow
  - favorite: Heart (outlined/filled)
  - filter: Filter funnel

Status:
  - check: Checkmark
  - close: X mark
  - info: Info circle
  - warning: Exclamation triangle
  - error: X in circle
```

**Badge Variant**:
- Small number overlay (top-right)
- Max 99 (shows "99+")
- Red background for notifications

### 2.4 Typography

#### Text Styles (Reusable)

**Display Large**:
```yaml
iOS: SF Pro Display, 57pt, Regular
Android: Roboto, 57sp, Regular
Usage: Onboarding, special promotions
```

**Headline 1**:
```yaml
iOS: SF Pro Display, 32pt, Bold
Android: Roboto, 32sp, Bold
Usage: Screen titles
```

**Headline 2**:
```yaml
iOS: SF Pro Display, 24pt, Semibold
Android: Roboto, 24sp, Medium
Usage: Section headers, product names
```

**Headline 3**:
```yaml
iOS: SF Pro Display, 20pt, Semibold
Android: Roboto, 20sp, Medium
Usage: Card titles
```

**Body 1**:
```yaml
iOS: SF Pro Text, 17pt, Regular
Android: Roboto, 16sp, Regular
Usage: Primary body text, descriptions
```

**Body 2**:
```yaml
iOS: SF Pro Text, 15pt, Regular
Android: Roboto, 14sp, Regular
Usage: Secondary text, metadata
```

**Caption**:
```yaml
iOS: SF Pro Text, 12pt, Regular
Android: Roboto, 12sp, Regular
Usage: Labels, timestamps, helper text
Color: text-secondary (grey)
```

**Button Text**:
```yaml
iOS: SF Pro Text, 17pt, Semibold
Android: Roboto, 14sp, Medium, All Caps
```

### 2.5 Color Tokens

#### Semantic Colors
```yaml
# Text
text-primary: #212121 (light), #FFFFFF (dark)
text-secondary: #757575 (light), #B0B0B0 (dark)
text-disabled: #BDBDBD (light), #666666 (dark)

# Backgrounds
background: #FFFFFF (light), #121212 (dark)
surface: #F5F5F5 (light), #1E1E1E (dark)
surface-elevated: #FFFFFF (light), #2C2C2C (dark)

# Brand
primary: #1976D2
primary-dark: #1565C0
primary-light: #42A5F5
secondary: #FF6F00
secondary-dark: #E65100
secondary-light: #FFA726

# Semantic States
success: #4CAF50
warning: #FFC107
error: #F44336
info: #2196F3

# Borders
border-default: #E0E0E0 (light), #424242 (dark)
border-focused: primary color
border-error: error color
```

### 2.6 Spacing Tokens

```yaml
spacing-xxs: 4pt
spacing-xs: 8pt
spacing-sm: 12pt
spacing-md: 16pt
spacing-lg: 24pt
spacing-xl: 32pt
spacing-xxl: 48pt
spacing-xxxl: 64pt

# Common usages
card-padding: spacing-md (16pt)
screen-margin: spacing-md (16pt)
section-spacing: spacing-lg (24pt)
element-spacing: spacing-xs (8pt)
```

### 2.7 Shadows & Elevation

**iOS Shadows**:
```yaml
shadow-sm:
  color: rgba(0,0,0,0.04)
  offset: (0, 1)
  radius: 2

shadow-md:
  color: rgba(0,0,0,0.08)
  offset: (0, 2)
  radius: 8

shadow-lg:
  color: rgba(0,0,0,0.12)
  offset: (0, 4)
  radius: 16
```

**Android Elevation**:
```yaml
elevation-0: 0dp (flat)
elevation-1: 2dp (cards)
elevation-2: 4dp (raised cards)
elevation-3: 8dp (dropdown, modal)
elevation-4: 16dp (navigation drawer)
elevation-5: 24dp (dialog)
```

## 3. MOLECULES - Simple Component Groups

### 3.1 Product Card (Vertical)

**Purpose**: Display product in grid/list

**Anatomy**:
```
┌───────────────────┐
│                   │
│   Product Image   │  (Aspect 3:4)
│                   │
├───────────────────┤
│ Badge/Tag         │  (Optional: Sale, New)
│ Product Name      │  (2 lines max, ellipsis)
│ Brand             │  (1 line, grey)
│ ★★★★☆ (4.5) 123  │  (Rating + count)
│ $99.99  $149.99   │  (Price + strikethrough)
│ [Add to Cart]     │  (Button or icon)
└───────────────────┘
```

**Specifications**:
```yaml
Width: (Screen width - margins) / 2 - gap
Image Aspect: 3:4 (portrait)
Padding: 12pt
Border Radius: 8pt
Background: surface color
Shadow: shadow-sm
```

**States**:
- **Default**: Normal display
- **Pressed**: Slight scale (0.98) + shadow increase
- **Favorited**: Heart icon filled
- **Out of Stock**: Overlay with message

**Variants**:
- **Grid Card** (2 columns): Compact info
- **List Card** (1 column): Extended info, horizontal layout
- **Featured Card**: Larger, more prominence

**Interactions**:
- Tap card: Navigate to product details
- Tap heart: Add/remove favorite
- Tap cart button: Add to cart with animation

**Accessibility**:
- Card announced as button
- Product name, price, rating read aloud
- Stock status announced
- "Add to cart" as separate action

### 3.2 Search Bar

**Purpose**: Global product search

**Anatomy**:
```
┌────────────────────────────────────────┐
│ [🔍] Search products...  [🎤] [X]      │
└────────────────────────────────────────┘
   │
   ▼ (On focus or typing)
┌────────────────────────────────────────┐
│ Trending Searches                      │
│ • wireless headphones                  │
│ • running shoes                        │
│                                        │
│ Recent Searches                        │
│ • laptop backpack           [x]        │
│ • coffee maker             [x]        │
└────────────────────────────────────────┘
```

**Components Used**:
- Text input field
- Leading search icon
- Trailing: Voice button, Clear button
- Suggestions dropdown

**Behavior**:
- **Tap**: Expands (if collapsed), shows suggestions
- **Type**: Live autocomplete (debounced 300ms)
- **Voice**: Opens voice input modal
- **Clear**: Removes text
- **Cancel** (iOS): Dismisses keyboard, collapses

**Specifications**:
```yaml
Height: 48pt
Padding: 12pt horizontal
Border Radius: 24pt (pill)
Background: surface color or search-bar-bg
Icon Size: 20pt
```

### 3.3 Quantity Selector

**Purpose**: Adjust product quantity

**Anatomy**:
```
┌───────────────────┐
│  [-]  [5]  [+]   │
└───────────────────┘
```

**Specifications**:
```yaml
Total Height: 40pt
Button Size: 40x40pt
Display Width: 60pt (centered)
Typography: 17pt Medium
Border: 1pt solid border-default
Border Radius: 8pt
```

**Behavior**:
- **Minus**: Decrements (minimum 1 or remove)
- **Plus**: Increments (maximum stock quantity)
- **Tap number**: Opens numeric keyboard input
- **Haptic feedback**: On each tap

**States**:
- Minus disabled at minimum
- Plus disabled at maximum
- Loading state while updating

### 3.4 Price Display

**Purpose**: Show product pricing

**Variants**:

**Standard Price**:
```
$99.99
```

**Sale Price**:
```
$79.99  $99.99
(bold)  (strikethrough, grey)
```

**Range Price** (for variants):
```
$49.99 - $89.99
```

**From Price**:
```
From $99.99
(for configurable products)
```

**Installment Price**:
```
$99.99
or 4 payments of $25.00
```

**Specifications**:
```yaml
Regular Price: Headline-3 (20pt Bold)
Sale Price: Headline-3 (20pt Bold) + secondary color
Original Price: Body-2 (15pt Regular), strikethrough, text-secondary
Installment: Caption (12pt), text-secondary
Currency Symbol: Same size as price
```

### 3.5 Rating & Reviews

**Purpose**: Display product rating

**Anatomy**:
```
★★★★☆ 4.5 (1,234)
```

**Components**:
- Star icons (filled, half-filled, empty)
- Numeric rating (1 decimal)
- Review count (in parentheses)

**Specifications**:
```yaml
Star Size: 14pt
Star Color: #FFC107 (amber)
Empty Star: #E0E0E0
Rating Font: 15pt Medium
Count Font: 15pt Regular, text-secondary
Spacing: 4pt between elements
```

**Interactive Variant** (in reviews section):
```
★★★★★ 5 stars (450) ████████████████░░ 65%
★★★★☆ 4 stars (302) ████████████░░░░░░ 44%
★★★☆☆ 3 stars (120) ████░░░░░░░░░░░░░░ 17%
★★☆☆☆ 2 stars (52)  ██░░░░░░░░░░░░░░░░  8%
★☆☆☆☆ 1 star  (10)  ░░░░░░░░░░░░░░░░░░  1%
```

### 3.6 Badge Component

**Purpose**: Labels and notifications

**Types**:

**Status Badge**:
```yaml
Text: "New", "Sale", "Limited"
Size: Small (24pt height)
Padding: 4pt x 8pt
Border Radius: 4pt
Typography: 11pt Bold, All Caps
Colors:
  - New: Blue background
  - Sale: Red background
  - Limited: Orange background
Position: Overlays product image (top-left)
```

**Count Badge**:
```yaml
Use: Cart count, notification count
Size: 18pt circle minimum
Color: Error red
Position: Top-right of icon
Typography: 11pt Bold, White
Max Display: 99 (shows "99+")
```

**Percentage Badge**:
```yaml
Text: "-30%"
Background: Secondary color
Large, prominent on product images
```

### 3.7 Form Field Group

**Purpose**: Label + Input + Helper/Error

**Anatomy**:
```
Label *
┌─────────────────────────────────┐
│ Input value                     │
└─────────────────────────────────┘
Helper text or error message
```

**Specifications**:
- Label above input (required indicator *)
- Input field (per Text Field atom)
- Helper/error text below (caption size)
- Error: Red color, error icon
- Required fields marked with asterisk

### 3.8 Chip / Filter Tag

**Purpose**: Selected filters, tags

**Anatomy**:
```
┌──────────────┐
│ Brand: Nike ×│
└──────────────┘
```

**Specifications**:
```yaml
Height: 32pt
Padding: 8pt x 12pt
Border Radius: 16pt
Background: surface-elevated
Border: 1pt solid border-default
Typography: 14pt Regular
Close Icon: 16pt X
```

**States**:
- **Selectable**: Tap to toggle
- **Selected**: Primary color background
- **Removable**: X icon appears
- **Disabled**: Grey, no interaction

### 3.9 Checkbox & Radio Button

**Checkbox**:
```yaml
Size: 24x24pt
Border: 2pt solid
Border Radius: 4pt
Checkmark: Primary color
States: Unchecked, Checked, Indeterminate, Disabled
Label: Right-aligned, 8pt spacing
```

**Radio Button**:
```yaml
Size: 24x24pt circle
Border: 2pt solid
Inner Dot: 12pt circle (when selected)
States: Unselected, Selected, Disabled
Label: Right-aligned, 8pt spacing
```

**Accessibility**:
- Large touch target (44x44pt)
- State announced by screen reader
- Group labels for radio groups

### 3.10 Toggle / Switch

**Purpose**: Binary on/off settings

**iOS Switch**:
```yaml
Size: 51x31pt
Thumb: 27pt circle
Track: Rounded rectangle
Colors:
  - Off: Grey track, white thumb
  - On: Green track, white thumb
```

**Android Switch**:
```yaml
Size: 52x32dp
Thumb: 20dp circle
Track: Rounded rectangle
Colors:
  - Off: Neutral track
  - On: Primary color track
```

**Usage**:
- Notification settings
- Dark mode toggle
- Filter options

## 4. ORGANISMS - Complex Component Groups

### 4.1 Navigation Bar (Top)

**iOS Navigation Bar**:

**Anatomy**:
```
┌─────────────────────────────────────┐
│ [<Back]  Screen Title    [Cart][⋯] │
└─────────────────────────────────────┘
```

**Specifications**:
```yaml
Height: 44pt + safe area top
Background: surface or transparent
Title: Headline-2 (24pt Semibold) or Large Title
Back Button: Chevron + "Back" text
Right Actions: Icon buttons (max 3)
Scroll Behavior: Collapses large title to inline
```

**Variants**:
- **Standard**: Opaque background
- **Transparent**: Overlays content, becomes opaque on scroll
- **Large Title**: Expanded title below bar
- **Search**: Integrated search bar

**Android Top App Bar**:

**Anatomy**:
```
┌─────────────────────────────────────┐
│ [☰]  Screen Title         [🔍][⋮]  │
└─────────────────────────────────────┘
```

**Specifications**:
```yaml
Height: 56dp
Background: Primary color (colored) or surface (neutral)
Title: 20sp Medium, white (colored) or text-primary
Navigation: Hamburger or back arrow
Actions: Icon buttons (max 3)
Elevation: 4dp
```

### 4.2 Bottom Tab Bar (Primary Navigation)

**iOS Tab Bar**:

**Anatomy**:
```
┌─────┬─────┬─────┬─────┬─────┐
│  🏠 │  🛍 │  🔍 │  🛒 │  👤 │
│Home │Shop │Search│Cart│Account│
└─────┴─────┴─────┴─────┴─────┘
```

**Specifications**:
```yaml
Height: 49pt + safe area bottom
Background: Blur effect or solid surface
Items: 5 maximum
Icon Size: 25pt (SF Symbols)
Label: 10pt Regular
Active Color: Primary
Inactive Color: Grey
Badge: Red dot or number (top-right of icon)
```

**Android Bottom Navigation**:

**Specifications**:
```yaml
Height: 56dp
Background: Surface color
Items: 3-5
Icon Size: 24dp
Label: 12sp Medium (always shown or on active only)
Active Color: Primary
Inactive Color: text-secondary
Ripple: Circular on tap
```

**Behavior**:
- Tap: Switch to tab, scroll to top if already active
- Badge: Indicates unread/cart count
- Smooth transition between tabs

### 4.3 Product Image Gallery

**Purpose**: Display product images with zoom

**Anatomy**:
```
┌─────────────────────────────────┐
│                                 │
│                                 │
│        Main Product Image       │
│      (Pinch to zoom)           │
│                                 │
│                                 │
├─────────────────────────────────┤
│ [●][○][○][○]                   │  Page indicators
│                                 │
│ [▨][▨][▨][▨][▨][▨]            │  Thumbnail strip
└─────────────────────────────────┘
```

**Specifications**:
```yaml
Main Image:
  - Aspect Ratio: 1:1 or 3:4
  - Swipeable horizontally
  - Pinch-to-zoom enabled
  - Double-tap to zoom in/out

Thumbnail Strip:
  - Height: 60pt
  - Horizontal scroll
  - Selected has primary border
  - Tap to change main image

Page Indicators:
  - Small dots (8pt)
  - Active: Primary color
  - Inactive: Grey

Zoom:
  - Max zoom: 3x
  - Smooth animation
  - Pan when zoomed
```

**Features**:
- **360° View**: If available, rotation indicator
- **Video**: Play button overlay
- **AR Badge**: "View in AR" button

### 4.4 Cart Item Card

**Purpose**: Display cart item with actions

**Anatomy**:
```
┌─────────────────────────────────────────┐
│ [Image] Product Name              [×]   │
│         Brand Name                      │
│         Size: M, Color: Blue            │
│         [-] [2] [+]      $99.98        │
│         □ Save for Later                │
└─────────────────────────────────────────┘
```

**Specifications**:
```yaml
Layout: Horizontal
Image: 80x80pt, left-aligned
Content: Flexible width
Remove: Top-right icon button
Spacing: 12pt padding
Border Bottom: 1pt divider
```

**Components**:
- Product thumbnail
- Product name (2 lines max)
- Variant details (size, color)
- Quantity selector
- Price (unit + total if qty > 1)
- Remove button
- Save for later checkbox

**States**:
- **Default**: Normal
- **Out of Stock**: Grey overlay, "Out of Stock" badge
- **Price Changed**: Alert badge
- **Swipe** (iOS): Reveals Delete button
- **Swipe** (Android): Delete icon action

### 4.5 Checkout Summary Card

**Purpose**: Order summary with totals

**Anatomy**:
```
┌─────────────────────────────────────┐
│ Order Summary                       │
├─────────────────────────────────────┤
│ Subtotal (3 items)         $297.00 │
│ Shipping                    $12.99 │
│ Tax                         $24.80 │
│ Discount (SAVE20)          -$59.40 │
├─────────────────────────────────────┤
│ Total                      $275.39 │
│                                     │
│ [Proceed to Checkout]              │
└─────────────────────────────────────┘
```

**Specifications**:
```yaml
Layout: Vertical list
Padding: 16pt
Background: surface-elevated
Border Radius: 8pt
Shadow: shadow-md

Line Items:
  - Left: Label (Body-2)
  - Right: Value (Body-2 Medium)
  - Spacing: 12pt between items

Total:
  - Divider above (2pt)
  - Label: Headline-3 Bold
  - Value: Headline-3 Bold, primary color
  - Spacing: 16pt above/below

Discount:
  - Green color
  - Negative sign
  - Removable (X icon)
```

**Sticky Behavior** (Mobile):
- Sticks to bottom of screen
- Floats above content
- Expandable/collapsible on product list

### 4.6 Filter Panel / Bottom Sheet

**Purpose**: Product filtering interface

**Anatomy**:
```
┌─────────────────────────────────────┐
│ ━━━ (Handle)                        │
│ Filters                        [×]  │
├─────────────────────────────────────┤
│                                     │
│ Price Range                         │
│ $0 [━━●━━━━━━] $500                 │
│                                     │
│ Brand                          [v]  │
│ ☑ Nike                              │
│ ☑ Adidas                            │
│ ☐ Puma                              │
│                                     │
│ Size                           [v]  │
│ [S] [M] [L] [XL]                   │
│                                     │
│ Color                               │
│ (●)(○)(●)(○)(○)                   │
│                                     │
├─────────────────────────────────────┤
│ [Clear All]    [Apply Filters]     │
└─────────────────────────────────────┘
```

**Specifications (iOS Bottom Sheet)**:
```yaml
Height: 60-90% screen height
Border Radius: 16pt top corners
Background: surface
Handle: 36x5pt rounded, centered
Shadow: shadow-lg
Gestures:
  - Swipe down to dismiss
  - Tap outside to dismiss
```

**Specifications (Android Bottom Sheet)**:
```yaml
Height: wrap_content, max 80%
Elevation: 16dp
Corners: 16dp top radius
Scrim: 50% black overlay
Behavior: Modal or persistent
```

**Components**:
- Section headers (collapsible)
- Checkboxes for multi-select
- Radio buttons for single-select
- Range sliders for price
- Color swatches
- Size buttons (chip style)
- Clear all link
- Apply button (primary)

### 4.7 Product Quick View Modal

**Purpose**: Preview product without navigation

**Anatomy**:
```
┌─────────────────────────────────┐
│                            [×]  │
│      [Product Image]            │
│                                 │
│ Product Name                    │
│ ★★★★☆ 4.5 (234)                │
│ $99.99                          │
│                                 │
│ Size: [S][M][L][XL]            │
│ Color: (●)(○)(○)               │
│                                 │
│ [Add to Cart]  [View Details]  │
└─────────────────────────────────┘
```

**Specifications**:
```yaml
Presentation: Modal sheet (iOS) / Dialog (Android)
Max Height: 70% screen
Image: Square aspect, swipeable if multiple
Padding: 16pt
Actions: Prominent at bottom
```

**Behavior**:
- Tap outside: Dismiss
- Add to cart: Animation + dismiss
- View details: Navigate to full product page
- Variant selection required before add

### 4.8 Address Card (Selectable)

**Purpose**: Display and select addresses

**Anatomy**:
```
┌─────────────────────────────────────┐
│ (●) Home                      [Edit]│
│                                     │
│ John Doe                            │
│ 123 Main Street, Apt 4B             │
│ New York, NY 10001                  │
│ United States                       │
│ +1 (555) 123-4567                   │
│                                     │
│ ☑ Set as default                   │
└─────────────────────────────────────┘
```

**Specifications**:
```yaml
Border: 1pt solid (2pt when selected)
Border Color: border-default (primary when selected)
Border Radius: 8pt
Padding: 16pt
Background: surface (surface-elevated when selected)
```

**Components**:
- Radio button (if selecting)
- Label tag (Home, Work, Other)
- Address lines (Body-2)
- Edit button (top-right)
- Default checkbox
- Delete action (swipe or long-press)

### 4.9 Payment Method Card

**Purpose**: Display saved payment methods

**Anatomy**:
```
┌─────────────────────────────────────┐
│ (●) [VISA logo] •••• 1234      [⋯] │
│     Expires 12/25                   │
│     ☑ Set as default               │
└─────────────────────────────────────┘
```

**Specifications**:
```yaml
Height: 80pt
Layout: Horizontal
Card Brand Logo: 40x25pt
Last 4 Digits: Masked (•••• 1234)
Expiry: Caption text
Actions: Edit, Remove (in menu)
```

**Security**:
- Full card number never displayed
- CVV required on selection
- Secure badge if verified

### 4.10 Order Status Timeline

**Purpose**: Visual order tracking

**Anatomy**:
```
Order Placed ●━━━━━○ Shipped ━━━━━○ Delivered
Nov 15, 2:30 PM     Nov 16         Nov 18 (Est)
```

**Specifications**:
```yaml
Layout: Horizontal (phone) or Vertical (tablet)
Steps: 4-6 typical
Active Step: Primary color, filled circle
Complete Step: Primary color, checkmark
Upcoming: Grey, empty circle
Connector: Line (solid if complete, dashed if upcoming)
```

**States**:
- Ordered
- Processing
- Shipped
- Out for Delivery
- Delivered
- (Exception: Cancelled, Returned)

**Enhanced Version** (Expandable):
```
● Order Placed
│ Nov 15, 2:30 PM
│ Order confirmed
│
● Processing
│ Nov 15, 4:15 PM
│ Payment received
│ Items packed
│
● Shipped
│ Nov 16, 9:00 AM
│ Carrier: FedEx
│ Tracking: 1234567890
│
○ Out for Delivery
│ Nov 18 (Expected)
│
○ Delivered
```

## 5. TEMPLATES - Page Layouts

### 5.1 Standard Screen Template

**Structure**:
```
┌─────────────────────────────────────┐
│ [<] Screen Title              [⋯]  │ ← Navigation Bar
├─────────────────────────────────────┤
│                                     │
│                                     │
│         Scrollable Content          │
│                                     │
│                                     │
├─────────────────────────────────────┤
│ [Action Button]                     │ ← Sticky Footer (Optional)
├─────────────────────────────────────┤
│ [Home] [Shop] [Search] [Cart] [Me] │ ← Tab Bar
└─────────────────────────────────────┘
```

**Safe Areas**:
- Top: Navigation bar + status bar + notch
- Bottom: Tab bar + home indicator
- Sides: 16pt minimum margin

### 5.2 Product Listing Template

**Grid Layout (2 columns)**:
```
┌────────────────────────────┐
│ [Category Name]       [⋮]  │ ← Header with sort/filter
├────────────────────────────┤
│ [Active Filters Chips]     │ ← Applied filters
├────────────────────────────┤
│  ┌──────┐    ┌──────┐     │
│  │ Prod │    │ Prod │     │ ← Product cards
│  │  1   │    │  2   │     │
│  └──────┘    └──────┘     │
│  ┌──────┐    ┌──────┐     │
│  │ Prod │    │ Prod │     │
│  │  3   │    │  4   │     │
│  └──────┘    └──────┘     │
│      ...                   │
└────────────────────────────┘
```

**Spacing**:
- Margin: 16pt sides
- Gap: 12pt between cards
- Card width: (Screen width - 44pt) / 2

### 5.3 Product Detail Template

**Scroll Structure**:
```
[Image Gallery] ← Hero, full width
[Product Name & Price] ← Fixed info bar
[Variant Selection] ← Size, color pickers
[Quantity & Add to Cart] ← Action area
[Product Description] ← Collapsible
[Specifications] ← Collapsible table
[Shipping & Returns] ← Collapsible
[Reviews] ← Summary + list
[Related Products] ← Horizontal scroll
```

### 5.4 Checkout Template (Multi-Step)

**Step Indicator**:
```
● ━━━ ○ ━━━ ○ ━━━ ○
1     2     3     4
```

**Each Step**:
- Title
- Form fields
- Saved options (addresses, payment)
- Summary card (sticky)
- Continue button

## 6. Component States Matrix

### 6.1 Interactive Component States

| Component | Default | Hover | Pressed | Focused | Disabled | Loading | Error |
|-----------|---------|-------|---------|---------|----------|---------|-------|
| Button | ✓ | N/A | ✓ | ✓ | ✓ | ✓ | N/A |
| Text Input | ✓ | N/A | N/A | ✓ | ✓ | N/A | ✓ |
| Card | ✓ | N/A | ✓ | N/A | ✓ | ✓ | N/A |
| Checkbox | ✓ | N/A | ✓ | ✓ | ✓ | N/A | ✓ |
| Toggle | ✓ | N/A | ✓ | ✓ | ✓ | N/A | N/A |

### 6.2 Visual State Indicators

**Pressed State (All Platforms)**:
- Slight scale down (0.97-0.98)
- Increased shadow/elevation (Android)
- Darker shade (iOS)
- Haptic feedback

**Focused State (Keyboard Navigation)**:
- Visible outline (2pt primary color)
- Announced by screen reader
- Highlighted background (subtle)

**Disabled State**:
- 38% opacity
- No pointer events
- Grey color scheme
- Announced as "disabled"

**Loading State**:
- Spinner replaces content or overlays
- Disabled interaction
- Announced as "loading"

## 7. Responsive Behavior

### 7.1 Component Scaling

**Text**:
- Supports Dynamic Type (iOS)
- Scales with system font size (Android)
- Layout adjusts to accommodate

**Touch Targets**:
- Minimum 44x44pt always maintained
- Grows with content
- Spacing adjusts to prevent overlap

**Images**:
- Responsive aspect ratios
- Progressive loading
- Downsampled for performance

### 7.2 Breakpoint Adaptations

**Small Phone (<375pt)**:
- Simplified product cards
- Single column layouts
- Reduced spacing
- Smaller typography scale

**Large Phone (>390pt)**:
- Enhanced cards
- More content visible
- Richer interactions

**Tablet (>768pt)**:
- Multi-column layouts
- Side-by-side presentations
- Persistent navigation
- Keyboard shortcuts

## 8. Animation & Transitions

### 8.1 Micro-interactions

**Button Press**:
```yaml
Duration: 150ms
Easing: Ease-out
Effect: Scale 0.97 + slight shadow
```

**Card Tap**:
```yaml
Duration: 200ms
Easing: Ease-in-out
Effect: Scale 0.98 + navigation
```

**Toggle Switch**:
```yaml
Duration: 200ms
Easing: Spring (iOS) / Ease-in-out (Android)
Effect: Thumb slides, track color change
```

**Add to Cart**:
```yaml
Duration: 400ms
Easing: Ease-out with bounce
Effect: Product image flies to cart icon
Haptic: Success vibration
```

### 8.2 Screen Transitions

**Navigation Push** (iOS):
```yaml
Duration: 350ms
Easing: Ease-in-out
Effect: Slide from right
```

**Modal Present** (iOS):
```yaml
Duration: 300ms
Easing: Ease-out
Effect: Slide up from bottom
```

**Shared Element** (Android):
```yaml
Duration: 300ms
Easing: FastOutSlowIn
Effect: Morph product image to detail
```

## 9. Dark Mode Support

### 9.1 Color Adaptation

All components support automatic dark mode:
- Background: Black (#000000) or dark grey (#121212)
- Surface: Elevated dark greys (#1E1E1E, #2C2C2C)
- Text: White with reduced opacity for hierarchy
- Borders: Lighter greys for visibility
- Primary/Secondary: Same, adjusted for contrast

### 9.2 Images & Icons

- Icons: Use template rendering (adapt to theme)
- Product images: No filter (accurate colors)
- Background images: Slight darkening overlay
- Illustrations: Separate dark variants

## 10. Accessibility Checklist

### 10.1 Per Component

- [ ] Descriptive accessibility label
- [ ] Accessibility hint (if action unclear)
- [ ] Accessibility traits set correctly
- [ ] Minimum 44x44pt touch target
- [ ] Contrast ratio minimum 4.5:1
- [ ] Supports Dynamic Type/font scaling
- [ ] Keyboard navigable (tablets)
- [ ] Focus indicator visible
- [ ] State changes announced
- [ ] Error messages read aloud

### 10.2 Testing

- [ ] Test with VoiceOver (iOS)
- [ ] Test with TalkBack (Android)
- [ ] Test with increased text size
- [ ] Test with reduced motion
- [ ] Test with high contrast mode
- [ ] Test keyboard navigation
- [ ] Test with color blindness simulators

## 11. Component Usage Guidelines

### 11.1 When to Use What

**Primary Button**:
- Use for main action per screen (1 max)
- Examples: Add to Cart, Checkout, Sign In

**Secondary Button**:
- Use for alternative actions
- Examples: Cancel, Save for Later, Learn More

**Icon Button**:
- Use for supplementary actions
- Space-constrained areas
- Examples: Share, Favorite, Close

**FAB (Android)**:
- Use for screen's primary action
- Prominent, always visible
- Examples: Add Product (admin), Quick Order

**Text Input**:
- Use for user text entry
- Always include label
- Provide helpful placeholder

**Checkbox**:
- Use for multi-select options
- Independent selections
- Examples: Filters, Terms acceptance

**Radio Button**:
- Use for mutually exclusive choices
- Single selection from group
- Examples: Shipping method, Payment type

**Toggle**:
- Use for on/off settings
- Immediate effect
- Examples: Notifications, Dark mode

### 11.2 Composition Patterns

**Form Building**:
```
Label + Input + Helper = Form Field
Multiple Form Fields = Form Section
Form Sections = Complete Form
```

**Card Construction**:
```
Image + Text + Action = Product Card
Product Cards in Grid = Product Listing
```

**Navigation Assembly**:
```
Icons + Labels = Tab Items
Tab Items = Tab Bar
Tab Bar + Screens = App Navigation
```

## 12. Component Library Maintenance

### 12.1 Versioning
- Semantic versioning (1.0.0)
- Breaking changes: Major version
- New components: Minor version
- Bug fixes: Patch version

### 12.2 Documentation
- Each component documented
- Usage examples provided
- Do's and Don'ts illustrated
- Accessibility notes included

### 12.3 Updates
- Regular design system audits
- Component deprecation process
- Migration guides for changes

## Revision History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2025-11-17 | Initial comprehensive component library |

---

**Related Documents:**
- UX/UI Requirements
- User Flows
- Wireframes
- Interaction Patterns
- Accessibility Specifications
