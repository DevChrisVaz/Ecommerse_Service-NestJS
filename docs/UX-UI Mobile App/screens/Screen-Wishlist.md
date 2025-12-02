# Wishlist Screen

## Screen Metadata
**Platform**: Mobile App | **Screen ID**: MOB-ACC-005 | **Use Cases**: UC-005 | **User Types**: Customer, B2B | **Access**: Authenticated

## Screen Purpose
Display saved products for future purchase consideration and easy cart addition.

## User Stories
- View all wishlisted items
- Move items to cart
- Remove items from wishlist
- Get price drop notifications

## Screen Layout
**Header**: Back, "Wishlist", Share button
**Filter/Sort**: Sort by (Added, Price, Name), Filter by availability
**Product Grid**: Same as Product Listing (2-column)
**Empty State**: "Your wishlist is empty", Browse Products CTA

## Components
```
WishlistScreen
├── Header
├── Filter/Sort Bar
├── Product Grid
│   └── Product Card (repeated)
│       ├── Product Image
│       ├── Remove Icon
│       ├── Product Name
│       ├── Price
│       ├── Stock Status
│       └── Add to Cart Button
└── Empty State
```

## States: Products displayed, Empty, Filtered, Moving to cart

## Interactive Elements
Remove → Confirm and remove, Add to Cart → Add product, Sort/Filter → Apply, Share → Share wishlist

## Related Screens
[Product Detail](Screen-Product-Detail.md), [Shopping Cart](Screen-Shopping-Cart.md), [Profile](Screen-Profile.md)

## Design Notes
Price tracking, stock alerts, easy move to cart, shareable wishlists, multiple wishlists (future)

## Wireframe Reference
Mobile App Wireframes, Section 9.5: Wishlist
