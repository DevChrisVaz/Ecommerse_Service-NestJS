# Change: Add Swagger/OpenAPI Documentation

## Why

The API currently has no documentation. Adding Swagger/OpenAPI documentation provides:
- Interactive API explorer for developers
- Auto-generated API documentation from code
- Client SDK generation capability
- Contract-first development support

## What Changes

- **Install `@nestjs/swagger`** package
- **Configure Swagger module** in `main.ts` with API metadata
- **Add `@ApiProperty()` decorators** to all DTO fields for schema documentation
- **Add `@ApiTags()` decorators** to controllers for grouping
- **Add `@ApiOperation()` decorators** to endpoints for descriptions
- **Add `@ApiResponse()` decorators** for response documentation

## Impact

- Affected files:
  - `src/main.ts` - Swagger setup
  - `package.json` - new dependency
  - 5 controllers (product, cart, order, inventory, pricing)
  - 28 DTO files across all contexts
- New endpoint: `/api` or `/api-docs` for Swagger UI
- No breaking changes to existing API behavior
