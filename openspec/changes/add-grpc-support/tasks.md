# Tasks: Add gRPC Support

## 1. Infrastructure Setup

- [ ] 1.1 Install gRPC dependencies (`@grpc/grpc-js`, `@grpc/proto-loader`, `@nestjs/microservices`)
- [ ] 1.2 Install Protocol Buffer tooling (`protoc`, `ts-proto` or `@grpc/grpc-js` codegen)
- [ ] 1.3 Create `proto/` directory structure
- [ ] 1.4 Configure `nest-cli.json` to copy proto files to dist
- [ ] 1.5 Update `tsconfig.json` for proto-generated types

## 2. Protocol Buffer Definitions

- [ ] 2.1 Create `proto/common.proto` with shared types (Money, Address, Pagination, Empty)
- [ ] 2.2 Create `proto/cart.proto` with CartService definition
- [ ] 2.3 Create `proto/product.proto` with ProductService definition
- [ ] 2.4 Create `proto/order.proto` with OrderService definition
- [ ] 2.5 Create `proto/inventory.proto` with InventoryService definition
- [ ] 2.6 Create `proto/pricing.proto` with PricingService definition
- [ ] 2.7 Add proto compilation script to `package.json`

## 3. Application Configuration

- [ ] 3.1 Create `src/shared/infrastructure/grpc/grpc.config.ts` for gRPC options
- [ ] 3.2 Update `src/main.ts` to configure hybrid app (HTTP + gRPC)
- [ ] 3.3 Create gRPC exception filter for error mapping
- [ ] 3.4 Create gRPC logging interceptor
- [ ] 3.5 Implement gRPC health check service

## 4. Cart gRPC Service

- [ ] 4.1 Create `src/contexts/cart/infrastructure/api/grpc/cart.grpc-controller.ts`
- [ ] 4.2 Implement CreateCart RPC
- [ ] 4.3 Implement GetCart RPC
- [ ] 4.4 Implement GetCartByCustomer RPC
- [ ] 4.5 Implement AddItem RPC
- [ ] 4.6 Implement UpdateItemQuantity RPC
- [ ] 4.7 Implement RemoveItem RPC
- [ ] 4.8 Implement ClearCart RPC
- [ ] 4.9 Implement ApplyPromotion RPC
- [ ] 4.10 Register CartGrpcController in CartModule
- [ ] 4.11 Write unit tests for Cart gRPC controller

## 5. Product gRPC Service

- [ ] 5.1 Create `src/contexts/product/infrastructure/api/grpc/product.grpc-controller.ts`
- [ ] 5.2 Implement CreateProduct RPC
- [ ] 5.3 Implement GetProduct RPC
- [ ] 5.4 Implement ListProducts RPC
- [ ] 5.5 Implement UpdateProduct RPC
- [ ] 5.6 Implement ActivateProduct RPC
- [ ] 5.7 Implement DeactivateProduct RPC
- [ ] 5.8 Implement AddVariant RPC
- [ ] 5.9 Implement UpdateVariant RPC
- [ ] 5.10 Implement RemoveVariant RPC
- [ ] 5.11 Register ProductGrpcController in ProductModule
- [ ] 5.12 Write unit tests for Product gRPC controller

## 6. Order gRPC Service

- [ ] 6.1 Create `src/contexts/order/infrastructure/api/grpc/order.grpc-controller.ts`
- [ ] 6.2 Implement PlaceOrder RPC
- [ ] 6.3 Implement GetOrder RPC
- [ ] 6.4 Implement ListOrders RPC
- [ ] 6.5 Implement ConfirmOrder RPC
- [ ] 6.6 Implement RecordPayment RPC
- [ ] 6.7 Implement ShipOrder RPC
- [ ] 6.8 Implement DeliverOrder RPC
- [ ] 6.9 Implement CancelOrder RPC
- [ ] 6.10 Implement RefundOrder RPC
- [ ] 6.11 Implement WatchOrderStatus server stream
- [ ] 6.12 Register OrderGrpcController in OrderModule
- [ ] 6.13 Write unit tests for Order gRPC controller

## 7. Inventory gRPC Service

- [ ] 7.1 Create `src/contexts/inventory/infrastructure/api/grpc/inventory.grpc-controller.ts`
- [ ] 7.2 Implement CreateStockItem RPC
- [ ] 7.3 Implement GetStock RPC
- [ ] 7.4 Implement CheckAvailability RPC
- [ ] 7.5 Implement GetLowStockItems RPC
- [ ] 7.6 Implement AddStock RPC
- [ ] 7.7 Implement ReserveStock RPC
- [ ] 7.8 Implement ConfirmReservation RPC
- [ ] 7.9 Implement ReleaseReservation RPC
- [ ] 7.10 Implement WatchStock server stream
- [ ] 7.11 Register InventoryGrpcController in InventoryModule
- [ ] 7.12 Write unit tests for Inventory gRPC controller

## 8. Pricing gRPC Service

- [ ] 8.1 Create `src/contexts/pricing/infrastructure/api/grpc/pricing.grpc-controller.ts`
- [ ] 8.2 Implement CreatePriceList RPC
- [ ] 8.3 Implement GetPriceList RPC
- [ ] 8.4 Implement ListPriceLists RPC
- [ ] 8.5 Implement UpdatePriceList RPC
- [ ] 8.6 Implement DeletePriceList RPC
- [ ] 8.7 Implement ResolvePrice RPC
- [ ] 8.8 Register PricingGrpcController in PricingModule
- [ ] 8.9 Write unit tests for Pricing gRPC controller

## 9. Docker & Deployment

- [ ] 9.1 Update `Dockerfile` to expose gRPC port 50051
- [ ] 9.2 Update `docker-compose.yml` to map gRPC port
- [ ] 9.3 Update `docker-compose.dev.yml` to map gRPC port
- [ ] 9.4 Update Kubernetes deployment manifests for gRPC port
- [ ] 9.5 Update Kubernetes service for gRPC port
- [ ] 9.6 Add gRPC readiness probe configuration

## 10. Documentation & Testing

- [ ] 10.1 Update API documentation to include gRPC endpoints
- [ ] 10.2 Create gRPC client examples for each service
- [ ] 10.3 Write E2E tests for gRPC endpoints
- [ ] 10.4 Add gRPC reflection for debugging
- [ ] 10.5 Run full test suite and verify all tests pass
- [ ] 10.6 Run lint and build to verify compilation
