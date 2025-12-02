# Order Detail Screen

## Screen Metadata
- **Platform**: Mobile App
- **Screen ID**: MOB-ACC-009
- **Primary Use Case(s)**: UC-011 (Track Order)
- **Business Requirements**: BR-OL-001 to BR-OL-006
- **User Types**: Customer, B2B User
- **Access Level**: Authenticated

## Screen Purpose
Display comprehensive order information including products, pricing, shipping, payment details, and available actions.

## User Stories
- As a customer, I want detailed order information so I can review my purchase
- As a user, I want to download invoices so I can keep records
- As a shopper, I want to request returns easily from my order

## Screen Layout Structure

### Header: Back Button, Order Number, Share

### Main Content:
**Order Status Banner**: Current status, estimated delivery

**Product List**: Thumbnails, names, variants, quantities, prices

**Pricing Breakdown**: Subtotal, shipping, tax, discounts, total

**Shipping Information**: Address, method, tracking number

**Payment Information**: Payment method, billing address

**Order Information**: Order date, order number, confirmation number

**Actions**: Track Order, Buy Again, Request Return, Download Invoice, Contact Support

## Components Hierarchy
```
OrderDetailScreen
├── Header
├── Status Banner
├── Product List
│   └── Product Item (repeated)
├── Pricing Section
├── Shipping Card
├── Payment Card
├── Order Info Card
└── Actions Section
```

## Screen States
- Active Order: Track button enabled
- Delivered: Return/Review options
- Cancelled: Cancellation reason, refund status

## Interactive Elements
| Element | Type | Action | Result |
|---------|------|--------|--------|
| Product Item | Card | Tap | Product Detail |
| Track Order | Button | Tap | Order Tracking |
| Buy Again | Button | Tap | Add to cart |
| Request Return | Button | Tap | Return Request |
| Download Invoice | Button | Tap | PDF download |
| Contact Support | Button | Tap | Support chat |

## Related Screens
- [Order History](Screen-Order-History.md), [Order Tracking](Screen-Order-Tracking.md), [Return Request](Screen-Return-Request.md)

## Design Notes
Complete order transparency, easy reordering, invoice download for B2B, return eligibility shown

## Wireframe Reference
- Mobile App Wireframes, Section 8.3: Order Detail
