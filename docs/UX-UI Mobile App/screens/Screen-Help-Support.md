# Help & Support Screen

## Screen Metadata
**Platform**: Mobile App | **Screen ID**: MOB-HELP-001 | **Use Cases**: N/A (Customer Support) | **User Types**: Guest, Customer, B2B | **Access**: Public

## Screen Purpose
Provide customer support access through multiple channels including FAQs, live chat, email, and phone.

## User Stories
- Find answers to common questions
- Contact support via preferred channel
- Track support tickets
- Access help articles

## Screen Layout
**Header**: Back, "Help & Support", Search icon
**Quick Actions**: Live Chat, Call Us, Email Us
**Popular Topics**: FAQs, Shipping, Returns, Payments, Account
**Search Help**: Search bar for articles
**Help Categories**: Expandable sections with articles
**Contact Options**: Phone, Email, Chat hours
**Support Tickets**: View my tickets (if logged in)

## Components
```
HelpSupportScreen
├── Header
├── Quick Contact Actions
│   ├── Live Chat Button
│   ├── Call Button
│   └── Email Button
├── Search Help Bar
├── Popular Topics Grid
│   └── Topic Card (repeated)
├── Help Categories
│   └── Category Accordion (repeated)
│       └── Article Link (repeated)
├── Contact Information Card
└── My Tickets Section (authenticated)
```

## States: Browsing help, Searching, Viewing article, Contacting support, Ticket list

## Interactive Elements
Live Chat → Chat widget, Call → Phone dialer, Email → Email form, Search → Search results, Article → Article detail, Ticket → Ticket detail

## Related Screens
Chat widget (modal), Article detail screen, Ticket detail screen

## Design Notes
Self-service first, multiple contact channels, live chat priority, FAQs searchable, ticket tracking, operating hours shown

## Wireframe Reference
Mobile App Wireframes, Section 13: Help & Support
