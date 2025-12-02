# Screen: Contact Us

## Screen Metadata

| Attribute | Value |
|-----------|-------|
| **Platform** | Web App (Responsive) |
| **Screen ID** | WEB-CONTACT-001 |
| **Screen Name** | Contact Us / Customer Support |
| **Related Use Cases** | UC-013 (Contact Support) |
| **Related Business Requirements** | BR-OL-001 to BR-OL-006 |
| **User Types** | Guest, Registered Customer, B2B Customer |
| **Access Level** | Public |
| **Priority** | High - Critical customer service touchpoint |

---

## 1. Screen Purpose

The Contact Us screen provides multiple channels for customers to reach support:
- **Contact form** for non-urgent inquiries
- **Live chat** for real-time assistance
- **Phone support** with hours and availability
- **Email support** with response time expectations
- **Social media** links for alternative contact
- **FAQ** links to reduce support volume
- **Order-specific** support requests
- **Department routing** for specialized help

---

## 2. User Stories

**As a customer, I want to:**
- Contact support about my order
- Chat with someone in real-time
- Call customer service during business hours
- Submit a support ticket for non-urgent issues
- Know when I'll receive a response
- Get help without logging in
- Find answers before contacting support
- Choose my preferred communication channel

**As a B2B customer, I want to:**
- Contact my account manager
- Get technical support for bulk orders
- Escalate issues quickly
- Access dedicated support channels

---

## 3. Screen Layout Structure

### Desktop Layout (≥992px)

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER                                                          │
│ [Logo] Categories Deals  [Search]  🛒(3) ♡(12) Account        │
├─────────────────────────────────────────────────────────────────┤
│ Home > Contact Us                                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ GET IN TOUCH                                                ││
│ │                                                             ││
│ │ We're here to help! Choose the best way to reach us:       ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│ ┌───────────────────┬─────────────────────────────────────────┐│
│ │ CONTACT METHODS   │ CONTACT FORM                            ││
│ │                   │                                         ││
│ │ 💬 LIVE CHAT      │ Subject *                               ││
│ │ Available Now     │ ┌─────────────────────────────────────┐││
│ │ [Start Chat]      │ │ [Select Topic ▼]                    │││
│ │                   │ └─────────────────────────────────────┘││
│ │ 📞 PHONE          │                                         ││
│ │ 1-800-123-4567    │ Order Number (optional)                 ││
│ │ Mon-Fri 9AM-8PM ET│ ┌─────────────────────────────────────┐││
│ │ [Call Now]        │ │ ORD-20251119-001                    │││
│ │                   │ └─────────────────────────────────────┘││
│ │ ✉️ EMAIL          │                                         ││
│ │ support@shop.com  │ Name *                                  ││
│ │ Response: 24 hours│ ┌─────────────────────────────────────┐││
│ │                   │ │ John Doe                            │││
│ │ 🌐 SOCIAL MEDIA   │ └─────────────────────────────────────┘││
│ │ [@ShopApp]        │                                         ││
│ │ [Twitter]         │ Email *                                 ││
│ │ [Facebook]        │ ┌─────────────────────────────────────┐││
│ │ [Instagram]       │ │ john@example.com                    │││
│ │                   │ └─────────────────────────────────────┘││
│ │ ❓ HELP CENTER    │                                         ││
│ │ Find instant      │ Phone (optional)                        ││
│ │ answers           │ ┌─────────────────────────────────────┐││
│ │ [Visit FAQ]       │ │ +1 (234) 567-8900                   │││
│ │                   │ └─────────────────────────────────────┘││
│ │ HOURS             │                                         ││
│ │ Mon-Fri:9AM-8PM ET│ Message *                               ││
│ │ Sat-Sun:10AM-6PM  │ ┌─────────────────────────────────────┐││
│ │ Holidays: Closed  │ │                                     │││
│ │                   │ │ How can we help you today?          │││
│ └───────────────────┤ │                                     │││
│                      │ │                                     │││
│                      │ └─────────────────────────────────────┘││
│                      │                                         ││
│                      │ ☐ Send me a copy of this message       ││
│                      │                                         ││
│                      │ [Submit] [Cancel]                       ││
│                      │                                         ││
│                      │ We typically respond within 24 hours.  ││
│                      └─────────────────────────────────────────┘│
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ BEFORE YOU CONTACT US                                       ││
│ │                                                             ││
│ │ 🔍 Check our FAQ for quick answers                         ││
│ │ 📦 Track your order instantly                              ││
│ │ ↩️  Start a return online                                   ││
│ │ 💰 View promotions and discounts                           ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

### Mobile Layout (<768px)

```
┌─────────────────────────┐
│ HEADER                  │
│ ← Contact Us            │
├─────────────────────────┤
│ GET IN TOUCH            │
│ We're here to help!     │
│                         │
│ 💬 LIVE CHAT            │
│ Available Now           │
│ [Start Chat]            │
│                         │
│ 📞 CALL US              │
│ 1-800-123-4567          │
│ Mon-Fri 9AM-8PM ET      │
│ [Call Now]              │
│                         │
│ ✉️ SEND A MESSAGE       │
│                         │
│ Subject *               │
│ [Select Topic ▼]        │
│                         │
│ Order Number            │
│ [Optional]              │
│                         │
│ Name *                  │
│ [John Doe]              │
│                         │
│ Email *                 │
│ [john@example.com]      │
│                         │
│ Phone                   │
│ [+1 234 567 8900]       │
│                         │
│ Message *               │
│ ┌─────────────────────┐ │
│ │ How can we help?    │ │
│ │                     │ │
│ │                     │ │
│ └─────────────────────┘ │
│                         │
│ ☐ Email me a copy       │
│                         │
│ [Submit Message]        │
│                         │
│ Response: 24 hours      │
│                         │
├─────────────────────────┤
│ OTHER WAYS TO REACH US  │
│ [Visit FAQ]             │
│ [Track Order]           │
│ [Start Return]          │
│                         │
│ SOCIAL MEDIA            │
│ [Twitter] [FB] [Insta]  │
│                         │
│ HOURS                   │
│ Mon-Fri: 9AM-8PM ET     │
│ Sat-Sun: 10AM-6PM ET    │
└─────────────────────────┘
```

---

## 4. Components Hierarchy

### Contact Methods Sidebar
1. **Live Chat Option**
   - Icon: 💬
   - Title: "Live Chat"
   - Status: Available Now / Offline
   - CTA button: "Start Chat"

2. **Phone Option**
   - Icon: 📞
   - Phone number (clickable on mobile)
   - Hours
   - CTA button: "Call Now"

3. **Email Option**
   - Icon: ✉️
   - Email address
   - Response time: "24 hours"

4. **Social Media Links**
   - Icon: 🌐
   - Platform links (Twitter, Facebook, Instagram)

5. **Help Center Link**
   - Icon: ❓
   - Link to FAQ

6. **Business Hours**
   - Weekday hours
   - Weekend hours
   - Holiday notice

### Contact Form
1. **Form Fields**
   - Subject dropdown (required)
     - General Inquiry
     - Order Question
     - Shipping Issue
     - Return/Refund
     - Product Question
     - Account Issue
     - Payment Problem
     - Technical Support
     - Other

   - Order Number (optional text input)
   - Name (required)
   - Email (required, validation)
   - Phone (optional, formatted)
   - Message (required, textarea, 10-1000 chars)

2. **Options**
   - Send copy checkbox

3. **Form Actions**
   - Submit button (primary)
   - Cancel button (secondary)

4. **Response Time Notice**
   - "We typically respond within 24 hours"

### Quick Links Section
1. **"Before You Contact Us"** heading
2. **Quick Action Links**
   - Check FAQ
   - Track order
   - Start return
   - View promotions

---

## 5. Screen States

### 5.1 Default State
- Form empty
- Live chat available status shown
- All contact methods visible

### 5.2 Form Validation Error
```
⚠️ Please correct the following:
   - Subject is required
   - Please enter a valid email address
   - Message must be at least 10 characters
```

### 5.3 Form Submitting
```
[Submitting... ⟳]
```

### 5.4 Form Success
```
✓ Message Sent Successfully

Thank you for contacting us!

We've received your message and will respond
within 24 hours to:

john@example.com

Your ticket number: #CS-123456

[Back to Home] [Track Ticket]
```

### 5.5 Form Error (Server)
```
⚠️ Unable to Send Message

We're experiencing technical difficulties.
Please try again or contact us directly:

Phone: 1-800-123-4567
Email: support@shopapp.com

[Try Again]
```

### 5.6 Live Chat Offline
```
💬 Live Chat
Offline

Our chat team is currently unavailable.

Business Hours:
Mon-Fri 9AM-8PM ET

[Leave a Message]
```

### 5.7 Live Chat Active
```
[Live Chat Widget Opens]
Connected with Agent Sarah
How can I help you today?
```

---

## 6. Interactive Elements

| Element | Interaction | Behavior |
|---------|-------------|----------|
| **Start Chat** | Click | Open live chat widget |
| **Call Now** | Click | Initiate phone call (mobile), copy number (desktop) |
| **Email Address** | Click | Open email client (mailto:) |
| **Social Link** | Click | Open social profile (new tab) |
| **Visit FAQ** | Click | Navigate to Help Center |
| **Subject Dropdown** | Select | Update form, show relevant fields |
| **Form Fields** | Type | Real-time validation |
| **Submit** | Click | Validate, submit, show confirmation |
| **Cancel** | Click | Clear form, show confirmation |
| **Quick Action Link** | Click | Navigate to respective page |

---

## 7. Data Requirements

### 7.1 Data to Fetch

**Contact Page Data:**
```
GET /api/v1/support/contact-info

Response:
{
  "liveChat": {
    "available": true,
    "estimatedWaitTime": 2,
    "widgetUrl": "https://chat.shopapp.com/widget"
  },
  "phone": {
    "number": "1-800-123-4567",
    "international": "+1-800-123-4567",
    "hours": "Mon-Fri 9AM-8PM ET, Sat-Sun 10AM-6PM ET"
  },
  "email": {
    "address": "support@shopapp.com",
    "responseTime": "24 hours"
  },
  "socialMedia": {
    "twitter": "https://twitter.com/ShopApp",
    "facebook": "https://facebook.com/ShopApp",
    "instagram": "https://instagram.com/ShopApp"
  },
  "subjects": [
    "General Inquiry",
    "Order Question",
    "Shipping Issue",
    ...
  ]
}
```

### 7.2 Data to Send

**Submit Contact Form:**
```
POST /api/v1/support/contact
{
  "subject": "Order Question",
  "orderNumber": "ORD-20251119-001",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+12345678900",
  "message": "I have a question about my order...",
  "sendCopy": true,
  "userId": "user-456"
}

Response:
{
  "success": true,
  "ticketNumber": "CS-123456",
  "message": "Your message has been received",
  "estimatedResponseTime": "24 hours"
}
```

---

## 8. Navigation

**Entry Points:**
- Footer → "Contact Us"
- Header → "Support" menu
- Help Center → "Contact Us"
- Order pages → "Need Help?"
- Error pages → Support links
- Direct URL → `/contact`

**Exit Points:**
- Success → Home or Track Ticket
- Cancel → Previous page
- FAQ → Help Center
- Quick Actions → Respective pages

---

## 9. Responsive Behavior

### Mobile (<768px)
- Single column layout
- Stacked contact methods at top
- Full-width form fields
- Sticky submit button
- Click-to-call phone links

### Desktop (≥992px)
- 2-column layout (sidebar + form)
- Inline validation
- Hover states
- Live chat widget

---

## 10. Platform-Specific Considerations

### Form Validation
- Client-side: Real-time, instant feedback
- Server-side: Security, spam prevention
- Rate limiting: Max 5 submissions per hour
- CAPTCHA: If suspicious activity

### Email Confirmation
```
Subject: We Received Your Message - Ticket #CS-123456

Hi John,

Thank you for contacting ShopApp Support!

We've received your message and will respond within 24 hours.

Your Message:
[Message content]

Ticket Number: #CS-123456

You can track your support ticket at:
https://shopapp.com/support/tickets/CS-123456

Thanks,
ShopApp Support Team
```

### Live Chat Integration
- Third-party widget (Intercom, Zendesk, etc.)
- Authenticated user data pre-filled
- Chat history saved
- File upload support
- Proactive chat triggers

### Spam Protection
- reCAPTCHA v3 (invisible)
- Honeypot fields
- Rate limiting
- Email verification

---

## 11. Accessibility Requirements (WCAG 2.1 AA)

### Semantic HTML
- `<form>` with labels
- `<fieldset>` grouping
- Error messages in `<span role="alert">`

### Keyboard Navigation
- Tab through all fields
- Enter to submit
- Escape to clear/cancel

### Screen Reader Support
- Labels for all inputs
- Required fields announced
- Error messages announced
- Success confirmation announced

---

## 12. Performance Considerations

### Loading Strategy
- Form: Immediate
- Live chat: Lazy load
- Social widgets: Defer

### Caching Strategy
- Contact info: 30 min TTL
- Form: No cache
- Static content: Long cache

### Performance Targets
- LCP: <2.0s
- Form submission: <1s
- Chat widget load: <2s

---

## 13. Acceptance Criteria

**Functional:**
- ✓ All contact methods accessible
- ✓ Form validation works
- ✓ Form submission successful
- ✓ Email confirmation sent
- ✓ Live chat functional
- ✓ Phone links work (mobile)
- ✓ Social links open correctly

**Usability:**
- ✓ Clear call-to-actions
- ✓ Expected response times shown
- ✓ Mobile-friendly (click-to-call)
- ✓ Helpful pre-contact options

**Security:**
- ✓ Spam protection active
- ✓ Rate limiting enforced
- ✓ Data sanitized
- ✓ HTTPS only

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial contact us specification |

---

**Document Status**: ✅ Complete and Ready for Implementation
