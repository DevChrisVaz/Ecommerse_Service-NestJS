## 1. Product Context (Already has DTOs - needs directory restructure)

- [x] 1.1 Create `src/contexts/product/infrastructure/api/dto/` directory
- [x] 1.2 Move `product.dtos.ts` to `dto/index.ts` (split into individual files)
- [x] 1.3 Update `product.controller.ts` imports to use new path
- [x] 1.4 Update `infrastructure/api/index.ts` exports

## 2. Cart Context DTOs

- [x] 2.1 Create `src/contexts/cart/infrastructure/api/dto/` directory
- [x] 2.2 Create `create-cart.dto.ts` with class-validator decorators
- [x] 2.3 Create `add-item.dto.ts` with class-validator decorators
- [x] 2.4 Create `update-quantity.dto.ts` with class-validator decorators
- [x] 2.5 Create `apply-promotion.dto.ts` with class-validator decorators
- [x] 2.6 Create `dto/index.ts` barrel export
- [x] 2.7 Remove inline DTOs from `cart.controller.ts`
- [x] 2.8 Update controller imports and verify functionality

## 3. Order Context DTOs

- [x] 3.1 Create `src/contexts/order/infrastructure/api/dto/` directory
- [x] 3.2 Create `place-order.dto.ts` with nested DTOs for items and address
- [x] 3.3 Create `record-payment.dto.ts` with class-validator decorators
- [x] 3.4 Create `ship-order.dto.ts` with class-validator decorators
- [x] 3.5 Create `deliver-order.dto.ts` with class-validator decorators
- [x] 3.6 Create `cancel-order.dto.ts` with class-validator decorators
- [x] 3.7 Create `refund-order.dto.ts` with class-validator decorators
- [x] 3.8 Create `dto/index.ts` barrel export
- [x] 3.9 Remove inline DTOs from `order.controller.ts`
- [x] 3.10 Update controller imports and verify functionality

## 4. Inventory Context DTOs

- [x] 4.1 Create `src/contexts/inventory/infrastructure/api/dto/` directory
- [x] 4.2 Create `create-stock-item.dto.ts` with class-validator decorators
- [x] 4.3 Create `add-stock.dto.ts` with class-validator decorators
- [x] 4.4 Create `reserve-stock.dto.ts` with class-validator decorators
- [x] 4.5 Create `confirm-reservation.dto.ts` with class-validator decorators
- [x] 4.6 Create `release-reservation.dto.ts` with class-validator decorators
- [x] 4.7 Create `dto/index.ts` barrel export
- [x] 4.8 Remove inline DTOs from `inventory.controller.ts`
- [x] 4.9 Update controller imports and verify functionality

## 5. Pricing Context DTOs

- [x] 5.1 Create `src/contexts/pricing/infrastructure/api/dto/` directory
- [x] 5.2 Create `create-price-list.dto.ts` with class-validator decorators
- [x] 5.3 Create `update-price-list.dto.ts` with class-validator decorators
- [x] 5.4 Create `resolve-price.dto.ts` with class-validator decorators
- [x] 5.5 Create `dto/index.ts` barrel export
- [x] 5.6 Remove inline DTOs from `pricing.controller.ts`
- [x] 5.7 Update controller imports and verify functionality

## 6. Verification

- [x] 6.1 Run `pnpm build` to verify no TypeScript errors
- [x] 6.2 Run `pnpm test` to verify all tests pass
- [x] 6.3 Run `pnpm lint` to verify code style compliance (pre-existing lint error in unrelated file)
