# Mobile App - Mobile-Specific Considerations

## Document Information
- **Version**: 1.0
- **Date**: November 17, 2025
- **Platforms**: iOS (15+) and Android (9+)
- **Status**: Draft

## 1. Native Device Capabilities

### 1.1 Camera Integration

#### Barcode & QR Code Scanning
**Purpose**: Quick product lookup via barcode scan

**Capability Requirements**:
- Camera access with user permission
- Real-time barcode detection
- Support for standard retail formats:
  - EAN-13, EAN-8 (European Article Numbers)
  - UPC-A, UPC-E (Universal Product Codes)
  - QR codes
  - Code 128

**UX Flow**:
1. Tap barcode icon in search
2. Request camera permission (if first use)
3. Show camera viewfinder with scanning guide
4. Auto-detect barcode (haptic feedback)
5. Navigate to product or show "not found"

**Permission Requirements**:
- Camera access required
- Clear explanation of why camera access is needed: "Scan product barcodes for quick search"
- Permission requested just-in-time (when user taps barcode icon)
- Graceful fallback to manual search if permission denied

#### Visual/Image Search
**Purpose**: Find products by uploading/capturing photo

**Features**:
- Take photo with camera
- Upload from photo library
- Crop and adjust image
- AI-powered product matching
- Show similar products

**Privacy**: Clear notice before accessing camera/photos

### 1.2 Location Services

#### Use Cases
1. **Store Locator**: Find nearby physical stores
2. **Local Inventory**: Check product availability at nearby stores
3. **Shipping Estimates**: Faster estimates based on location
4. **Regional Pricing**: Location-specific pricing/offers

**Location Permission Levels**:
- **While Using App**: For store finder and local inventory features
- **Precise Location**: For accurate store distance calculations and navigation
- **Approximate Location**: For city-level pricing and regional offers
- **Optional Background**: For location-based delivery notifications (must be opt-in)

**Best Practices**:
- Request permission when feature used (just-in-time)
- Explain benefit clearly
- Offer manual location entry alternative
- Allow disabling in settings

#### Store Locator Implementation
```
[Map View] (Full screen)
- User location (blue dot)
- Store pins (branded markers)
- Distance labels
- Tap pin → Store details card
- [Get Directions] button
- [Call Store] button
- Store hours, inventory info
```

### 1.3 Biometric Authentication

#### Biometric Authentication Capabilities

**Supported Biometric Types**:
- **iOS**: Face ID (newer devices), Touch ID (fingerprint on older devices)
- **Android**: Fingerprint scanning (most devices), Face unlock (supported devices), Iris scanner (select Samsung devices)

**Use Cases**:
- Quick login after initial authentication
- Payment confirmation at checkout
- View saved payment methods
- Access order history
- B2B purchase order approval confirmation
- Re-authentication for sensitive account changes

**UX Pattern**:
- Authentication prompt overlays current screen
- Clear title explaining what's being authenticated
- Cancellation option always visible
- Automatic fallback to PIN/password if biometric fails
- Maximum 3 biometric attempts before fallback
- Never replace initial login (only for repeat authentication)

**UX Considerations**:
- Enable after first successful login
- Allow disabling in settings
- Timeout after 3 failed attempts
- Re-authenticate for sensitive actions

### 1.4 Push Notifications

#### Notification Types & Purposes

**Transactional Notifications** (High Priority):
- Order confirmation
- Order packed and ready to ship
- Order shipped with tracking number
- Out for delivery
- Delivered confirmation
- Return/refund status updates

**Engagement Notifications** (Medium Priority):
- Price drop on wishlisted items
- Back-in-stock for saved items
- Abandoned cart reminders (24 hours after)
- Review request after delivery
- Loyalty points earned

**Promotional Notifications** (Low Priority, Opt-in Required):
- Flash sales and special offers
- New arrivals in followed categories
- Personalized recommendations
- App feature updates

**Rich Notification Features**:
- Product image thumbnails
- Interactive action buttons (Track Order, View Product, Reply)
- Expandable content for order details
- Bundled notifications for multiple updates
- Inline quick actions

**Permission Request Strategy**:
- Request after user places first order or saves first item
- Clear value proposition: "Get updates on your orders"
- Granular control by notification type
- Easy opt-out in notification settings
- Respect quiet hours (optional feature)

**User Control Requirements**:
- Separate toggle for each notification channel/category
- Global notification on/off switch
- Quiet hours setting (e.g., 10 PM - 8 AM)
- Frequency controls (immediate, daily digest, weekly)
- Easy access to notification settings from any notification
- Clear unsubscribe path

### 1.5 Apple Pay / Google Pay

#### Digital Wallet Payment Integration

**UX Requirements for Apple Pay**:
**Apple Pay Button Placement**:
```
[Express Checkout]
┌──────────────────────────────┐
│  [􀍰 Pay with Apple Pay]     │ ← Prominent button
│                              │   (Follow Apple brand guidelines)
│  Or pay with card below      │
└──────────────────────────────┘
```
- Position above standard payment form
- Use only Apple-approved button styles (black, white, white outline)
- Include Apple Pay logo
- Minimum height: 44pt

**Apple Pay Payment Sheet UX**:
- Displays order summary: items, shipping, tax, total
- Shipping address selection from saved addresses
- Contact information (email, phone)
- Biometric authentication (Face ID or Touch ID)
- Clear cancel button
- Instant order placement after authentication
- Target completion time: 3-5 seconds

**Expected Benefits**:
- Significantly faster checkout vs manual entry
- Higher conversion rate
- Reduced cart abandonment
- Secure tokenized payments (no card data stored)

**Google Pay Button Requirements**:
- Follow Material Design button specifications
- Black or white color options
- Prominent placement similar to Apple Pay
- Minimum height: 48dp

**Google Pay Payment Sheet UX**:
- Similar flow to Apple Pay
- Saved payment methods and addresses
- Biometric or PIN confirmation
- Quick order completion
- May include loyalty card integration (future feature)

### 1.6 NFC Capabilities (Future)

#### iOS NFC
- Core NFC framework
- Read NFC tags on products
- Verify authenticity
- Access product info

#### Android NFC
- Broader NFC support
- Beam (deprecated), use Android Beam alternative
- Contactless payments

### 1.7 Haptic Feedback

#### iOS Haptic Engine
**Taptic Engine** (iPhone 6s+):
- Subtle vibrations
- 6 patterns (light, medium, heavy impact; selection; success, warning, error notifications)

**Usage Guidelines**:
- Add to cart: Success haptic
- Remove item: Medium impact
- Error: Error notification
- Scroll through products: Selection haptic (on significant items)
- Long press activated: Medium impact

#### Android Vibration
**Vibrator Service**:
- Basic vibration patterns
- Duration control
- Amplitude control (Android 8+)

**Guidelines**:
- Keep vibrations short (<100ms)
- Respect system settings
- Allow disabling in app

### 1.8 Dark Mode Support

#### Dark Mode Support

**Color Adaptation Requirements**:
- **Text**: Primary text switches from black to white
- **Secondary Text**: Grey tones adjusted for dark background visibility
- **Backgrounds**: White surfaces become dark (black or near-black)
- **Elevated Surfaces**: Use lighter greys in dark mode to show elevation
- **Primary Colors**: May need saturation adjustment for dark mode contrast
- **Borders**: Use lighter borders for visibility on dark backgrounds

**Image Handling**:
- Icons: Use template rendering to adapt to theme (single-color icons auto-adjust)
- Product images: No filtering (preserve accurate colors)
- Illustrations: Provide separate dark mode variants if needed
- Backgrounds: Apply subtle darkening overlay in dark mode

**Platform Conventions**:
- **iOS**: Semantic color system auto-adapts between light and dark
- **Android**: Material Design elevated surface pattern (lighter = higher elevation)

**User Control Options**:
- **Follow System** (Default): Matches device setting
- **Always Light**: Forces light mode regardless of system
- **Always Dark**: Forces dark mode regardless of system
- **Auto (Time-based)**: Light during day, dark at night
- Setting accessible from app settings menu
- Immediate preview when changing modes

### 1.9 Widgets (Home Screen)

#### iOS Widgets (iOS 14+)
**Widget Types**:
- Small: Order status, deal of the day
- Medium: Recently viewed products
- Large: Product carousel, order tracking

**Refresh**:
- Timeline-based updates
- Background refresh limits
- Tap widget → Deep link to app

#### Android Widgets
**Sizes**:
- 2x2: Quick reorder button
- 4x2: Product showcase
- 4x4: Search + featured products

**Interactivity**:
- Tappable elements
- Direct actions (add to cart)
- Real-time updates

### 1.10 Siri Shortcuts / Google Assistant

#### Siri Shortcuts (iOS 12+)
**Intents**:
- "Reorder my last order"
- "Track my package"
- "Add [product] to my cart"
- "Show me deals"

**Setup**:
- Donate intents after actions
- Suggest shortcuts to users
- Custom phrase support

#### Google Assistant Actions
**Similar Voice Commands**:
- "Hey Google, reorder coffee from ShopApp"
- "Check my order status"
- "Find wireless headphones"

**Configuration**:
- App Actions manifest
- Deep links for results

## 2. Platform-Specific Design Patterns

### 2.1 iOS-Specific Patterns

#### Large Titles
```
┌──────────────────────────────┐
│  Shop                        │ ← Large title (34pt)
│                              │
│  [Search bar]                │
│                              │
│  Content starts here...      │ ← Collapses on scroll
```

**Usage**:
- Top-level screens
- Collapses to inline on scroll
- Returns when scroll to top

#### Context Menus (iOS 13+)
**Long Press** on product card:
```
┌──────────────────────────┐
│ Quick View               │
│ Add to Wishlist          │
│ Share Product            │
│ Report Issue             │
└──────────────────────────┘
```

**Features**:
- Blur background
- Haptic feedback
- Preview option

#### Swipe Actions
```
[Product Name] ←───
                [Delete]
                [Favorite]
```

**Leading Swipe**: Archive, Complete
**Trailing Swipe**: Delete (red), More options

#### Pull to Dismiss
- Swipe down on modals
- Elastic resistance
- Dismisses at threshold
- Works on sheets and full-screen modals

### 2.2 Android-Specific Patterns

#### Floating Action Button (FAB)
```
                      ┌──┐
                      │+│  ← FAB (bottom-right)
                      └──┘
```

**Usage**:
- Primary screen action
- Quick add product (admin)
- Create new order (B2B)
- Floating above content

**Extended FAB**:
- Icon + text label
- Use for important actions
- Collapses to icon on scroll

#### Navigation Drawer
```
[☰] Screen Title
     ↓
┌──────────────────┐
│ [Profile]        │
│ ─────────────    │
│ Home             │
│ Orders           │
│ Wishlist         │
│ ─────────────    │
│ Settings         │
│ Help             │
└──────────────────┘
```

**Usage**:
- Secondary navigation
- Settings access
- Account switcher (B2B)
- Swipe from left or tap hamburger

#### Bottom Sheets
```
      ━━━  (Drag handle)
┌──────────────────────────┐
│ Filter Options           │
│                          │
│ [Content]                │
└──────────────────────────┘
```

**States**:
- Collapsed (peek)
- Expanded (half screen)
- Fully expanded
- Swipe to dismiss

#### Snackbars
```
┌─────────────────────────────┐
│ Item removed  [UNDO]        │
└─────────────────────────────┘
```

**Features**:
- Bottom of screen
- Optional action
- Auto-dismiss (2-4s)
- Queue multiple

### 2.3 Tablet Optimizations

#### iPad Specific
**Layout**:
- Multi-column views
- Split screen support
- Slide Over support
- Pointer support (iPadOS 13.4+)

**Navigation**:
- Sidebar navigation (UISplitViewController)
- Persistent navigation
- Hover effects

**Product Listing**:
- 3-4 columns in portrait
- 4-6 columns in landscape
- Richer product cards

**Checkout**:
- Side-by-side form and summary
- Keyboard shortcuts
- Faster input methods

#### Android Tablets
**Responsive Breakpoints**:
- sw600dp (7" tablets)
- sw720dp (10" tablets)
- Master-detail layout
- Multi-pane views

## 3. Device-Specific Considerations

### 3.1 iPhone Specific

#### iPhone SE / Small Screens
- Prioritize content
- Larger touch targets
- Avoid dense layouts
- Bottom navigation critical

#### iPhone Pro Max / Large Screens
- Reachability mode support
- Two-handed layouts acceptable
- Richer content display

#### Notch / Dynamic Island
- Safe area layout
- Content avoids notch
- Dynamic Island integration (future)
- Status bar consideration

### 3.2 Android Device Fragmentation

#### Screen Sizes
- Smallest: 4.5" (320x480 mdpi)
- Largest: 7"+ tablets

**Approach**:
- Flexible layouts
- Multiple resource directories
- Test on representative devices

#### OS Versions
**Support Matrix**:
- Primary: Android 11+ (API 30+)
- Minimum: Android 9 (API 28)
- Features gracefully degrade

**Version-Specific Features**:
- Notification channels (API 26+)
- Adaptive icons (API 26+)
- Dark theme (API 29+)
- Scoped storage (API 29+)

## 4. App States & Lifecycle

### 4.1 iOS App States

**Not Running** → **Inactive** → **Active** → **Background** → **Suspended**

**Handling**:
- Save state on background
- Resume from saved state
- Clear sensitive data on suspend
- Refresh content on foreground

### 4.2 Android Activity Lifecycle

**Created** → **Started** → **Resumed** → **Paused** → **Stopped** → **Destroyed**

**Considerations**:
- onSaveInstanceState for state preservation
- ViewModel for data persistence
- Handle configuration changes (rotation)

### 4.3 Background Modes

#### iOS Background Tasks
- Background fetch (content updates)
- Background processing (sync)
- Limit: 30 seconds

#### Android Background Services
- Foreground services (tracking orders)
- WorkManager (scheduled tasks)
- Doze mode considerations

## 5. Data & Storage

### 5.1 Local Storage Strategy

**Data Type Storage Requirements**:

**User Preferences & Settings**:
- Theme preference (light/dark/auto)
- Notification settings
- Language/region preferences
- Search history
- Recently viewed products
- Storage type: Small key-value pairs

**Secure Credential Storage**:
- Authentication tokens
- Biometric enrollment status
- Saved payment method tokens (never full card numbers)
- Storage type: Encrypted secure storage

**Structured Data (Local Database)**:
- Order history (last 30 days)
- Product catalog cache
- Cart contents
- Wishlist items
- Shipping addresses
- Storage type: Relational database with encryption

**Media & Files**:
- Product images (cached)
- User profile photos
- Downloaded invoices/receipts
- Storage type: File system with compression

**Storage Limits**:
- Image cache maximum: 50MB
- Database maximum: 100MB
- Total app data target: <200MB
- Automatic cleanup when limits approached

### 5.2 Caching Strategy

**Product Images**:
- Cache: 50MB maximum
- Strategy: LRU (Least Recently Used)
- Format: WebP (smaller size)
- Cleanup: On low storage

**API Responses**:
- Cache: 5-minute TTL
- Strategies: Stale-while-revalidate
- Offline fallback

**User Data**:
- Orders: Cache last 30 days
- Cart: Persistent, sync to server
- Wishlist: Cached, sync on change

### 5.3 Offline Functionality

**Available Offline**:
- Browse cached products
- View order history (cached)
- Saved addresses/payments
- Wishlist (local first)

**Require Online**:
- Checkout/payment
- Real-time inventory
- Search (falls back to cache)
- Order tracking

**Queue Actions**:
- Add to cart → Sync when online
- Wishlist changes → Background sync
- Review submission → Retry when online

## 6. Performance Optimization

### 6.1 Launch Time

**Targets**:
- Cold start: <3 seconds
- Warm start: <1.5 seconds
- Hot start: <500ms

**Optimization**:
- Lazy load dependencies
- Defer non-critical init
- Optimize splash screen
- Pre-warm network connections

### 6.2 Memory Management

**iOS**:
- Receive memory warnings
- Release caches
- Unload off-screen images
- Monitor memory graph

**Android**:
- onLowMemory callback
- Trim memory levels
- Avoid memory leaks
- Use memory profiler

### 6.3 Battery Efficiency

**Best Practices**:
- Batch network requests
- Use push instead of polling
- Coalesce location updates
- Minimize background activity
- Dark mode saves OLED battery

### 6.4 Network Optimization

**Strategies**:
- Request deduplication
- Image compression (WebP)
- HTTP/2 multiplexing
- Prefetch predictive content
- Defer non-critical requests

## 7. Security Considerations

### 7.1 Data Protection

**iOS**:
- File Protection (NSFileProtectionComplete)
- Keychain with access control
- App Transport Security (HTTPS only)

**Android**:
- Encrypted SharedPreferences
- Hardware-backed Keystore
- Network Security Config

### 7.2 Secure Communication

**Requirements**:
- TLS 1.2+ minimum
- Certificate pinning for sensitive APIs
- Token-based auth (JWT)
- Refresh token rotation

### 7.3 Sensitive Data

**Never Store Locally**:
- Full credit card numbers
- CVV
- Plaintext passwords
- Unencrypted tokens

**Encryption**:
- Biometric-protected sensitive data
- Encrypted database for user data
- Secure enclave (iOS) / Keystore (Android)

## 8. Testing on Real Devices

### 8.1 Device Lab
**iOS**:
- iPhone SE (small screen)
- iPhone 14 (standard)
- iPhone 14 Pro Max (large, Dynamic Island)
- iPad Mini (small tablet)
- iPad Pro (large tablet)

**Android**:
- Pixel 6 (stock Android)
- Samsung Galaxy S23 (One UI)
- Budget device (low specs)
- Tablet (sw600dp+)

### 8.2 Test Scenarios
- Low battery mode
- Poor network (2G simulation)
- Storage full
- Interrupted by call
- Background app refresh
- Different accessibility settings

## Revision History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2025-11-17 | Initial mobile-specific considerations |

---

**Related Documents:**
- UX/UI Requirements
- Component Library
- Interaction Patterns
- Accessibility
