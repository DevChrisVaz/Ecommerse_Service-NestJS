# Change: Add gRPC Support for All Endpoints

## Why

The Ecommerce Microservice currently only exposes REST endpoints, but the architecture documentation (`SA-Service-Integration.md`) shows that internal services (like Auth Service) communicate via gRPC for high-performance calls. Adding gRPC support enables:

1. **Lower latency**: Binary protocol with HTTP/2 multiplexing for internal service-to-service communication
2. **Type safety**: Protocol Buffers provide strongly-typed contracts
3. **Bidirectional streaming**: Enables real-time inventory updates and order status subscriptions
4. **Consistency**: Aligns with existing infrastructure patterns (Auth Service uses gRPC)

## What Changes

### New Capabilities
- Add gRPC transport layer alongside existing REST API
- Define Protocol Buffer schemas for all 5 bounded contexts (Cart, Product, Order, Inventory, Pricing)
- Implement gRPC controllers/services mirroring REST endpoints (~43 endpoints total)
- Support both unary RPCs and streaming where appropriate

### Infrastructure Changes
- Add `@grpc/grpc-js` and `@nestjs/microservices` dependencies
- Create `.proto` files for each context
- Configure hybrid application (HTTP + gRPC)
- Add gRPC health check service
- Update Docker configuration for gRPC port exposure (50051)

### Contexts Affected
| Context | Endpoints | gRPC Services |
|---------|-----------|---------------|
| Cart | 8 | CartService |
| Product | 10 | ProductService |
| Order | 10 | OrderService |
| Inventory | 9 | InventoryService |
| Pricing | 6 | PricingService |

## Impact

- **Affected specs**: None existing (new capability)
- **Affected code**:
  - `src/main.ts` - Hybrid app configuration
  - `src/contexts/*/infrastructure/api/` - New gRPC controllers
  - `proto/` - New directory for Protocol Buffer definitions
  - `package.json` - New dependencies
  - `docker-compose.*.yml` - Port exposure
- **Breaking changes**: None (additive change, REST API unchanged)
- **Migration**: None required
