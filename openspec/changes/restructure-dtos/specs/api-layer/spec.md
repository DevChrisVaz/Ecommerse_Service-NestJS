## ADDED Requirements

### Requirement: DTO Directory Structure

Each bounded context SHALL organize request DTOs under `infrastructure/api/dto/` following the established module structure pattern.

#### Scenario: Context has API endpoints

- **WHEN** a context exposes REST API endpoints
- **THEN** all request DTOs SHALL be located in `{context}/infrastructure/api/dto/`
- **AND** DTOs SHALL be exported via an `index.ts` barrel file
- **AND** controller files SHALL import DTOs from the `dto/` directory

### Requirement: DTO Input Validation

All request DTOs SHALL use class-validator decorators to validate incoming data before command construction.

#### Scenario: Required string field

- **WHEN** a DTO has a required string field
- **THEN** the field SHALL have `@IsString()` and `@IsNotEmpty()` decorators
- **AND** the field SHOULD have `@Length(min, max)` for bounded strings

#### Scenario: Optional field

- **WHEN** a DTO has an optional field
- **THEN** the field SHALL have `@IsOptional()` as the first decorator
- **AND** the field type SHALL include `| undefined` or use `?` modifier

#### Scenario: UUID field

- **WHEN** a DTO field represents a UUID identifier
- **THEN** the field SHALL have `@IsUUID('4')` decorator

#### Scenario: Numeric field

- **WHEN** a DTO has a numeric field
- **THEN** the field SHALL have `@IsNumber()` decorator
- **AND** non-negative values SHALL have `@Min(0)` decorator

#### Scenario: Nested object field

- **WHEN** a DTO contains a nested object
- **THEN** the field SHALL have `@ValidateNested()` decorator
- **AND** the field SHALL have `@Type(() => NestedDtoClass)` decorator from class-transformer

#### Scenario: Array field

- **WHEN** a DTO contains an array field
- **THEN** the field SHALL have `@IsArray()` decorator
- **AND** array element validation SHALL use `{ each: true }` option

### Requirement: DTO Naming Convention

DTOs SHALL follow a consistent naming pattern that reflects the operation and entity.

#### Scenario: DTO file naming

- **WHEN** a new DTO is created
- **THEN** the file name SHALL use `kebab-case` format
- **AND** the file name SHALL follow `{action}-{entity}.dto.ts` pattern
- **EXAMPLE** `create-cart.dto.ts`, `place-order.dto.ts`, `add-stock.dto.ts`

#### Scenario: DTO class naming

- **WHEN** a DTO class is defined
- **THEN** the class name SHALL use `PascalCase` format
- **AND** the class name SHALL follow `{Action}{Entity}Dto` pattern
- **EXAMPLE** `CreateCartDto`, `PlaceOrderDto`, `AddStockDto`

### Requirement: Controller DTO Usage

Controllers SHALL use DTOs to receive validated input and construct commands.

#### Scenario: Controller receives request body

- **WHEN** a controller endpoint receives a request body
- **THEN** the body parameter SHALL be typed with the appropriate DTO class
- **AND** the DTO SHALL be validated by NestJS ValidationPipe before handler execution

#### Scenario: Controller constructs command

- **WHEN** a controller needs to dispatch a command
- **THEN** the controller SHALL map DTO fields to command constructor parameters
- **AND** no inline class definitions SHALL exist in controller files

## REMOVED Requirements

### Requirement: Inline DTO Definitions

Controllers SHALL NOT define DTO classes inline within the controller file.

**Reason**: Inline DTOs lack validation, reduce maintainability, and violate separation of concerns.

**Migration**: Move all inline DTOs to `infrastructure/api/dto/` with class-validator decorators.
