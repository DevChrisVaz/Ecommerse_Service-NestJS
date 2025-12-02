# Screen: Help & FAQ

## Screen Metadata

| Attribute | Value |
|-----------|-------|
| **Platform** | Web App (Responsive) |
| **Screen ID** | WEB-HELP-001 |
| **Screen Name** | Help Center & Frequently Asked Questions |
| **Related Use Cases** | UC-013 (Contact Support), UC-011 (Track Order), UC-015 (Request Return) |
| **Related Business Requirements** | BR-OL-001 to BR-OL-006 |
| **User Types** | Guest, Registered Customer, B2B Customer |
| **Access Level** | Public |
| **Priority** | High - Self-service support and customer satisfaction |

---

## 1. Screen Purpose

The Help & FAQ screen provides self-service support and answers to common questions:
- **Searchable knowledge base** for quick answers
- **FAQ categories** organized by topic
- **Popular questions** front and center
- **Step-by-step guides** for common tasks
- **Video tutorials** for visual learners
- **Related articles** for deeper exploration
- **Contact options** when self-service isn't enough
- **Order tracking** quick access
- **Return/refund** information

---

## 2. User Stories

**As a customer, I want to:**
- Search for answers to my questions quickly
- Browse common questions by category
- Find information about shipping and returns
- Learn how to track my order
- Understand the return policy
- Get help without contacting support
- Watch video tutorials
- Access help on mobile easily

**As a B2B customer, I want to:**
- Find information about bulk ordering
- Learn about invoicing and payment terms
- Understand approval workflows
- Access account management help

---

## 3. Screen Layout Structure

### Desktop Layout (≥992px)

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER                                                          │
│ [Logo] Categories Deals  [Search]  🛒(3) ♡(12) Account        │
├─────────────────────────────────────────────────────────────────┤
│ Home > Help Center                                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ HELP CENTER                                                 ││
│ │                                                             ││
│ │ How can we help you today?                                 ││
│ │                                                             ││
│ │ ┌─────────────────────────────────────────────────────────┐││
│ │ │ 🔍 Search for help...                          [Search] │││
│ │ └─────────────────────────────────────────────────────────┘││
│ │                                                             ││
│ │ Or browse by topic:                                        ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ POPULAR HELP TOPICS                                         ││
│ │                                                             ││
│ │ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐        ││
│ │ │ 📦           │ │ 🚚           │ │ 💳           │        ││
│ │ │ Orders &     │ │ Shipping &   │ │ Payments &   │        ││
│ │ │ Tracking     │ │ Delivery     │ │ Billing      │        ││
│ │ │              │ │              │ │              │        ││
│ │ │ 28 articles  │ │ 19 articles  │ │ 15 articles  │        ││
│ │ └──────────────┘ └──────────────┘ └──────────────┘        ││
│ │ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐        ││
│ │ │ ↩️           │ │ 👤           │ │ 💰           │        ││
│ │ │ Returns &    │ │ Account &    │ │ Promotions & │        ││
│ │ │ Refunds      │ │ Privacy      │ │ Discounts    │        ││
│ │ │              │ │              │ │              │        ││
│ │ │ 12 articles  │ │ 22 articles  │ │ 8 articles   │        ││
│ │ └──────────────┘ └──────────────┘ └──────────────┘        ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ FREQUENTLY ASKED QUESTIONS                                  ││
│ │                                                             ││
│ │ ▼ How do I track my order?                                 ││
│ │   You can track your order by clicking "Track Order" in    ││
│ │   your account dashboard or using the tracking link in     ││
│ │   your shipping confirmation email...  [Read More]         ││
│ │                                                             ││
│ │ ▶ What is your return policy?                              ││
│ │                                                             ││
│ │ ▶ How long does shipping take?                             ││
│ │                                                             ││
│ │ ▶ Can I change or cancel my order?                         ││
│ │                                                             ││
│ │ ▶ Do you ship internationally?                             ││
│ │                                                             ││
│ │ ▶ How do I use a promo code?                               ││
│ │                                                             ││
│ │ ▶ What payment methods do you accept?                      ││
│ │                                                             ││
│ │ ▶ How do I reset my password?                              ││
│ │                                                             ││
│ │ [View All FAQs (156)]                                       ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ QUICK ACTIONS                                               ││
│ │                                                             ││
│ │ ┌────────────────┐ ┌────────────────┐ ┌────────────────┐  ││
│ │ │ Track an Order │ │ Start a Return │ │ Contact Support│  ││
│ │ └────────────────┘ └────────────────┘ └────────────────┘  ││
│ └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ STILL NEED HELP?                                            ││
│ │                                                             ││
│ │ Can't find what you're looking for?                        ││
│ │ Our support team is here to help!                          ││
│ │                                                             ││
│ │ [Contact Us] [Live Chat] [Call: 1-800-123-4567]            ││
│ │                                                             ││
│ │ Hours: Mon-Fri 9AM-8PM ET, Sat-Sun 10AM-6PM ET            ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

### Mobile Layout (<768px)

```
┌─────────────────────────┐
│ HEADER                  │
│ ← Help Center  🔍       │
├─────────────────────────┤
│ How can we help?        │
│                         │
│ [Search for help...]    │
│ [🔍]                    │
│                         │
│ POPULAR TOPICS          │
│ ┌─────────────────────┐ │
│ │ 📦 Orders & Track   │ │
│ │ 28 articles         │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ 🚚 Shipping         │ │
│ │ 19 articles         │ │
│ └─────────────────────┘ │
│ [View All Topics]       │
│                         │
│ FREQUENTLY ASKED        │
│ ▼ How do I track my     │
│   order?                │
│   You can track...      │
│   [Read More]           │
│                         │
│ ▶ What is your return   │
│   policy?               │
│                         │
│ ▶ How long does         │
│   shipping take?        │
│                         │
│ [View All FAQs]         │
│                         │
│ QUICK ACTIONS           │
│ [Track Order]           │
│ [Start Return]          │
│ [Contact Support]       │
│                         │
│ NEED MORE HELP?         │
│ [Contact Us]            │
│ [Live Chat]             │
│ [Call Us]               │
└─────────────────────────┘
```

---

## 4. Components Hierarchy

### Help Center Header
1. **Title:** "Help Center"
2. **Search Bar**
   - Large, prominent search input
   - Placeholder: "Search for help..."
   - Autocomplete suggestions
   - Search button

3. **Browse Prompt**
   - "Or browse by topic:"

### Help Topics Grid
1. **Topic Cards** (3 columns desktop, 1 mobile)
   - Icon (emoji or SVG)
   - Topic name
   - Article count
   - Click → Navigate to topic page

**Topics:**
- Orders & Tracking
- Shipping & Delivery
- Payments & Billing
- Returns & Refunds
- Account & Privacy
- Promotions & Discounts
- Product Information
- Technical Support

### FAQ Accordion
1. **Section Title:** "Frequently Asked Questions"

2. **FAQ Items** (Accordion/Expandable)
   - Question (bold)
   - Expand/collapse icon (▶/▼)
   - Answer (collapsible)
   - "Read More" link (if truncated)
   - Related articles links

3. **Top 8-10 FAQs** shown by default
4. **"View All FAQs"** link

### Quick Actions Section
1. **Action Buttons** (3 columns)
   - Track an Order
   - Start a Return
   - Contact Support

### Contact Section
1. **Title:** "Still Need Help?"
2. **Message:** Encouragement text
3. **Contact Options**
   - Contact Us button
   - Live Chat button
   - Phone number (clickable on mobile)
4. **Support Hours**

---

## 5. Screen States

### 5.1 Default State
- Search bar empty
- Topics displayed
- Top FAQs shown (first expanded)

### 5.2 Search Active
- Autocomplete suggestions shown
- Recent searches (if applicable)

### 5.3 Search Results
```
Search results for "shipping" (23 articles)

[Article 1: How long does shipping take?]
[Article 2: Shipping costs and options]
[Article 3: International shipping...]

[Show More Results]
```

### 5.4 No Search Results
```
No results for "xyz123"

Suggestions:
• Check your spelling
• Try different keywords
• Browse by topic
• Contact support

[Contact Us]
```

### 5.5 FAQ Expanded
```
▼ How do I track my order?

You can track your order in several ways:

1. From your account dashboard:
   - Log in to your account
   - Click "Orders"
   - Click "Track" on the order

2. From your email:
   - Open your shipping confirmation
   - Click the tracking link

3. Using our tracking tool:
   - Enter your order number
   - Enter your email address
   - Click "Track Order"

Related Articles:
• Order Status Meanings
• Where is My Order?
• Shipping Timeframes

Was this helpful? [Yes] [No]
```

---

## 6. Interactive Elements

| Element | Interaction | Behavior |
|---------|-------------|----------|
| **Search Input** | Type | Show autocomplete suggestions |
| **Search Button** | Click | Execute search, show results |
| **Topic Card** | Click | Navigate to topic page with articles |
| **FAQ Item** | Click | Expand/collapse answer |
| **Read More** | Click | Expand full article or navigate |
| **Related Article** | Click | Navigate to article |
| **Track Order** | Click | Navigate to order tracking |
| **Start Return** | Click | Navigate to return flow |
| **Contact Us** | Click | Navigate to contact page |
| **Live Chat** | Click | Open live chat widget |
| **Phone Number** | Click | Initiate phone call (mobile) |
| **Helpful Buttons** | Click | Submit feedback |

---

## 7. Data Requirements

### 7.1 Data to Fetch

**Help Center Data:**
```
GET /api/v1/help

Response:
{
  "topics": [
    {
      "id": "topic-orders",
      "name": "Orders & Tracking",
      "slug": "orders-tracking",
      "icon": "📦",
      "articleCount": 28,
      "url": "/help/orders-tracking"
    }
  ],
  "faqs": [
    {
      "id": "faq-001",
      "question": "How do I track my order?",
      "answer": "You can track your order...",
      "fullArticleUrl": "/help/tracking-orders",
      "category": "orders",
      "helpful": 1234,
      "notHelpful": 45,
      "relatedArticles": [...]
    }
  ],
  "quickActions": [
    {
      "title": "Track an Order",
      "url": "/track-order",
      "icon": "📦"
    }
  ],
  "contactInfo": {
    "phone": "1-800-123-4567",
    "email": "support@shopapp.com",
    "hours": "Mon-Fri 9AM-8PM ET, Sat-Sun 10AM-6PM ET",
    "liveChatAvailable": true
  }
}
```

**Search Help:**
```
GET /api/v1/help/search?q=shipping

Response:
{
  "query": "shipping",
  "results": [
    {
      "id": "article-123",
      "title": "How long does shipping take?",
      "snippet": "Shipping times vary by location...",
      "category": "shipping",
      "url": "/help/shipping-times",
      "relevance": 0.95
    }
  ],
  "totalResults": 23
}
```

### 7.2 Data to Send

**Article Feedback:**
```
POST /api/v1/help/articles/{articleId}/feedback
{
  "helpful": true,
  "comment": "Very clear explanation"
}
```

---

## 8. Navigation

**Entry Points:**
- Footer → "Help" link
- Header → "Support" menu
- Order Confirmation → "Need Help?"
- Email Links → Help articles
- 404 Page → Help Center
- Direct URL → `/help`

**Exit Points:**
- Topic Card → Topic page
- FAQ → Full article
- Quick Action → Respective page/flow
- Contact → Contact Us page
- Live Chat → Chat widget

---

## 9. Responsive Behavior

### Mobile (<768px)
- Single column layout
- Stacked topics
- Accordion FAQs
- Sticky search bar
- Call button for phone

### Desktop (≥992px)
- Multi-column layout
- Grid topics
- Expandable FAQs
- Inline search
- Hover states

---

## 10. Platform-Specific Considerations

### SEO Optimization
- **Title:** "Help Center - Customer Support | ShopApp"
- **Meta:** Unique per topic/article
- **H1:** "Help Center" or article title
- **Schema.org:** FAQPage, QAPage
- **Canonical:** `/help`

### Schema.org Example
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do I track my order?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can track your order..."
      }
    }
  ]
}
```

### Search Optimization
- Fuzzy matching
- Synonym support
- Auto-correct
- Popular queries boost
- Analytics tracking

### Accessibility
- ARIA for accordion
- Skip links
- Keyboard navigation
- Screen reader friendly

---

## 11. Accessibility Requirements (WCAG 2.1 AA)

### Semantic HTML
- `<nav>` for topics
- `<details>`/`<summary>` for FAQs (optional)
- Proper headings
- `<button>` for interactive elements

### Keyboard Navigation
- Tab through all interactive elements
- Enter/Space to expand FAQs
- Escape to collapse

### Screen Reader Support
- ARIA labels for icons
- Expanded/collapsed state announced
- Search results count announced
- Article feedback accessible

---

## 12. Performance Considerations

### Loading Strategy
- Above fold: Priority
- FAQs: Lazy load below fold
- Search: Debounced (300ms)

### Caching Strategy
- Help content: 1 hour TTL
- Search results: No cache (dynamic)
- Static assets: Long cache

### Performance Targets
- LCP: <2.0s
- Search: <300ms
- FAQ expand: Instant

---

## 13. Acceptance Criteria

**Functional:**
- ✓ Search returns relevant results
- ✓ Topics navigable
- ✓ FAQs expand/collapse
- ✓ Quick actions work
- ✓ Contact options accessible
- ✓ Feedback submittable

**Usability:**
- ✓ Self-service successful (>70%)
- ✓ Search finds answers quickly
- ✓ Mobile-friendly

**SEO:**
- ✓ Schema markup present
- ✓ Articles indexable
- ✓ Internal linking optimized

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-19 | UX Designer | Initial help & FAQ specification |

---

**Document Status**: ✅ Complete and Ready for Implementation
