# Change: Restructure DTOs to Infrastructure API Layer

## Why

Currently, DTOs are defined in two patterns across the codebase:
1. **Inline in controllers** (cart, order, inventory, pricing): Simple class definitions without validation decorators
2. **Separate DTO files** (product): Using class-validator decorators but located in `infrastructure/api/`

The inline DTOs lack validation, making the API vulnerable to invalid input. The inconsistent patterns make the codebase harder to maintain. DTOs should be centralized under `infrastructure/api/dto/` with proper class-validator decorations to ensure robust input validation before commands are constructed.

## What Changes

- **Move all DTOs** to `{context}/infrastructure/api/dto/` directory structure
- **Add class-validator decorators** to all DTO fields for input validation
- **Remove inline DTOs** from controller files (cart, order, inventory, pricing controllers)
- **Standardize DTO naming**: `{Action}{Entity}Dto.ts` (e.g., `create-cart.dto.ts`)
- **Use DTOs to construct commands**: Controllers map validated DTO fields to command parameters

## Impact

- Affected contexts: `cart`, `order`, `inventory`, `pricing`, `product` (already has DTOs but needs directory restructure)
- Affected files:
  - `src/contexts/cart/infrastructure/api/cart.controller.ts` - remove 4 inline DTOs
  - `src/contexts/order/infrastructure/api/order.controller.ts` - remove 6 inline DTOs
  - `src/contexts/inventory/infrastructure/api/inventory.controller.ts` - remove 5 inline DTOs
  - `src/contexts/pricing/infrastructure/api/pricing.controller.ts` - remove 3 inline DTOs
  - `src/contexts/product/infrastructure/api/product.dtos.ts` - move to `dto/` subdirectory
- New directories: `dto/` under each context's `infrastructure/api/`
- Dependencies: `class-validator` and `class-transformer` (already in project)
