# Product Context Capability

## ADDED Requirements

### Requirement: Product Aggregate

The system SHALL manage products as aggregate roots containing variants, with support for physical, digital, and service product types.

#### Scenario: Create physical product
- **GIVEN** valid product details including name, SKU, and type PHYSICAL
- **WHEN** creating a new product
- **THEN** the product SHALL be created with status DRAFT
- **AND** a ProductCreated domain event SHALL be raised

#### Scenario: Create product with duplicate SKU
- **GIVEN** an existing product with SKU "ABC-123"
- **WHEN** attempting to create another product with SKU "ABC-123"
- **THEN** the system SHALL reject the creation with a duplicate SKU error

#### Scenario: Publish product
- **GIVEN** a product in DRAFT status with at least one variant
- **WHEN** publishing the product
- **THEN** the product status SHALL change to ACTIVE
- **AND** a ProductPublished domain event SHALL be raised

#### Scenario: Publish product without variants
- **GIVEN** a product in DRAFT status with no variants
- **WHEN** attempting to publish the product
- **THEN** the system SHALL reject with "Product must have at least one variant" error

#### Scenario: Archive product
- **GIVEN** an ACTIVE product not referenced by active orders
- **WHEN** archiving the product
- **THEN** the product status SHALL change to ARCHIVED
- **AND** a ProductArchived domain event SHALL be raised

### Requirement: Product Variants

The system SHALL support multiple variants per product, each with unique SKU, attributes, and physical properties.

#### Scenario: Add variant to product
- **GIVEN** an existing product
- **WHEN** adding a variant with unique SKU and attributes
- **THEN** the variant SHALL be added to the product
- **AND** a VariantAdded domain event SHALL be raised

#### Scenario: Add variant with duplicate SKU
- **GIVEN** a product with existing variant SKU "ABC-123-BLU"
- **WHEN** attempting to add another variant with SKU "ABC-123-BLU"
- **THEN** the system SHALL reject with duplicate variant SKU error

#### Scenario: Update variant attributes
- **GIVEN** an existing variant
- **WHEN** updating variant attributes (color, size, etc.)
- **THEN** the variant attributes SHALL be updated
- **AND** a VariantUpdated domain event SHALL be raised

#### Scenario: Remove variant from product
- **GIVEN** a product with multiple variants
- **WHEN** removing a variant not referenced by active carts or orders
- **THEN** the variant SHALL be removed
- **AND** a VariantRemoved domain event SHALL be raised

#### Scenario: Remove last variant from active product
- **GIVEN** an ACTIVE product with only one variant
- **WHEN** attempting to remove the variant
- **THEN** the system SHALL reject with "Cannot remove last variant from active product" error

### Requirement: Category Management

The system SHALL support hierarchical product categories with parent-child relationships.

#### Scenario: Create root category
- **GIVEN** valid category details with no parent
- **WHEN** creating the category
- **THEN** a root category SHALL be created
- **AND** the category path SHALL contain only itself

#### Scenario: Create child category
- **GIVEN** an existing parent category
- **WHEN** creating a child category under the parent
- **THEN** the child category SHALL be created
- **AND** the category path SHALL include all ancestors

#### Scenario: Move category to new parent
- **GIVEN** an existing category with children
- **WHEN** moving the category to a new parent
- **THEN** the category path SHALL be updated
- **AND** all descendant paths SHALL be updated

#### Scenario: Prevent circular category hierarchy
- **GIVEN** a category A with child B
- **WHEN** attempting to move A under B
- **THEN** the system SHALL reject with "Circular hierarchy not allowed" error

### Requirement: Product Categorization

The system SHALL support assigning products to multiple categories.

#### Scenario: Assign product to category
- **GIVEN** an existing product and category
- **WHEN** assigning the product to the category
- **THEN** the product-category association SHALL be created
- **AND** a ProductCategorized domain event SHALL be raised

#### Scenario: Remove product from category
- **GIVEN** a product assigned to a category
- **WHEN** removing the product from the category
- **THEN** the association SHALL be removed

### Requirement: Product Search and Listing

The system SHALL support listing and searching products with filtering and pagination.

#### Scenario: List products with pagination
- **GIVEN** 100 active products in the catalog
- **WHEN** requesting products with page=2 and per_page=20
- **THEN** 20 products SHALL be returned
- **AND** pagination metadata SHALL indicate page 2 of 5

#### Scenario: Filter products by category
- **GIVEN** products in multiple categories
- **WHEN** filtering by category_id
- **THEN** only products in that category (and descendants) SHALL be returned

#### Scenario: Filter products by status
- **GIVEN** products with various statuses
- **WHEN** filtering by status=active
- **THEN** only ACTIVE products SHALL be returned

#### Scenario: Search products by keyword
- **GIVEN** products with various names and descriptions
- **WHEN** searching with keyword "widget"
- **THEN** products matching the keyword in name or description SHALL be returned
- **AND** results SHALL be ranked by relevance

#### Scenario: Filter products by price range
- **GIVEN** products with various prices
- **WHEN** filtering with price_min=10 and price_max=50
- **THEN** only products with price within range SHALL be returned

### Requirement: Product API Endpoints

The system SHALL expose REST endpoints for product management following the API design standards.

#### Scenario: GET /v1/products returns product list
- **GIVEN** active products in the catalog
- **WHEN** requesting GET /v1/products
- **THEN** response status SHALL be 200
- **AND** response SHALL include data array with products
- **AND** response SHALL include pagination metadata

#### Scenario: GET /v1/products/{id} returns product details
- **GIVEN** an existing product
- **WHEN** requesting GET /v1/products/{id}
- **THEN** response status SHALL be 200
- **AND** response SHALL include product with variants and categories

#### Scenario: POST /v1/products creates product (admin only)
- **GIVEN** admin authentication and valid product data
- **WHEN** requesting POST /v1/products
- **THEN** response status SHALL be 201 Created
- **AND** response SHALL include created product with ID

#### Scenario: PUT /v1/products/{id} updates product (admin only)
- **GIVEN** admin authentication and existing product
- **WHEN** requesting PUT /v1/products/{id} with updated data
- **THEN** response status SHALL be 200
- **AND** response SHALL include updated product

#### Scenario: Unauthorized product modification
- **GIVEN** non-admin authentication
- **WHEN** requesting POST /v1/products
- **THEN** response status SHALL be 403 Forbidden
