# Product Reviews Screen

## Screen Metadata
**Platform**: Mobile App | **Screen ID**: MOB-PROD-004 | **Use Cases**: UC-003 | **User Types**: Guest, Customer | **Access**: Public

## Screen Purpose
Display all reviews for a product with filtering, sorting, and ability to write reviews.

## User Stories
- Read customer reviews before purchase
- Filter reviews by rating and verified purchases
- View photos from reviewers
- Write my own review after purchase

## Screen Layout
**Header**: Back, Product name
**Review Summary**: Overall rating, total reviews, rating distribution bars, "Write Review" button
**Filters**: Star rating, Verified purchase only, With photos
**Sort**: Most helpful, Recent, Highest/Lowest rating
**Review List**: Individual review cards with rating, title, text, reviewer, date, helpful votes, photos

## Components
```
ProductReviewsScreen
├── Header
├── Review Summary Card
│   ├── Overall Rating (large)
│   ├── Total Reviews Count
│   ├── Rating Distribution Bars
│   └── Write Review Button
├── Filters & Sort Bar
├── Review List
│   └── Review Card (repeated)
│       ├── Star Rating
│       ├── Review Title
│       ├── Review Text
│       ├── Reviewer Name & Date
│       ├── Verified Badge
│       ├── Review Photos
│       ├── Helpful Count
│       └── Mark Helpful Button
└── Load More
```

## States: All reviews, Filtered, Sorted, Loading more

## Interactive Elements
Filter → Apply filter, Sort → Reorder, Write Review → Review form, Mark Helpful → Vote, Photo → Lightbox view

## Related Screens
[Product Detail](Screen-Product-Detail.md), Write Review Screen (future)

## Design Notes
Verified purchase badges, photo reviews prioritized, helpful voting, filter by rating, recent reviews, spam detection

## Wireframe Reference
Mobile App Wireframes, Section 3.4: Product Reviews
