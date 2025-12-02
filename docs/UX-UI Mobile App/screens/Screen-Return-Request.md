# Return Request Screen

## Screen Metadata
**Platform**: Mobile App | **Screen ID**: MOB-RET-001 | **Use Cases**: UC-015 | **User Types**: Customer, B2B | **Access**: Authenticated

## Screen Purpose
Initiate product return or exchange requests with reason selection and return label generation.

## User Stories
- Request return for eligible orders
- Select items and quantities to return
- Specify return reasons
- Get return shipping label
- Track return status

## Screen Layout
**Header**: Back, "Return Request"
**Order Selection**: If multiple orders, select order first
**Item Selection**: Checkboxes for each item, quantity selector
**Return Reason**: Dropdown (Wrong size, Damaged, Changed mind, etc.) + details text area
**Photos Upload**: Add photos of issue (optional/required)
**Return Method**: Ship back or drop-off options
**Refund Preference**: Original payment, store credit, exchange
**Review**: Summary of return items, refund amount
**Submit**: Create return request

## Components
```
ReturnRequestScreen
├── Header
├── Order Selection (if needed)
├── Item Selection List
│   └── Item Checkbox (repeated)
│       ├── Product Image
│       ├── Product Name
│       ├── Quantity Selector
│       └── Return Reason Dropdown
├── Photos Upload Section
├── Return Method Selection
├── Refund Preference
├── Return Summary
└── Submit Button
```

## States: Selecting items, Adding details, Uploading photos, Reviewing, Submitting, Confirmation

## Interactive Elements
Select items → Choose return, Reason → Select from list, Photos → Upload, Method → Choose ship/drop-off, Submit → Create request

## Related Screens
[Order Detail](Screen-Order-Detail.md), [Order History](Screen-Order-History.md)

## Business Logic Required
**Return Window**: How many days after delivery? Varies by product category? Extended for holidays?
**Restocking Fee**: When applied? How calculated?
**Exchange Process**: Direct exchange or return+new order?

## Design Notes
Clear eligibility messaging, photo upload for damaged items, prepaid return label, return tracking, refund timeline communication

## Wireframe Reference
Mobile App Wireframes, Section 12: Returns
