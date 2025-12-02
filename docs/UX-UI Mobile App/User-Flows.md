# Mobile App - User Flows Document

## Document Information
- **Version**: 1.0
- **Date**: November 17, 2025
- **Platform**: iOS and Android Mobile Applications
- **Related Use Cases**: UC-001 through UC-019
- **Status**: Draft

## 1. Introduction

This document maps all critical user flows for the mobile e-commerce application, including happy paths, alternative routes, and error handling for both B2C and B2B scenarios.

## 2. Flow Notation

### 2.1 Diagram Elements
```
[Screen Name] = App screen
(Decision?) = Decision point
→ = Navigation flow
⇢ = Alternative path
✓ = Success endpoint
✗ = Error/exit endpoint
⟳ = Loop/retry
```

### 2.2 User Actions
- **Tap**: Single finger touch
- **Swipe**: Directional gesture
- **Long Press**: Extended touch
- **Pinch**: Zoom gesture
- **Type**: Keyboard input
- **Scan**: Camera usage

## 3. Core User Flows

### 3.1 App Launch & Onboarding

#### Flow UC-001-MOBILE: First Time App Launch
**Use Case**: UC-006 (Customer Login), UC-009 (Create Account)
**Priority**: Critical
**Frequency**: Once per install

```
[Splash Screen]
   ↓ (2 seconds)
[Onboarding Carousel]
   - Slide 1: "Shop Thousands of Products"
   - Slide 2: "Fast & Secure Checkout"
   - Slide 3: "Track Orders in Real-Time"
   ↓ (Swipe or Skip)
(User has account?)
   ├─ Yes → [Login Screen]
   │           ↓ (Enter credentials)
   │           ├─ (Biometric available?) → Use Face/Touch ID
   │           │                            ↓
   │           │                         [Home Dashboard] ✓
   │           └─ Email/Password
   │                ↓ (Authenticate)
   │                ├─ Success → [Home Dashboard] ✓
   │                ├─ Wrong password → Show error, retry ⟳
   │                └─ Account not found → Suggest register
   │
   └─ No → [Registration Screen]
             ↓ (Provide email, password, name)
             ↓ (Accept terms)
             ↓ (Create account)
             ├─ Success → [Email Verification Prompt]
             │              ↓ (Skip or verify)
             │           [Home Dashboard] ✓
             └─ Email exists → Suggest login

Alternative: "Continue as Guest"
   ↓
[Home Dashboard] (Limited features)
```

**Screen Sequence**: 4-6 screens
**Estimated Time**: 2-5 minutes
**Success Criteria**: User reaches home dashboard

### 3.2 Product Discovery & Browsing

#### Flow UC-002-MOBILE: Product Search
**Use Case**: UC-002 (Search Products)
**Priority**: Critical
**Frequency**: 3-5 times per session

```
[Any Screen with Tab Bar]
   ↓ (Tap Search tab)
[Search Screen]
   ├─ (Tap search bar)
   │    ↓
   │  [Search Input Active]
   │    ├─ (Start typing)
   │    │    ↓ (After 2 characters, debounced 300ms)
   │    │  [Autocomplete Suggestions]
   │    │    ├─ (Tap suggestion) → [Search Results]
   │    │    └─ (Continue typing + press search) → [Search Results]
   │    │
   │    ├─ (Tap microphone icon)
   │    │    ↓
   │    │  [Voice Input Modal]
   │    │    ↓ (Speak query)
   │    │    ↓ (Confirm text)
   │    │  [Search Results]
   │    │
   │    └─ (Tap barcode scanner icon)
   │         ↓
   │       [Camera Scanner]
   │         ↓ (Scan product barcode)
   │         ├─ Found → [Product Detail] ✓
   │         └─ Not found → Show error, manual search
   │
   └─ (Tap trending search)
        ↓
      [Search Results]

[Search Results]
   ├─ (Results found)
   │    ↓
   │  [Product Grid]
   │    ├─ (Scroll) → Load more (infinite scroll)
   │    ├─ (Tap filter icon) → [Filter Bottom Sheet]
   │    │                         ↓ (Apply filters)
   │    │                       [Updated Results]
   │    ├─ (Tap sort) → [Sort Options Menu]
   │    │                ↓ (Select option)
   │    │              [Re-sorted Results]
   │    └─ (Tap product) → [Product Detail]
   │
   └─ (No results)
        ↓
      [No Results Screen]
        ├─ Show suggested searches
        ├─ Show popular products
        └─ (Tap suggestion) → [Search Results] ⟳
```

**Screen Sequence**: 2-5 screens
**Estimated Time**: 30 seconds - 2 minutes
**Success Criteria**: User finds desired product

#### Flow UC-003-MOBILE: Browse Categories
**Use Case**: UC-001 (Browse Product Catalog)
**Priority**: Critical
**Frequency**: 2-4 times per session

```
[Home Dashboard]
   ↓ (Tap Shop tab OR category card)
[Category Browser]
   ├─ (Top-level categories displayed as grid)
   └─ (Tap category card)
        ↓
      [Category Detail]
        ├─ (Show subcategories OR products)
        ├─ (Tap subcategory) → [Deeper category] ⟳
        └─ (Products displayed)
             ↓
           [Product Grid]
             ├─ (Toggle grid/list view)
             ├─ (Apply filters) → [Filter Panel]
             ├─ (Sort) → [Sort Menu]
             ├─ (Scroll) → Infinite load
             └─ (Tap product) → [Product Detail]

[Product Detail]
   ↓ (View complete info)
   ├─ (Swipe images) → Gallery navigation
   ├─ (Tap image) → [Full Screen Gallery]
   │                   ↓ (Pinch to zoom)
   │                   ↓ (Swipe to next)
   │                   ↓ (Tap X or swipe down)
   │                 [Product Detail] (return)
   ├─ (Tap AR button) → [AR Preview]
   ├─ (Tap reviews) → [Reviews Screen]
   ├─ (Tap size guide) → [Size Guide Modal]
   └─ (Select variant + quantity)
        ↓
      [Ready to Add to Cart]
```

**Screen Sequence**: 3-6 screens
**Estimated Time**: 1-3 minutes
**Success Criteria**: User ready to purchase

### 3.3 Add to Cart & Cart Management

#### Flow UC-004-MOBILE: Add Product to Cart
**Use Case**: UC-004 (Add Items to Cart), UC-005 (Manage Shopping Cart)
**Priority**: Critical
**Frequency**: 2-3 times per session

```
[Product Detail Screen]
   ↓
(Variants required?)
   ├─ Yes → (All variants selected?)
   │          ├─ No → [Add to Cart button disabled]
   │          │        ↓ (User selects variants)
   │          │      [Button enabled]
   │          └─ Yes → Continue ↓
   └─ No → Continue ↓

(Tap Add to Cart button)
   ↓
[Loading indicator on button] (500ms)
   ↓
(Inventory check)
   ├─ In stock → Continue ↓
   ├─ Low stock → Show "Only X left" warning
   │               ↓ (User confirms)
   │             Continue ↓
   └─ Out of stock → [Out of Stock Message]
                       ├─ Notify when available
                       └─ View alternatives

[Add to Cart Success]
   ├─ Haptic feedback (success vibration)
   ├─ Product image flies to cart icon (400ms animation)
   ├─ Cart badge updates (+1)
   └─ Toast notification "Added to cart"

[Mini Cart Bottom Sheet] (appears 1 second)
   ├─ Shows: Added item
   ├─ Current cart summary
   ├─ [Continue Shopping] → Dismisses sheet
   └─ [View Cart] → [Shopping Cart Screen]

[Shopping Cart Screen]
   ↓
(Display all cart items)
   ├─ [Cart Item Card] × N items
   │    ├─ (Tap item) → [Product Detail]
   │    ├─ (Swipe left - iOS) → [Delete button]
   │    ├─ (Long press - Android) → [Delete option]
   │    ├─ (Tap quantity +/-) → Update quantity
   │    │    ↓ (Debounced 500ms)
   │    │    ↓ (Send update to server)
   │    │    ├─ Success → Update price totals
   │    │    └─ Error → Revert, show message
   │    ├─ (Tap × remove) → [Confirm dialog]
   │    │                     ↓ (Confirm)
   │    │                   Remove item
   │    │                     ↓
   │    │                   [Snackbar with Undo option]
   │    └─ (Tap "Save for later") → Move to saved items
   │
   ├─ [Promo Code Input]
   │    ↓ (Enter code)
   │    ↓ (Tap Apply)
   │    ├─ Valid → Discount applied, update total
   │    └─ Invalid → Error message, code remains
   │
   └─ [Order Summary Card] (Sticky at bottom)
        ├─ Subtotal
        ├─ Estimated shipping
        ├─ Estimated tax
        ├─ Total
        └─ [Proceed to Checkout] → (Continue to checkout flow)
```

**Screen Sequence**: 2-4 screens
**Estimated Time**: 30 seconds - 2 minutes
**Success Criteria**: Item in cart, ready for checkout

### 3.4 Checkout Flow (Guest)

#### Flow UC-007-MOBILE: Guest Checkout
**Use Case**: UC-007 (Guest Checkout)
**Priority**: Critical
**Frequency**: Conversion funnel endpoint

```
[Shopping Cart]
   ↓ (Tap Proceed to Checkout)
(User authenticated?)
   ├─ Yes → Skip to [Shipping Address] ↓
   └─ No → [Checkout Entry Screen]
            ├─ [Sign In] → (Login flow) → [Shipping Address]
            └─ [Guest Checkout] → Continue ↓

[Guest Contact Info]
   ├─ Email input (required)
   │    ↓ (Check if email exists)
   │    ├─ Account exists → Suggest login
   │    └─ New → Continue
   ├─ Phone number (required)
   └─ [Continue] → [Shipping Address]

[Shipping Address]
   ├─ (No saved addresses for guest)
   ├─ Form fields:
   │    - Full name *
   │    - Address line 1 *
   │    - Address line 2
   │    - City *
   │    - State/Province *
   │    - ZIP/Postal code *
   │    - Country *
   ├─ (Tap field) → Keyboard appears
   ├─ (Type address) → Autocomplete suggestions
   │    └─ (Tap suggestion) → Auto-fill form
   ├─ [Save address for next time] checkbox
   └─ [Continue to Shipping] → Validate ↓
        ↓
      (Address valid?)
        ├─ Yes → [Shipping Method]
        └─ No → Show errors inline, prevent continue

[Shipping Method]
   ├─ (Calculate options for address)
   │    ├─ Standard (5-7 days) - $5.99
   │    ├─ Express (2-3 days) - $12.99
   │    └─ Next Day - $24.99
   ├─ (Select option - radio button)
   │    ↓
   │  Update total in sticky summary
   └─ [Continue to Payment]

[Payment Method]
   ├─ (Show payment options)
   │    ├─ Credit/Debit Card
   │    ├─ [Apple Pay] / [Google Pay] (if available)
   │    ├─ PayPal
   │    └─ Other local options
   ├─ (Select Credit Card)
   │    ↓
   │  [Card Input Form]
   │    - Card number (with auto-format)
   │    - Expiry date (MM/YY)
   │    - CVV
   │    - [Save for future use] checkbox
   │    ↓ (Validate as typing)
   │    ↓ (All valid)
   │  [Continue to Review]
   │
   ├─ (Select Apple Pay)
   │    ↓
   │  [Apple Pay Sheet]
   │    ↓ (Authenticate with Face/Touch ID)
   │    ├─ Success → [Order Confirmation] ✓
   │    └─ Cancel → Return to [Payment Method]
   │
   └─ (Select PayPal)
        ↓
      [PayPal Web View]
        ↓ (Login and authorize)
        ├─ Success → [Order Review]
        └─ Cancel → Return to [Payment Method]

[Order Review]
   ├─ Expandable sections:
   │    ├─ Shipping address [Edit]
   │    ├─ Shipping method [Edit]
   │    ├─ Payment method [Edit]
   │    └─ Order items [Edit]
   ├─ Final price breakdown
   ├─ Terms & Conditions checkbox *
   └─ [Place Order] (Primary button)
        ↓ (Tap)
      [Loading overlay]
        ↓ (Process payment - 2-5 seconds)
        ├─ Success → [Order Confirmation] ✓
        ├─ Payment declined → [Error Screen]
        │                       ├─ Show reason
        │                       ├─ [Try Different Payment]
        │                       └─ [Contact Support]
        └─ Network error → [Retry Dialog]

[Order Confirmation] ✓
   ├─ Success animation (checkmark)
   ├─ Order number displayed
   ├─ Email confirmation sent notice
   ├─ Estimated delivery date
   ├─ [Track Order] button
   ├─ [Continue Shopping] button
   └─ (Offer account creation)
        ├─ "Save details for faster checkout"
        ├─ [Create Account] → Quick registration
        └─ [No Thanks] → Home
```

**Screen Sequence**: 6-8 screens
**Estimated Time**: 3-5 minutes
**Success Criteria**: Order placed successfully
**Drop-off Points**: Address entry, payment info, review step

### 3.5 Checkout Flow (Registered User)

#### Flow UC-008-MOBILE: Registered User Checkout
**Use Case**: UC-008 (Registered User Checkout)
**Priority**: Critical
**Frequency**: Higher than guest (repeat customers)

```
[Shopping Cart]
   ↓ (Tap Proceed to Checkout)
   ↓ (User already authenticated)
[Shipping Address Selection]
   ├─ (Display saved addresses)
   │    ├─ [Address Card 1] (Default - preselected)
   │    ├─ [Address Card 2]
   │    └─ [+ Add New Address]
   ├─ (Tap address card) → Select (radio button)
   ├─ (Tap Edit) → [Edit Address Form]
   ├─ (Tap Add New) → [New Address Form]
   └─ [Continue to Shipping]

[Shipping Method]
   ├─ (Same as guest)
   ├─ (May show previously used method preselected)
   └─ [Continue to Payment]

[Payment Method Selection]
   ├─ (Display saved payment methods)
   │    ├─ [VISA •••• 1234] (Default - preselected)
   │    ├─ [Mastercard •••• 5678]
   │    ├─ [Apple Pay] / [Google Pay]
   │    └─ [+ Add New Payment]
   ├─ (Tap payment card) → Select
   │    ↓
   │  [CVV Input Modal]
   │    └─ (Enter 3-4 digit CVV)
   │         ↓
   │       Continue ↓
   ├─ (Apply store credit if available)
   ├─ (Apply loyalty points)
   │    └─ Points balance: 1,250 pts ($12.50)
   │         └─ [Use Points] slider
   └─ [Continue to Review]

[Order Review]
   ├─ (Same as guest, but pre-filled)
   ├─ Member benefits shown (free shipping, points earned)
   ├─ Terms already accepted (if previously)
   └─ [Place Order]

[Order Confirmation] ✓
   ├─ Success animation
   ├─ Order added to history automatically
   ├─ Points earned shown
   └─ [Track Order] / [View Order History]
```

**Screen Sequence**: 4-6 screens (fewer than guest)
**Estimated Time**: 1-3 minutes (faster than guest)
**Success Criteria**: Order placed with saved details
**Optimization**: Express checkout option available

### 3.6 Order Tracking

#### Flow UC-011-MOBILE: Track Order
**Use Case**: UC-011 (Track Order)
**Priority**: High
**Frequency**: 2-4 times per order

```
[Account Tab]
   ↓
[Account Dashboard]
   ├─ "Your Orders" section
   │    └─ (Recent orders displayed)
   │         └─ (Tap order) → [Order Details]
   └─ [View All Orders] → [Order History]

[Order History]
   ├─ Filter tabs: All | In Progress | Delivered | Returned
   ├─ (List of orders)
   │    └─ Order card:
   │         - Order number
   │         - Date
   │         - Status badge
   │         - Total amount
   │         - Thumbnail of items
   └─ (Tap order) → [Order Details]

[Order Details]
   ├─ Header:
   │    - Order #123456
   │    - Placed Nov 15, 2025
   │    - [Need Help?] button
   ├─ Status Timeline (visual progress):
   │    ● Placed (Nov 15, 2:30 PM) ✓
   │    ● Processing (Nov 15, 4:15 PM) ✓
   │    ● Shipped (Nov 16, 9:00 AM) ✓
   │    ◐ Out for Delivery (Today) ← Current
   │    ○ Delivered (Expected today by 8 PM)
   ├─ Tracking Information:
   │    - Carrier: FedEx
   │    - Tracking: #1234567890
   │    - [View on Map] (if available)
   │    - [Track on Carrier Site]
   ├─ Items in Order:
   │    └─ (Product cards × N)
   ├─ Shipping Address
   ├─ Payment Method (masked)
   ├─ Order Summary (price breakdown)
   └─ Actions:
        ├─ (If not shipped) [Cancel Order]
        ├─ (If delivered) [Return Items]
        ├─ [Download Invoice]
        ├─ [Contact Support]
        └─ [Reorder Items]

[Track on Map] (if available)
   ├─ Full-screen map
   ├─ Delivery driver location (real-time)
   ├─ Estimated arrival time
   ├─ Your address marker
   └─ [Close] → Return to [Order Details]

Push Notification Flow:
   (Order status changes)
      ↓
   [Push Notification appears]
      ↓ (Tap notification)
   [Order Details] (directly to this order)
```

**Screen Sequence**: 2-4 screens
**Estimated Time**: 30 seconds - 2 minutes
**Success Criteria**: User informed of order status

### 3.7 Returns & Refunds

#### Flow UC-015-MOBILE: Request Return
**Use Case**: UC-015 (Request Return)
**Priority**: Medium
**Frequency**: 5-10% of orders

```
[Order Details] (delivered order)
   ↓ (Tap Return Items button)
(Within return window?)
   ├─ Yes → [Return Initiation]
   └─ No → [Return Not Available]
            └─ "Return window closed (30 days)"
                └─ [Contact Support] option

[Return Initiation]
   ├─ Return Policy summary
   ├─ Return window: 30 days from delivery
   └─ [Start Return] → [Select Items]

[Select Items to Return]
   ├─ (List all items in order)
   ├─ Checkboxes for each item
   ├─ Quantity selector (if multiple)
   └─ [Continue] (At least 1 item selected)
        ↓
      [Return Reason]

[Return Reason]
   ├─ Select reason (required):
   │    - Wrong size/color
   │    - Defective/damaged
   │    - Not as described
   │    - Changed mind
   │    - Other
   ├─ Additional comments (optional)
   ├─ Upload photos (if defective)
   │    └─ (Tap camera icon)
   │         └─ [Take Photo] or [Choose from Library]
   └─ [Continue] → [Return Method]

[Return Method]
   ├─ Choose resolution:
   │    ◯ Refund to original payment
   │    ◯ Store credit (+10% bonus)
   │    ◯ Exchange for different size/color
   ├─ (If exchange selected)
   │    └─ (Select replacement variant)
   └─ [Continue] → [Return Shipping]

[Return Shipping]
   ├─ Option 1: Prepaid return label
   │    - Free return shipping
   │    - Email label sent
   │    - Drop off at carrier
   ├─ Option 2: Scheduled pickup
   │    - $5 fee
   │    - Select date/time
   │    - Driver picks up at door
   └─ [Submit Return Request]
        ↓
      [Processing...]
        ↓
      [Return Confirmation] ✓

[Return Confirmation] ✓
   ├─ Return authorization number (RMA)
   ├─ Return label (download/email)
   ├─ Instructions
   ├─ Expected refund timeline
   ├─ [Download Label]
   └─ [Track Return Status]
```

**Screen Sequence**: 5-7 screens
**Estimated Time**: 2-4 minutes
**Success Criteria**: Return initiated successfully

### 3.8 B2B Specific Flows

#### Flow UC-013-MOBILE: B2B Purchase Order Creation
**Use Case**: UC-013 (B2B Purchase Order Creation)
**Priority**: High (for B2B users)
**Frequency**: Weekly for B2B customers

```
[Home Dashboard] (B2B account)
   ├─ B2B-specific sections visible
   │    - Quick Order
   │    - Contract Catalog
   │    - Purchase Order History
   │    - Approval Queue
   └─ (Tap Quick Order)

[Quick Order Entry]
   ├─ Method selection:
   │    ├─ [Manual Entry]
   │    ├─ [Upload CSV]
   │    └─ [Scan Barcodes]
   └─ (Select Manual Entry)

[Manual Bulk Entry]
   ├─ Table format:
   │    | SKU | Quantity | Price | Total |
   │    |-----|----------|-------|-------|
   │    | [Input] | [Input] | Auto | Auto |
   ├─ [+ Add Row] button
   ├─ (Type SKU) → Autocomplete with product
   ├─ (Enter quantity) → Calculate total
   ├─ Contract pricing applied automatically
   └─ [Add to Cart] (adds all rows)
        ↓
      (Items added to cart)
        ↓
      [Create Purchase Order] option shown

[Create Purchase Order]
   ↓
(Cart items loaded)
   ↓
[PO Header Information]
   ├─ PO Number (auto-generated, editable)
   ├─ Internal reference number (optional)
   ├─ Requested delivery date
   ├─ Cost center / Project code (dropdown)
   ├─ Special instructions (text area)
   └─ [Continue]

[Select Ship-To Address]
   ├─ (Company addresses loaded)
   │    - Warehouse A
   │    - Warehouse B
   │    - Office Location
   ├─ (Can split shipment to multiple addresses)
   └─ [Continue]

[PO Review]
   ├─ All items listed with contract pricing
   ├─ Volume discounts shown
   ├─ Tax (if applicable)
   ├─ Total PO value
   ├─ Current credit limit status:
   │    - Available: $45,000
   │    - This PO: $12,500
   │    - Remaining: $32,500
   ├─ Payment terms: NET 30
   └─ [Submit PO]

(Approval required?)
   ├─ Yes (over threshold) →
   │    ↓
   │  [Approval Required Screen]
   │    - "PO sent to John Doe for approval"
   │    - Estimated approval time
   │    - [View Status]
   │    - [Send Reminder]
   │      ↓
   │    [Approval Pending] (Order not placed yet)
   │      ↓ (Push notification when approved)
   │    [PO Approved] → Order processes
   │
   └─ No (under threshold) →
        ↓
      [PO Confirmation] ✓
        - PO number
        - Expected delivery
        - [Download PO PDF]
        - [Track Order]
```

**Screen Sequence**: 6-9 screens
**Estimated Time**: 3-7 minutes (depending on complexity)
**Success Criteria**: PO submitted successfully or sent for approval

### 3.9 Subscription Management

#### Flow UC-017-MOBILE: Manage Subscription
**Use Case**: UC-017 (Manage Subscription)
**Priority**: Medium
**Frequency**: Monthly for subscribers

```
[Account Tab]
   ↓
[Account Dashboard]
   ↓ (Tap "Subscriptions")
[Subscriptions List]
   ├─ Active subscriptions:
   │    └─ Subscription card:
   │         - Product image
   │         - Product name
   │         - Frequency (Monthly)
   │         - Next delivery: Nov 25
   │         - [Manage]
   └─ (Tap Manage)

[Subscription Details]
   ├─ Product information
   ├─ Current plan: Monthly ($29.99)
   ├─ Next delivery: Nov 25, 2025
   ├─ Delivery address
   ├─ Payment method
   ├─ Order history (past deliveries)
   └─ Actions available:
        ├─ [Skip Next Delivery]
        ├─ [Change Frequency]
        ├─ [Update Payment]
        ├─ [Change Address]
        ├─ [Pause Subscription]
        └─ [Cancel Subscription]

(User taps Skip Next Delivery)
   ↓
[Skip Confirmation]
   - "Skip your delivery on Nov 25?"
   - "Next delivery will be Dec 25"
   - [Confirm Skip] | [Cancel]
   ↓ (Confirm)
[Updated Schedule] ✓

(User taps Change Frequency)
   ↓
[Frequency Selection]
   ├─ Current: ● Monthly ($29.99)
   ├─ Options:
   │    ○ Every 2 weeks ($16.99)
   │    ○ Monthly ($29.99)
   │    ○ Every 2 months ($54.99)
   │    ○ Quarterly ($79.99)
   └─ [Update Frequency]
        ↓
      [Confirmation] ✓
        - New frequency saved
        - Next delivery date updated
        - New price shown

(User taps Pause Subscription)
   ↓
[Pause Options]
   ├─ Pause for:
   │    ○ 1 month
   │    ○ 2 months
   │    ○ 3 months
   │    ○ Custom end date
   ├─ Reason (optional):
   │    - Going on vacation
   │    - Overstocked
   │    - Financial reasons
   │    - Other
   └─ [Pause Subscription]
        ↓
      [Paused Confirmation] ✓
        - Subscription paused until [date]
        - [Resume Anytime] option

(User taps Cancel Subscription)
   ↓
[Cancellation Flow]
   ↓
[Retention Attempt]
   ├─ "We'd hate to see you go!"
   ├─ Offer shown:
   │    - "Get 20% off next 3 deliveries"
   │    - "Pause instead of cancel?"
   │    - "Change to less frequent?"
   ├─ [Accept Offer] → Returns to [Subscription Details]
   └─ [Continue Cancellation]
        ↓
      [Cancellation Reason]
        ├─ Select reason (required for insights)
        ├─ Optional feedback
        └─ [Cancel Subscription]
             ↓
           [Final Confirmation]
             - "Are you sure?"
             - "You'll lose access to [benefits]"
             - [Keep Subscription] | [Yes, Cancel]
             ↓ (Yes, Cancel)
           [Cancellation Complete] ✓
             - Subscription cancelled
             - Final delivery: [date]
             - No further charges
             - [Resubscribe Anytime]
```

**Screen Sequence**: 3-6 screens
**Estimated Time**: 1-3 minutes
**Success Criteria**: Subscription modified/cancelled per user intent

## 4. Error & Exception Flows

### 4.1 Network Connectivity Issues

```
(Any action requiring network)
   ↓
(Network available?)
   ├─ Yes → Normal flow continues
   └─ No →
      [Offline Banner] (appears at top)
        - "No internet connection"
        - "Some features may be limited"
      ↓
      (Action type)
        ├─ Browsing (cached content)
        │    → Show cached data with timestamp
        │    → "Last updated: 2 hours ago"
        │
        ├─ Add to cart
        │    → Queue action locally
        │    → "Will sync when online"
        │    → (Syncs automatically when connected)
        │
        ├─ Checkout/Payment
        │    → Block action
        │    → "Internet required for checkout"
        │    → [Retry] button
        │
        └─ Account changes
             → Queue or block based on criticality

(Connection restored)
   ↓
[Sync Banner] "Connection restored. Syncing..."
   ↓ (Auto-sync queued actions)
   ↓
[Sync Complete] → Banner dismisses
```

### 4.2 Payment Failures

```
[Place Order]
   ↓ (Process payment)
   ↓
(Payment failed?)
   ├─ Yes →
   │  [Payment Declined Screen]
   │    ├─ Reason displayed:
   │    │    - Insufficient funds
   │    │    - Expired card
   │    │    - Security check failed
   │    │    - Bank declined
   │    ├─ [Try Different Payment]
   │    │    → Return to [Payment Method]
   │    ├─ [Update Card Info]
   │    │    → Edit current card
   │    └─ [Contact Support]
   │         → [Help Screen] with chat option
   └─ No → [Order Confirmation] ✓

(After 3 failed attempts)
   ↓
[Multiple Failures Screen]
   - "We're having trouble processing payment"
   - Suggest:
      • Verify card information
      • Contact your bank
      • Try different payment method
   - [Contact Support] (with chat)
```

### 4.3 Out of Stock During Checkout

```
[Order Review]
   ↓ (Place Order tapped)
   ↓ (Final inventory check)
(All items available?)
   ├─ No →
   │  [Inventory Alert]
   │    ├─ "Some items are no longer available"
   │    ├─ List affected items:
   │    │    - Item Name (Out of Stock)
   │    │    - Item Name (Only 2 left, you had 3)
   │    ├─ Options per item:
   │    │    □ Remove from order
   │    │    □ Adjust quantity
   │    │    □ Notify when available
   │    │    □ Find alternatives
   │    └─ [Update Order]
   │         ↓ (Adjust and retry)
   │       [Order Review] ⟳
   └─ Yes →
      [Order Confirmation] ✓
```

## 5. Flow Performance Metrics

### 5.1 Target Completion Times

| Flow | Screens | Target Time | Acceptable Time |
|------|---------|-------------|-----------------|
| Browse to Product | 2-3 | 30 sec | 60 sec |
| Search to Product | 2-4 | 20 sec | 45 sec |
| Product to Cart | 1-2 | 15 sec | 30 sec |
| Cart to Checkout Start | 1 | 5 sec | 10 sec |
| Guest Checkout | 6-8 | 3 min | 5 min |
| Registered Checkout | 4-6 | 90 sec | 3 min |
| Order Tracking | 2-3 | 20 sec | 40 sec |
| Return Initiation | 5-7 | 2 min | 4 min |

### 5.2 Critical Success Metrics

- **Add to Cart**: 8%+ of product views
- **Checkout Start**: 65%+ of cart creators
- **Checkout Complete**: 75%+ of checkout starts
- **Overall Conversion**: 4%+ of sessions

## 6. Accessibility in Flows

### 6.1 Screen Reader Navigation

Each flow must support:
- Logical reading order (top to bottom, left to right)
- Descriptive labels for all actions
- Progress announcements
- Error announcements
- Success confirmations

### 6.2 Alternative Input Methods

- **Voice Control**: Command support for common actions
- **Switch Control**: Full keyboard/switch navigation
- **Gesture Alternatives**: Button alternatives for gestures

## Revision History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2025-11-17 | Initial comprehensive user flows |

---

**Related Documents:**
- UX/UI Requirements
- Component Library
- Wireframes
- Interaction Patterns
