## Context

The current API layer has inconsistent DTO patterns. Some controllers define DTOs inline without validation, while others (product) have separate DTO files with class-validator decorators. This creates:
- Security risk: unvalidated input reaches command construction
- Maintenance burden: DTOs scattered across files
- Inconsistent developer experience across contexts

## Goals / Non-Goals

**Goals:**
- Centralize all DTOs under `infrastructure/api/dto/` per context
- Add comprehensive class-validator validation to all DTOs
- Maintain clean separation between API layer (DTOs) and application layer (Commands)
- Follow existing project conventions for file naming (`kebab-case`)

**Non-Goals:**
- OpenAPI/Swagger documentation (separate concern)
- Response DTOs (focus on request DTOs only for this change)
- Changing command structures or application layer

## Decisions

### Decision 1: DTO Directory Structure

Each context will have a `dto/` subdirectory under `infrastructure/api/`:

```
src/contexts/{context}/infrastructure/api/
├── dto/
│   ├── index.ts
│   ├── create-{entity}.dto.ts
│   ├── update-{entity}.dto.ts
│   └── ...
├── {context}.controller.ts
└── index.ts
```

**Rationale:** Follows the structure already defined in `openspec/project.md` under Module Structure.

### Decision 2: Validation Decorators

All DTO fields MUST use appropriate class-validator decorators:

| Field Type | Required Decorators |
|------------|---------------------|
| String (required) | `@IsString()`, `@IsNotEmpty()`, `@Length(min, max)` |
| String (optional) | `@IsOptional()`, `@IsString()` |
| UUID | `@IsUUID('4')` |
| Number | `@IsNumber()`, `@Min(0)` (if non-negative) |
| Boolean | `@IsBoolean()` |
| Nested object | `@ValidateNested()`, `@Type(() => NestedDto)` |
| Array | `@IsArray()`, `@ValidateNested({ each: true })` |
| Enum | `@IsEnum(EnumType)` |

**Rationale:** Consistent validation ensures API reliability and security.

### Decision 3: DTO to Command Mapping

Controllers are responsible for mapping validated DTOs to commands:

```typescript
@Post()
async createCart(@Body() dto: CreateCartDto): Promise<{ id: string }> {
  const command = new CreateCartCommand(
    dto.sessionId,
    dto.customerId,
    dto.currency,
  );
  return this.commandBus.execute(command);
}
```

**Rationale:** DTOs are API concerns; commands are application concerns. Controllers handle the translation.

### Decision 4: Nested DTOs for Complex Types

Complex types (e.g., shipping address, price, order item) should have their own DTO classes:

```typescript
export class ShippingAddressDto {
  @IsString() @IsNotEmpty()
  street: string;

  @IsString() @IsNotEmpty()
  city: string;

  // ...
}

export class PlaceOrderDto {
  @ValidateNested()
  @Type(() => ShippingAddressDto)
  shippingAddress: ShippingAddressDto;
}
```

**Rationale:** Reusable validation, cleaner code, consistent structure.

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Breaking existing API contracts | DTOs will maintain same field names; only add validation |
| Validation errors surfacing for previously accepted (invalid) requests | Expected behavior improvement; may require client updates |
| Increased file count | Offset by better organization and maintainability |

## Migration Plan

1. Create `dto/` directories in each context
2. Create DTO files with class-validator decorators
3. Update controller imports to use new DTO locations
4. Remove inline DTO definitions from controllers
5. Run tests to verify validation works correctly

## Open Questions

None - the approach is straightforward refactoring following existing patterns.
