# Design: gRPC Support Architecture

## Context

The Ecommerce Microservice needs to support gRPC alongside REST for internal service-to-service communication. The existing architecture uses REST over HTTP/1.1 for all endpoints, but the service integration documentation indicates gRPC is the preferred protocol for high-performance internal calls.

### Stakeholders
- Internal microservices (Auth, Users, Search, Analytics)
- DevOps team (deployment configuration)
- API consumers (internal services only for gRPC)

### Constraints
- Must maintain backward compatibility with existing REST API
- Must integrate with existing CQRS/DDD architecture
- Must support NestJS microservices patterns
- Must work with existing Docker/Kubernetes infrastructure

## Goals / Non-Goals

### Goals
- Expose all existing REST endpoints via gRPC
- Support unary RPCs for request/response operations
- Support server streaming for real-time updates (inventory, order status)
- Maintain type safety through Protocol Buffers
- Integrate with existing CommandBus/QueryBus patterns
- Support gRPC health checking protocol

### Non-Goals
- Client streaming (not needed for current use cases)
- Bidirectional streaming (complexity vs benefit)
- Public-facing gRPC (internal only, REST for external)
- gRPC-Web support (can be added later if needed)

## Decisions

### Decision 1: Hybrid Application Architecture

**What**: Run HTTP and gRPC servers concurrently in the same NestJS application.

**Why**:
- Single deployment unit simplifies operations
- Shared business logic (handlers) via CommandBus/QueryBus
- Consistent state and caching

**Implementation**:
```typescript
// main.ts
const app = await NestFactory.create(AppModule);

// Connect gRPC microservice
app.connectMicroservice<MicroserviceOptions>({
  transport: Transport.GRPC,
  options: {
    package: ['cart', 'product', 'order', 'inventory', 'pricing'],
    protoPath: [
      join(__dirname, 'proto/cart.proto'),
      join(__dirname, 'proto/product.proto'),
      // ...
    ],
    url: '0.0.0.0:50051',
  },
});

await app.startAllMicroservices();
await app.listen(3000);
```

**Alternatives considered**:
- Separate gRPC service: More complexity, deployment overhead
- gRPC gateway proxy: Additional infrastructure, latency

### Decision 2: Proto File Organization

**What**: One `.proto` file per bounded context, stored in `proto/` directory.

**Why**:
- Clear ownership per domain team
- Independent versioning possible
- Matches existing module structure

**Structure**:
```
proto/
├── cart.proto
├── product.proto
├── order.proto
├── inventory.proto
├── pricing.proto
└── common.proto       # Shared types (Money, Address, Pagination)
```

### Decision 3: gRPC Controller Pattern

**What**: Dedicated gRPC controllers in `infrastructure/api/grpc/` alongside REST controllers.

**Why**:
- Separation of concerns (transport vs business logic)
- Different DTOs for proto-generated types vs REST DTOs
- Easier testing and maintenance

**Implementation**:
```typescript
// infrastructure/api/grpc/cart.grpc-controller.ts
@Controller()
export class CartGrpcController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @GrpcMethod('CartService', 'CreateCart')
  async createCart(request: CreateCartRequest): Promise<CreateCartResponse> {
    const command = new CreateCartCommand(request.customerId, request.currency);
    const id = await this.commandBus.execute<CreateCartCommand, string>(command);
    return { id };
  }
}
```

### Decision 4: Error Handling Strategy

**What**: Map domain exceptions to gRPC status codes.

**Why**: Consistent error semantics across transports.

**Mapping**:
| Domain Exception | gRPC Status | HTTP Status |
|-----------------|-------------|-------------|
| NotFoundException | NOT_FOUND (5) | 404 |
| ValidationException | INVALID_ARGUMENT (3) | 400 |
| ConflictException | ALREADY_EXISTS (6) | 409 |
| UnauthorizedException | UNAUTHENTICATED (16) | 401 |
| ForbiddenException | PERMISSION_DENIED (7) | 403 |
| InternalException | INTERNAL (13) | 500 |

### Decision 5: Streaming Use Cases

**What**: Server-side streaming for specific high-value scenarios.

**Streaming endpoints**:
| Service | RPC | Use Case |
|---------|-----|----------|
| InventoryService | WatchStock | Real-time stock level updates |
| OrderService | WatchOrderStatus | Order status change notifications |

**Why limited streaming**:
- Most operations are request/response
- Streaming adds complexity (connection management, backpressure)
- Can expand streaming later based on demand

## Risks / Trade-offs

### Risk 1: Increased Complexity
- **Risk**: Maintaining two transport layers increases code surface area
- **Mitigation**: Shared business logic via CQRS handlers; transport layer is thin

### Risk 2: Proto Schema Evolution
- **Risk**: Breaking changes to proto files affect all consumers
- **Mitigation**: Follow proto3 backward compatibility rules; version packages if needed

### Risk 3: Debugging Difficulty
- **Risk**: Binary protocol harder to debug than JSON
- **Mitigation**: Use gRPC reflection; integrate with Jaeger tracing; logging interceptors

## Migration Plan

This is an additive change with no migration required:

1. **Phase 1**: Infrastructure setup (dependencies, proto files, configuration)
2. **Phase 2**: Implement gRPC controllers per context
3. **Phase 3**: Add streaming endpoints
4. **Phase 4**: Update Docker/K8s configuration
5. **Phase 5**: Documentation and testing

**Rollback**: gRPC can be disabled by removing microservice connection; REST unaffected.

## Open Questions

1. **Authentication**: Should gRPC use the same JWT validation as REST, or rely on mTLS from service mesh?
   - *Proposed*: mTLS for service-to-service, with optional JWT for user context propagation

2. **Rate limiting**: Should gRPC have separate rate limits from REST?
   - *Proposed*: Yes, different traffic patterns; configure via Istio

3. **Versioning strategy**: How to handle breaking proto changes?
   - *Proposed*: Package versioning (e.g., `cart.v1`, `cart.v2`) when needed
