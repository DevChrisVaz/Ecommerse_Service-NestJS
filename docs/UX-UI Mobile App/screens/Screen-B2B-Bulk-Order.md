# B2B Bulk Order Screen

## Screen Metadata
**Platform**: Mobile App | **Screen ID**: MOB-B2B-003 | **Use Cases**: UC-013 | **User Types**: B2B User (Buyer) | **Access**: Authenticated B2B

## Screen Purpose
Rapid entry of multiple products by SKU for bulk ordering, supporting CSV import and manual entry.

## User Stories
- Enter multiple SKUs quickly
- Upload order from CSV/Excel
- Scan barcodes for bulk add
- Review and submit bulk order

## Screen Layout
**Header**: Back, "Bulk Order Entry", Submit
**Entry Methods Tabs**: Manual Entry, CSV Upload, Barcode Scan
**Manual Entry**: Table with SKU, Quantity columns, Add Row button
**CSV Upload**: Drag/drop area, template download, file validation
**Barcode Scan**: Continuous scan mode, quantity input per scan
**Order Summary**: Products added, total items, total value
**Actions**: Save as Draft, Submit Purchase Order

## Components
```
B2BOrderScreen
├── Header
├── Entry Method Tabs
├── Manual Entry Tab
│   ├── SKU/Quantity Table
│   │   └── Row (repeated)
│   │       ├── SKU Input
│   │       ├── Quantity Input
│   │       ├── Product Name (auto-filled)
│   │       ├── Unit Price
│   │       ├── Total
│   │       └── Remove Button
│   └── Add Row Button
├── CSV Upload Tab
│   ├── Upload Area
│   ├── Template Download Link
│   └── Validation Results
├── Barcode Scan Tab
│   ├── Scanner View
│   └── Scanned Items List
├── Order Summary Card
└── Action Buttons
```

## States: Empty, Entering items, Validating SKUs, Invalid SKUs found, Ready to submit

## Interactive Elements
Add Row → New entry line, SKU input → Validate and auto-fill, CSV Upload → Parse and validate, Barcode → Scan and add, Submit → Create PO

## Related Screens
[Home B2B](Screen-Home-B2B.md), [Approval Queue](Screen-B2B-Approval-Queue.md), [Shopping Cart](Screen-Shopping-Cart.md)

## Design Notes
Fast data entry, SKU validation, bulk operations, CSV template, error handling, draft saving, approval workflow integration

## Wireframe Reference
Mobile App Wireframes, Section 10.2: B2B Bulk Ordering
