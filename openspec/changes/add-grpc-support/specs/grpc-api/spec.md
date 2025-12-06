# gRPC API Capability

## ADDED Requirements

### Requirement: gRPC Transport Layer

The system SHALL provide a gRPC transport layer for internal service-to-service communication alongside the existing REST API.

#### Scenario: gRPC server initialization
- **WHEN** the application starts
- **THEN** a gRPC server SHALL listen on port 50051
- **AND** the REST API SHALL continue to listen on port 3000
- **AND** both servers SHALL share the same application context

#### Scenario: gRPC health check
- **WHEN** a client calls the gRPC health check service
- **THEN** the system SHALL return a SERVING status if healthy
- **AND** the system SHALL return a NOT_SERVING status if unhealthy

---

### Requirement: Cart gRPC Service

The system SHALL expose all Cart operations via the CartService gRPC service.

#### Scenario: Create cart via gRPC
- **WHEN** a client calls CartService.CreateCart with a valid customer_id
- **THEN** the system SHALL create a new cart
- **AND** return a CreateCartResponse containing the cart id

#### Scenario: Get cart via gRPC
- **WHEN** a client calls CartService.GetCart with a valid cart id
- **THEN** the system SHALL return a CartResponse with full cart details
- **AND** include all items, totals, and metadata

#### Scenario: Get cart by customer via gRPC
- **WHEN** a client calls CartService.GetCartByCustomer with a customer_id
- **THEN** the system SHALL return the active cart for that customer
- **OR** return an empty response if no active cart exists

#### Scenario: Add item via gRPC
- **WHEN** a client calls CartService.AddItem with cart_id and item details
- **THEN** the system SHALL add the item to the cart
- **AND** return an empty response on success

#### Scenario: Update item quantity via gRPC
- **WHEN** a client calls CartService.UpdateItemQuantity with cart_id, variant_id, and quantity
- **THEN** the system SHALL update the item quantity
- **AND** return an empty response on success

#### Scenario: Remove item via gRPC
- **WHEN** a client calls CartService.RemoveItem with cart_id and variant_id
- **THEN** the system SHALL remove the item from the cart
- **AND** return an empty response on success

#### Scenario: Clear cart via gRPC
- **WHEN** a client calls CartService.ClearCart with a cart_id
- **THEN** the system SHALL remove all items from the cart
- **AND** return an empty response on success

#### Scenario: Apply promotion via gRPC
- **WHEN** a client calls CartService.ApplyPromotion with cart_id and promotion details
- **THEN** the system SHALL apply the promotion to the cart
- **AND** return an empty response on success

---

### Requirement: Product gRPC Service

The system SHALL expose all Product operations via the ProductService gRPC service.

#### Scenario: Create product via gRPC
- **WHEN** a client calls ProductService.CreateProduct with valid product data
- **THEN** the system SHALL create a new product
- **AND** return a CreateProductResponse containing the product id and variant id

#### Scenario: Get product via gRPC
- **WHEN** a client calls ProductService.GetProduct with a valid product id
- **THEN** the system SHALL return a ProductResponse with full product details
- **AND** include all variants and attributes

#### Scenario: List products via gRPC
- **WHEN** a client calls ProductService.ListProducts with optional filters
- **THEN** the system SHALL return a paginated list of products
- **AND** support filtering by category, search term, and active status

#### Scenario: Update product via gRPC
- **WHEN** a client calls ProductService.UpdateProduct with product id and updated data
- **THEN** the system SHALL update the product
- **AND** return an empty response on success

#### Scenario: Activate product via gRPC
- **WHEN** a client calls ProductService.ActivateProduct with a product id
- **THEN** the system SHALL set the product status to active
- **AND** return an empty response on success

#### Scenario: Deactivate product via gRPC
- **WHEN** a client calls ProductService.DeactivateProduct with a product id
- **THEN** the system SHALL set the product status to inactive
- **AND** return an empty response on success

#### Scenario: Add variant via gRPC
- **WHEN** a client calls ProductService.AddVariant with product id and variant data
- **THEN** the system SHALL add a new variant to the product
- **AND** return an AddVariantResponse containing the variant id

#### Scenario: Update variant via gRPC
- **WHEN** a client calls ProductService.UpdateVariant with product id, variant id, and updated data
- **THEN** the system SHALL update the variant
- **AND** return an empty response on success

#### Scenario: Remove variant via gRPC
- **WHEN** a client calls ProductService.RemoveVariant with product id and variant id
- **THEN** the system SHALL remove the variant from the product
- **AND** return an empty response on success

---

### Requirement: Order gRPC Service

The system SHALL expose all Order operations via the OrderService gRPC service.

#### Scenario: Place order via gRPC
- **WHEN** a client calls OrderService.PlaceOrder with valid order data
- **THEN** the system SHALL create a new order
- **AND** return a PlaceOrderResponse containing the order id

#### Scenario: Get order via gRPC
- **WHEN** a client calls OrderService.GetOrder with a valid order id
- **THEN** the system SHALL return an OrderResponse with full order details
- **AND** include all items, totals, and status information

#### Scenario: List orders via gRPC
- **WHEN** a client calls OrderService.ListOrders with optional filters
- **THEN** the system SHALL return a list of orders
- **AND** support filtering by customer_id and status

#### Scenario: Confirm order via gRPC
- **WHEN** a client calls OrderService.ConfirmOrder with an order id
- **THEN** the system SHALL transition the order to CONFIRMED status
- **AND** return an empty response on success

#### Scenario: Record payment via gRPC
- **WHEN** a client calls OrderService.RecordPayment with order id and payment details
- **THEN** the system SHALL record the payment against the order
- **AND** return an empty response on success

#### Scenario: Ship order via gRPC
- **WHEN** a client calls OrderService.ShipOrder with order id and shipping details
- **THEN** the system SHALL transition the order to SHIPPED status
- **AND** return an empty response on success

#### Scenario: Deliver order via gRPC
- **WHEN** a client calls OrderService.DeliverOrder with order id and delivery details
- **THEN** the system SHALL transition the order to DELIVERED status
- **AND** return an empty response on success

#### Scenario: Cancel order via gRPC
- **WHEN** a client calls OrderService.CancelOrder with order id and cancellation reason
- **THEN** the system SHALL transition the order to CANCELLED status
- **AND** return an empty response on success

#### Scenario: Refund order via gRPC
- **WHEN** a client calls OrderService.RefundOrder with order id and refund details
- **THEN** the system SHALL process the refund
- **AND** return an empty response on success

#### Scenario: Watch order status stream
- **WHEN** a client calls OrderService.WatchOrderStatus with an order id
- **THEN** the system SHALL return a server stream of order status updates
- **AND** emit a message whenever the order status changes

---

### Requirement: Inventory gRPC Service

The system SHALL expose all Inventory operations via the InventoryService gRPC service.

#### Scenario: Create stock item via gRPC
- **WHEN** a client calls InventoryService.CreateStockItem with valid stock data
- **THEN** the system SHALL create a new stock item
- **AND** return a CreateStockItemResponse containing the stock item id

#### Scenario: Get stock via gRPC
- **WHEN** a client calls InventoryService.GetStock with a variant id
- **THEN** the system SHALL return a StockItemResponse with stock details
- **AND** include available quantity, reserved quantity, and thresholds

#### Scenario: Check availability via gRPC
- **WHEN** a client calls InventoryService.CheckAvailability with variant id and quantity
- **THEN** the system SHALL return whether the requested quantity is available
- **AND** include the actual available quantity

#### Scenario: Get low stock items via gRPC
- **WHEN** a client calls InventoryService.GetLowStockItems with optional threshold
- **THEN** the system SHALL return a list of stock items below the threshold

#### Scenario: Add stock via gRPC
- **WHEN** a client calls InventoryService.AddStock with stock item id and quantity
- **THEN** the system SHALL increase the stock quantity
- **AND** return an empty response on success

#### Scenario: Reserve stock via gRPC
- **WHEN** a client calls InventoryService.ReserveStock with variant id, quantity, and reservation details
- **THEN** the system SHALL create a stock reservation
- **AND** return a ReserveStockResponse containing the reservation id

#### Scenario: Confirm reservation via gRPC
- **WHEN** a client calls InventoryService.ConfirmReservation with stock item id and reservation id
- **THEN** the system SHALL convert the reservation to committed stock
- **AND** return an empty response on success

#### Scenario: Release reservation via gRPC
- **WHEN** a client calls InventoryService.ReleaseReservation with stock item id and reservation id
- **THEN** the system SHALL release the reserved stock back to available
- **AND** return an empty response on success

#### Scenario: Watch stock levels stream
- **WHEN** a client calls InventoryService.WatchStock with a variant id
- **THEN** the system SHALL return a server stream of stock level updates
- **AND** emit a message whenever the stock level changes

---

### Requirement: Pricing gRPC Service

The system SHALL expose all Pricing operations via the PricingService gRPC service.

#### Scenario: Create price list via gRPC
- **WHEN** a client calls PricingService.CreatePriceList with valid price list data
- **THEN** the system SHALL create a new price list
- **AND** return a CreatePriceListResponse containing the price list id

#### Scenario: Get price list via gRPC
- **WHEN** a client calls PricingService.GetPriceList with a price list id
- **THEN** the system SHALL return a PriceListResponse with full price list details
- **AND** include all pricing entries

#### Scenario: List price lists via gRPC
- **WHEN** a client calls PricingService.ListPriceLists with optional filters
- **THEN** the system SHALL return a list of price lists
- **AND** support filtering by currency and type

#### Scenario: Update price list via gRPC
- **WHEN** a client calls PricingService.UpdatePriceList with price list id and updated data
- **THEN** the system SHALL update the price list
- **AND** return an empty response on success

#### Scenario: Delete price list via gRPC
- **WHEN** a client calls PricingService.DeletePriceList with a price list id
- **THEN** the system SHALL delete the price list
- **AND** return an empty response on success

#### Scenario: Resolve price via gRPC
- **WHEN** a client calls PricingService.ResolvePrice with variant id, quantity, and context
- **THEN** the system SHALL calculate the best applicable price
- **AND** return a ResolvedPriceResponse with the calculated price and applied price list

---

### Requirement: gRPC Error Handling

The system SHALL map domain errors to appropriate gRPC status codes.

#### Scenario: Resource not found error
- **WHEN** a gRPC call references a non-existent resource
- **THEN** the system SHALL return status code NOT_FOUND (5)
- **AND** include an error message describing the missing resource

#### Scenario: Validation error
- **WHEN** a gRPC call contains invalid input data
- **THEN** the system SHALL return status code INVALID_ARGUMENT (3)
- **AND** include an error message describing the validation failure

#### Scenario: Conflict error
- **WHEN** a gRPC call would create a duplicate resource
- **THEN** the system SHALL return status code ALREADY_EXISTS (6)
- **AND** include an error message describing the conflict

#### Scenario: Unauthorized error
- **WHEN** a gRPC call lacks valid authentication
- **THEN** the system SHALL return status code UNAUTHENTICATED (16)

#### Scenario: Forbidden error
- **WHEN** a gRPC call lacks required permissions
- **THEN** the system SHALL return status code PERMISSION_DENIED (7)

#### Scenario: Internal error
- **WHEN** an unexpected error occurs during gRPC processing
- **THEN** the system SHALL return status code INTERNAL (13)
- **AND** log the error details for debugging

---

### Requirement: Protocol Buffer Definitions

The system SHALL define Protocol Buffer schemas for all gRPC services following proto3 syntax.

#### Scenario: Proto file organization
- **WHEN** defining Protocol Buffer schemas
- **THEN** the system SHALL create one .proto file per bounded context
- **AND** create a common.proto file for shared types
- **AND** store all .proto files in the proto/ directory

#### Scenario: Shared types definition
- **WHEN** multiple services need common types
- **THEN** the system SHALL define Money, Address, and Pagination types in common.proto
- **AND** import common.proto in service-specific proto files

#### Scenario: Empty responses
- **WHEN** an RPC returns no data (e.g., delete operations)
- **THEN** the system SHALL use google.protobuf.Empty as the response type
