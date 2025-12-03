# Ecommerce Microservice

A domain-driven, event-sourced ecommerce API built with NestJS, following CQRS and DDD patterns.

## Architecture

This microservice implements a clean architecture with bounded contexts:

```
src/
├── contexts/           # Bounded Contexts (Domain modules)
│   ├── product/        # Product catalog management
│   ├── cart/           # Shopping cart operations
│   ├── order/          # Order processing & fulfillment
│   ├── inventory/      # Stock management & reservations
│   ├── pricing/        # Price lists & dynamic pricing
│   ├── payment/        # Payment processing
│   ├── promotion/      # Discounts & promotions
│   └── subscription/   # Subscription management
└── shared/             # Shared kernel
    ├── domain/         # Base entities, value objects, events
    ├── application/    # CQRS buses, handlers
    └── infrastructure/ # Cross-cutting concerns
```

### Key Patterns

- **Domain-Driven Design (DDD)** - Bounded contexts, aggregates, entities, value objects
- **CQRS** - Command/Query separation with dedicated buses
- **Event Sourcing** - Domain events for state changes
- **Clean Architecture** - Dependency inversion, ports & adapters

## Tech Stack

| Component | Technology |
|-----------|------------|
| Runtime | Node.js 22 |
| Framework | NestJS 11 |
| Language | TypeScript 5 |
| Database | PostgreSQL 16 |
| Cache/Events | Redis 7 |
| ORM | TypeORM |
| Validation | class-validator |
| API Docs | Swagger/OpenAPI |
| Auth | JWT (Passport) |

## Prerequisites

- **Node.js** >= 22.x
- **pnpm** >= 9.x (or npm/yarn)
- **Docker** & **Docker Compose** (for containerized setup)

## Quick Start

### Option 1: Docker (Recommended)

```bash
# Clone and navigate to project
cd Ecommerce

# Copy environment template
cp .env.example .env

# Start all services
docker compose up -d

# View logs
docker compose logs -f app
```

The API will be available at:
- **API**: http://localhost:3000
- **Swagger UI**: http://localhost:3000/api

### Option 2: Local Development with Docker Services

```bash
# Start only database services
docker compose up -d postgres redis

# Install dependencies
pnpm install

# Copy environment template
cp .env.example .env

# Run in development mode
pnpm start:dev
```

### Option 3: Full Development Environment

```bash
# Start with development tools (pgAdmin, Redis Commander)
docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d
```

Development tools available at:
- **pgAdmin**: http://localhost:5050
- **Redis Commander**: http://localhost:8081

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | Application port | `3000` |
| `DATABASE_HOST` | PostgreSQL host | `localhost` |
| `DATABASE_PORT` | PostgreSQL port | `5432` |
| `DATABASE_NAME` | Database name | `ecommerce` |
| `DATABASE_USER` | Database user | `ecommerce` |
| `DATABASE_PASSWORD` | Database password | `ecommerce_secret` |
| `REDIS_HOST` | Redis host | `localhost` |
| `REDIS_PORT` | Redis port | `6379` |
| `JWT_SECRET` | JWT signing secret | - |
| `JWT_EXPIRES_IN` | JWT expiration | `1d` |

## Available Scripts

```bash
# Development
pnpm start:dev      # Watch mode with hot reload
pnpm start:debug    # Debug mode

# Production
pnpm build          # Compile TypeScript
pnpm start:prod     # Run compiled code

# Testing
pnpm test           # Unit tests
pnpm test:cov       # Test coverage
pnpm test:e2e       # End-to-end tests

# Code Quality
pnpm lint           # ESLint with auto-fix
pnpm format         # Prettier formatting

# Git Workflow
pnpm commit         # Commitizen prompt
```

## API Documentation

Interactive API documentation is available via Swagger UI at `/api` when the application is running.

### Main Endpoints

| Context | Base Path | Description |
|---------|-----------|-------------|
| Products | `/products` | Product catalog CRUD |
| Cart | `/carts` | Shopping cart management |
| Orders | `/orders` | Order lifecycle management |
| Inventory | `/inventory` | Stock & reservations |
| Pricing | `/pricing` | Price lists & resolution |

## Docker Commands

```bash
# Build and start
docker compose up -d --build

# Stop services
docker compose down

# Stop and remove volumes (clean slate)
docker compose down -v

# View logs
docker compose logs -f [service]

# Execute command in container
docker compose exec app sh

# Rebuild specific service
docker compose up -d --build app
```

## Project Structure

```
.
├── src/
│   ├── contexts/              # Bounded contexts
│   │   └── [context]/
│   │       ├── domain/        # Entities, value objects, events
│   │       ├── application/   # Commands, queries, handlers
│   │       └── infrastructure/
│   │           ├── api/       # Controllers, DTOs
│   │           └── persistence/
│   └── shared/                # Shared kernel
├── test/                      # E2E tests
├── docker-compose.yml         # Production compose
├── docker-compose.dev.yml     # Development overrides
├── Dockerfile                 # Multi-stage build
└── .env.example               # Environment template
```

## Contributing

1. Create a feature branch from `development`
2. Make changes following existing patterns
3. Ensure tests pass: `pnpm test`
4. Ensure linting passes: `pnpm lint`
5. Use conventional commits: `pnpm commit`
6. Submit a pull request

## License

This project is proprietary software. All rights reserved.
