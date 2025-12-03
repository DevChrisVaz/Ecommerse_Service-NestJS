## ADDED Requirements

### Requirement: Swagger UI Endpoint

The system SHALL expose an interactive Swagger UI for API exploration and testing.

#### Scenario: Access Swagger UI

- **WHEN** a developer navigates to `/api` in a browser
- **THEN** the Swagger UI SHALL be displayed
- **AND** all documented endpoints SHALL be visible grouped by controller tags

#### Scenario: API metadata displayed

- **WHEN** viewing the Swagger UI
- **THEN** the API title, description, and version SHALL be displayed
- **AND** contact and license information MAY be included

### Requirement: DTO Schema Documentation

All request DTOs SHALL have OpenAPI schema documentation via `@ApiProperty()` decorators.

#### Scenario: Required field documentation

- **WHEN** a DTO field is required
- **THEN** the field SHALL have `@ApiProperty()` with `required: true` (default)
- **AND** the field SHALL include a `description` and `example` value

#### Scenario: Optional field documentation

- **WHEN** a DTO field is optional
- **THEN** the field SHALL have `@ApiProperty({ required: false })`
- **AND** the field type SHALL be properly reflected in the schema

#### Scenario: Nested object documentation

- **WHEN** a DTO contains nested objects or arrays
- **THEN** the nested types SHALL be properly documented
- **AND** the schema SHALL show the full structure

### Requirement: Controller Endpoint Documentation

All API endpoints SHALL have OpenAPI operation documentation.

#### Scenario: Controller grouping

- **WHEN** a controller is defined
- **THEN** it SHALL have `@ApiTags('tag-name')` decorator
- **AND** all endpoints in the controller SHALL appear under that tag in Swagger UI

#### Scenario: Endpoint operation documentation

- **WHEN** an endpoint method is defined
- **THEN** it SHALL have `@ApiOperation({ summary: '...' })` decorator
- **AND** the summary SHALL describe what the endpoint does

#### Scenario: Response documentation

- **WHEN** an endpoint returns data
- **THEN** it SHALL have `@ApiResponse()` decorators for success cases
- **AND** it SHOULD document common error responses (400, 401, 404, 500)

### Requirement: Authentication Documentation

Protected endpoints SHALL document their authentication requirements.

#### Scenario: JWT protected endpoint

- **WHEN** an endpoint requires authentication
- **THEN** it SHALL be marked with `@ApiBearerAuth()` decorator
- **AND** the Swagger UI SHALL show the lock icon for that endpoint
