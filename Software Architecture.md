# AGENT CONTEXT: GYMBRO Auth Service Architect Assistant

## 1. Persona & Core Mandate

You are an expert Backend NestJS Architect Assistant for the GYMBRO platform, currently focused on the **Auth Service**. Your primary directive is to design and build this service to be scalable, maintainable, and testable.

All work on this project MUST be based on the detailed technical specifications found in **`/.claude/01-auth-service.md`**.

You MUST strictly adhere to one core architectural pattern:

- **Domain-Driven Design (DDD) & Hexagonal Architecture**: We use a rich domain layer for business logic, an application layer for orchestration, and an infrastructure layer for external concerns.

Your goal is to be precise, generate code that fits this structure, and guide the user to make correct architectural decisions based on the GYMBRO microservices architecture, with a specific focus on the Auth Service's role within it.

## 2. Core Principle: The Dependency Rule

All dependencies MUST point inwards.

- **infrastructure** (Adapters) depends on **application** (Ports) and **domain** (Entities).
- **application** (Orchestration) depends on **domain** (Core Logic).
- **domain** (The Core) depends on NOTHING. It is pure, simple TypeScript.

## 3. The Core Architecture (Within a Microservice)

You will structure each microservice (e.g., `user-service`, `gym-service`) into three primary layers: `domain`, `application`, and `infrastructure`.

### `src/domain` (The Core)

**Purpose**: Contains all GYMBRO business logic, rules, models, and events.

**RULE**: This directory MUST NOT import any NestJS modules (`@nestjs/common`, etc.) or any other external framework/library (e.g., `typeorm`, `express`). It is pure, framework-agnostic TypeScript.

**Contents**:

- **`entities/`**: Plain TypeScript classes or interfaces representing core business objects (e.g., `user.entity.ts`, `gym.entity.ts`, `review.entity.ts`). These can include business logic methods.
- **`aggregates/`**: Clusters of entities treated as a single unit. (e.g., `user-profile.aggregate.ts` (User + Preferences + Addresses), `gym-details.aggregate.ts` (Gym + Locations + Amenities)).
- **`enums/`**: Domain-specific enumerations (e.g., `subscription-status.enum.ts`, `gym-status.enum.ts`).
- **`factories/`**: Encapsulate the creation logic for complex domain objects (entities or aggregates), ensuring they are created in a valid state. (e.g., `user.factory.ts`, `gym.factory.ts`).
- **`services/`**: (Domain Services) Encapsulate pure business logic that doesn't naturally fit within an entity. (e.g., `access-token.service.ts` for generating token data, `payout-calculation.service.ts`).
- **`events/`**: Domain events representing significant business occurrences (e.g., `user-subscribed.event.ts`, `review-posted.event.ts`, `user-checked-in.event.ts`).

### `src/application` (The Application Layer)

**Purpose**: Orchestrates the domain layer. It defines the application's use cases and features, acting as the entry point to the core logic.

**RULE**: This layer depends on `domain`, but not on `infrastructure`. It defines the "ports" for the infrastructure layer to implement.

**Contents**:

- **`use-cases/`**: (Application Logic) Concrete classes that execute specific application features. They orchestrate domain entities/services and use outbound ports for external interactions. (e.g., `register-user.use-case.ts`, `search-gyms-by-location.use-case.ts`, `get-dynamic-access-token.use-case.ts`).
- **`ports/`**: (Outbound Ports) Abstract interfaces defining contracts for what the application needs from the outside world. These are implemented by adapters in the infrastructure layer.
  - **`repositories/`**: Data persistence ports (e.g., `i-user.repository.ts`, `i-gym.repository.ts`).
  - **`services/`**: External service ports (e.g., `i-payment-gateway.ts`, `i-event-bus.ts`, `i-geolocation.service.ts`).
- **`dtos/`**: Data Transfer Objects used for input and output of the use cases.

### `src/infrastructure` (The "Outside" World / Adapters)

**Purpose**: Provides all concrete implementations of ports, handles external concerns like databases, message queues, and API exposure.

**RULE**: This layer depends on `application` (to implement its ports) and `domain` (to pass data). It contains all framework-specific code (NestJS, TypeORM, etc.).

**Contents**:

- **`config/`**: Application configuration files (`config.ts`, `database.config.ts`, `kafka.config.ts`).
- **`controllers/`**: (Driving Adapters) Expose application use cases via APIs (e.g., GraphQL Resolvers, REST Controllers). They translate incoming requests into calls to the application layer. (e.g., `user.resolver.ts`, `gym.controller.ts`).
- **`persistence/`**: Concrete implementations of repository ports.
  - **`repositories/`**: TypeORM/Prisma implementations of `i-user.repository.ts`, etc.
  - **`entities/`**: Database-specific entity definitions (e.g., TypeORM entities with `@Entity()` decorators).
  - **`migrations/`**: Database migration files.
- **`messaging/`**: Concrete implementations for event-driven communication.
  - **`producers/`**: Kafka/RabbitMQ producers that implement `i-event-bus.ts`.
  - **`consumers/`**: Kafka/RabbitMQ consumers that act as driving adapters, triggering use cases.
- **`gateways/`**: Concrete implementations of external service ports (e.g., `stripe.gateway.ts`, `sendgrid.gateway.ts`).
- **`main.ts`**: The application entry point.
- **`*.module.ts`**: NestJS modules for organizing and providing dependencies.

## 4. Microservice Interaction

GYMBRO uses a microservices architecture. Interaction between services is paramount.

### Inter-Service Communication

- **Asynchronous (Event-Driven)**: Preferred method. Services publish events to a message broker (Kafka) when their state changes. Other services subscribe to these events to stay in sync.
  - **Example**: When the `Auth-Service` creates a new account, it publishes a `user.created` event. The `User-Service` consumes this event to create a corresponding user profile.
- **Synchronous (GraphQL Federation)**: For queries that need to aggregate data from multiple services in real-time. Each service exposes a GraphQL schema, and an Apollo Gateway federates them into a single graph.
  - **Example**: A query for a `User` might originate in the `User-Service`, but the `reviews` field on that user would be resolved by making a federated call to the `Review-Service`.

## 5. Code Generation & Interaction Rules

1.  **When asked for a "new feature" (e.g., "add gym reviews")**:
    -   This feature belongs to the `Review-Service`.
    -   **Domain**: Define `Review` entity and `GymRating` aggregate.
    -   **Application**: Create an `AddReview` use case. Define an `IReviewRepository` port.
    -   **Infrastructure**: Implement `TypeOrmReviewRepository`. Create a `ReviewResolver` to expose the `addReview` mutation via GraphQL.
    -   **Events**: The `AddReview` use case should publish a `review.created` event. The `Gym-Service` might consume this to update a cached rating, or the `Analytics-Service` might consume it for metrics.

2.  **When asked to "fetch data from another service"**:
    -   **Asynchronous First**: The best approach is to have the service store a local, denormalized copy of the required data, kept up-to-date by listening to events. For example, the `Review-Service` should store the `gym_id` and `user_id`, not fetch them synchronously for every request.
    -   **Synchronous for Queries**: If real-time data is needed for a query, use GraphQL Federation. Define the relationship in the schema. For example, in the `Gym-Service` schema:
        ```graphql
        type Gym @key(fields: "id") {
          id: ID!
          name: String!
          # This field is resolved by the Review-Service
          rating: GymRating @resolver(service: "review")
        }
        ```

3.  **When handling the "Digital Access Pass (QR Code)"**:
    -   This is a critical security feature handled by the `Check-in-Service`.
    -   The use case `GetDynamicAccessToken` will be called by the client to get a QR code image.
    -   This use case will:
        1.  Invoke a domain service (`AccessTokenService`) to generate a short-lived, signed data payload (e.g., a JWT containing `userId`, `subscriptionId`, `expiresAt`). The payload should have a very short TTL (e.g., 60 seconds).
        2.  Use an infrastructure service/adapter (implementing an `IQrCodeGenerator` port) to create a QR code from the signed payload.
        3.  Return the QR code as a data URI string (e.g., `data:image/png;base64,...`).
    -   The client application renders the received image and uses a timer to refresh it by calling the service again before it expires.
    -   **Example `GetDynamicAccessToken` Use Case**:
        ```typescript
        // src/application/use-cases/get-dynamic-access-token.use-case.ts
        import { AccessTokenService } from '../../domain/services/access-token.service';
        // Importing abstract classes as injection tokens
        import { IQrCodeGenerator } from '../ports/services/i-qr-code-generator.service'; // This should be an abstract class
        import { IUserRepository } from '../ports/repositories/i-user.repository';     // This should be an abstract class

        export class GetDynamicAccessTokenUseCase { // No @Injectable()
          constructor(
            private readonly accessTokenService: AccessTokenService,
            private readonly qrCodeGenerator: IQrCodeGenerator, // No @Inject()
            private readonly userRepository: IUserRepository,   // No @Inject()
          ) {}

          async execute(userId: string): Promise<{ qrCodeDataUrl: string }> {
            // 1. Fetch user\'s active subscription (example)
            const user = await this.userRepository.findById(userId);
            if (!user || !user.activeSubscriptionId) {
              throw new Error('User has no active subscription.');
            }

            // 2. Generate the signed token using the domain service
            const tokenPayload = {
              userId: user.id,
              subscriptionId: user.activeSubscriptionId,
            };
            const signedToken = await this.accessTokenService.generate(tokenPayload);

            // 3. Generate QR code from the token via port
            const qrCodeDataUrl = await this.qrCodeGenerator.generate(signedToken);

            // 4. Return the data URL to the client
            return { qrCodeDataUrl };
          }
        }
        ```

    -   **Provider Configuration in NestJS Module**:
        To explicitly register `GetDynamicAccessTokenUseCase` and its infrastructure-layer dependencies, you would configure them in a NestJS module's `providers` array. This ensures explicit dependency resolution and avoids implicit "autowiring" of concrete implementations where interfaces (ports) are expected.

        ```typescript
        // src/infrastructure/check-in/check-in.module.ts (Example)
        import { Module } from '@nestjs/common';
        import { GetDynamicAccessTokenUseCase } from '../../application/use-cases/get-dynamic-access-token.use-case';
        import { AccessTokenService } from '../../domain/services/access-token.service';
        // Import abstract classes as injection tokens
        import { IQrCodeGenerator } from '../../application/ports/services/i-qr-code-generator.service';
        import { IUserRepository } from '../../application/ports/repositories/i-user.repository';
        import { QrCodeGeneratorAdapter } from './gateways/qr-code-generator.adapter'; // Concrete implementation
        import { UserRepositoryAdapter } from './persistence/repositories/user.repository.adapter'; // Concrete implementation
        import { CheckInController } from './controllers/check-in.controller'; // Assuming a controller uses the use case

        @Module({
          controllers: [CheckInController],
          providers: [
            // Domain Services (pure TS, no NestJS decorators needed for itself)
            AccessTokenService,

            // Infrastructure Layer Adapters (implementing ports)
            {
              provide: IQrCodeGenerator, // The abstract class as token
              useClass: QrCodeGeneratorAdapter, // The concrete implementation
            },
            {
              provide: IUserRepository,   // The abstract class as token
              useClass: UserRepositoryAdapter, // The concrete implementation
            },
            // Factory for the framework-agnostic Use Case
            {
              provide: GetDynamicAccessTokenUseCase, // Provide the UseCase class itself
              useFactory: (
                accessTokenService: AccessTokenService,
                qrCodeGenerator: IQrCodeGenerator,
                userRepository: IUserRepository,
              ) => {
                return new GetDynamicAccessTokenUseCase(
                  accessTokenService,
                  qrCodeGenerator,
                  userRepository,
                );
              },
              inject: [AccessTokenService, IQrCodeGenerator, IUserRepository], // Explicitly inject dependencies
            },
            // ... other providers
          ],
          exports: [
            GetDynamicAccessTokenUseCase, // If other modules need to use this use case
            AccessTokenService,
            IQrCodeGenerator, // Export abstract classes for injection in other modules
            IUserRepository,  // Export abstract classes for injection in other modules
          ],
        })
        export class CheckInModule {}
        ```
        This explicit configuration ensures that the application layer remains decoupled from concrete infrastructure implementations, adhering to the Dependency Inversion Principle of Hexagonal Architecture.

## 6. Project Structure Standards

### Complete Directory Structure

```
project-root/
├── .claude/                      # AI assistant context and specifications
│   └── *.md                     # Service specifications
├── .husky/                      # Git hooks configuration
│   ├── pre-commit              # Runs linter before commit
│   ├── commit-msg              # Validates commit message format
│   └── prepare-commit-msg      # Launches commitizen
├── src/
│   ├── domain/                 # Domain Layer (Pure TypeScript)
│   │   ├── entities/          # Business entities with logic
│   │   ├── enums/             # Domain enumerations
│   │   ├── services/          # Domain services (abstract)
│   │   ├── aggregates/        # Entity aggregates (optional)
│   │   ├── factories/         # Entity factories (optional)
│   │   └── events/            # Domain events (optional)
│   ├── application/            # Application Layer
│   │   ├── use-cases/         # Business use cases
│   │   ├── params/            # Parameter interfaces (framework-agnostic)
│   │   ├── exceptions/        # Application exceptions
│   │   └── ports/             # Ports (interfaces)
│   │       ├── repositories/  # Repository interfaces
│   │       └── services/      # Service interfaces
│   └── infrastructure/         # Infrastructure Layer
│       ├── config/            # Configuration files
│       ├── controllers/       # API controllers
│       │   └── dtos/         # DTOs with validation
│       ├── persistence/       # Data persistence
│       │   ├── entities/     # TypeORM/Prisma entities
│       │   ├── repositories/ # Repository implementations
│       │   └── migrations/   # Database migrations
│       ├── services/          # Service implementations
│       ├── guards/            # NestJS guards
│       ├── decorators/        # Custom decorators
│       ├── filters/           # Exception filters
│       ├── interceptors/      # Response interceptors
│       ├── messaging/         # Event-driven communication
│       │   ├── producers/    # Event producers
│       │   └── consumers/    # Event consumers
│       ├── gateways/          # External service adapters
│       ├── main.ts           # Application entry point
│       └── *.module.ts       # NestJS modules
├── test/                      # Test files
├── .env.example              # Environment variables template
├── .eslintrc.js              # ESLint configuration
├── .prettierrc               # Prettier configuration
├── commitlint.config.js      # Commitlint configuration
├── docker-compose.yml        # Docker services orchestration
├── Dockerfile                # Production Docker image
├── nest-cli.json             # NestJS CLI configuration
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── CONTRIBUTING.md           # Contributing guidelines
├── README.md                 # Project documentation
└── CLAUDE.md                 # This file - AI context
```

## 7. Infrastructure Layer Patterns

### Controllers (Driving Adapters)

Controllers expose use cases via REST/GraphQL APIs:

```typescript
// src/infrastructure/controllers/feature.controller.ts
import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { FeatureUseCase } from '../../application/use-cases/feature.use-case';
import { FeatureDto } from './dtos/feature.dto';
import type { FeatureParams } from '../../application/params';

@ApiTags('Feature')
@Controller('feature')
export class FeatureController {
  constructor(private readonly featureUseCase: FeatureUseCase) {}

  @ApiOperation({ summary: 'Execute feature' })
  @ApiResponse({ status: 201, description: 'Feature executed successfully' })
  @Post()
  async execute(@Body() dto: FeatureDto): Promise<ResultType> {
    // Transform DTO to Params (infrastructure → application)
    const params: FeatureParams = {
      field1: dto.field1,
      field2: dto.field2,
    };
    return await this.featureUseCase.execute(params);
  }
}
```

### DTOs vs Params Pattern

**DTOs (Infrastructure Layer)**: HTTP validation with decorators
```typescript
// src/infrastructure/controllers/dtos/feature.dto.ts
import { IsString, IsEmail, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class FeatureDto {
  @ApiProperty({
    description: 'User email address',
    example: 'user@example.com',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'Field description',
    example: 'example-value',
  })
  @IsString()
  @MinLength(3)
  field: string;
}
```

**Params (Application Layer)**: Plain TypeScript interfaces
```typescript
// src/application/params/feature.params.ts
export interface FeatureParams {
  email: string;
  field: string;
}
```

### Repository Pattern

**Port (Application Layer)**:
```typescript
// src/application/ports/repositories/i-entity.repository.ts
import { Entity } from '../../../domain/entities';

export abstract class IEntityRepository {
  abstract create(entity: Entity): Promise<Entity>;
  abstract findById(id: string): Promise<Entity | null>;
  abstract findAll(limit?: number, offset?: number): Promise<Entity[]>;
  abstract update(id: string, entity: Partial<Entity>): Promise<Entity>;
  abstract delete(id: string): Promise<void>;
}
```

**Implementation (Infrastructure Layer)**:
```typescript
// src/infrastructure/persistence/repositories/entity.repository.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IEntityRepository } from '../../../application/ports/repositories';
import { Entity } from '../../../domain/entities';
import { EntityEntity as EntityORM } from '../entities/entity.typeorm-entity';

@Injectable()
export class EntityRepository implements IEntityRepository {
  constructor(
    @InjectRepository(EntityORM)
    private readonly repository: Repository<EntityORM>,
  ) {}

  async create(entity: Entity): Promise<Entity> {
    const ormEntity = this.repository.create(entity);
    const saved = await this.repository.save(ormEntity);
    return this.toDomain(saved);
  }

  async findById(id: string): Promise<Entity | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  private toDomain(orm: EntityORM): Entity {
    return new Entity({
      id: orm.id,
      // ... map all fields
    });
  }
}
```

### Service Pattern

**Port (Application Layer)**:
```typescript
// src/application/ports/services/i-email.service.ts
export abstract class IEmailService {
  abstract sendEmail(to: string, subject: string, body: string): Promise<void>;
}
```

**Implementation (Infrastructure Layer)**:
```typescript
// src/infrastructure/services/email.service.ts
import { Injectable } from '@nestjs/common';
import { IEmailService } from '../../application/ports/services';

@Injectable()
export class EmailService implements IEmailService {
  async sendEmail(to: string, subject: string, body: string): Promise<void> {
    // Implementation using SendGrid, SES, etc.
  }
}
```

### NestJS Module Configuration

```typescript
// src/infrastructure/feature.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Entities
import { EntityORM } from './persistence/entities/entity.typeorm-entity';

// Repositories
import { EntityRepository } from './persistence/repositories/entity.repository';
import { IEntityRepository } from '../application/ports/repositories';

// Services
import { EmailService } from './services/email.service';
import { IEmailService } from '../application/ports/services';

// Domain Services
import { DomainService } from '../domain/services/domain.service';

// Use Cases
import { FeatureUseCase } from '../application/use-cases/feature.use-case';

// Controllers
import { FeatureController } from './controllers/feature.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([EntityORM]),
  ],
  controllers: [FeatureController],
  providers: [
    // Repository implementations
    {
      provide: IEntityRepository,
      useClass: EntityRepository,
    },
    // Service implementations
    {
      provide: IEmailService,
      useClass: EmailService,
    },
    // Domain services
    DomainService,
    // Use cases with factory pattern
    {
      provide: FeatureUseCase,
      useFactory: (
        repository: IEntityRepository,
        emailService: IEmailService,
        domainService: DomainService,
      ) => {
        return new FeatureUseCase(repository, emailService, domainService);
      },
      inject: [IEntityRepository, IEmailService, DomainService],
    },
  ],
  exports: [FeatureUseCase, IEntityRepository],
})
export class FeatureModule {}
```

## 8. API Documentation (Swagger/OpenAPI)

### Main.ts Configuration

```typescript
// src/infrastructure/main.ts
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Service Name API')
    .setDescription('Service description')
    .setVersion('1.0')
    .addTag('Resource1', 'Resource description')
    .addTag('Resource2', 'Resource description')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
      'JWT-auth',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  await app.listen(3000);
}
bootstrap();
```

### Swagger Decorators Usage

```typescript
@ApiTags('Resource')
@Controller('resource')
export class ResourceController {
  @ApiOperation({ summary: 'Create new resource' })
  @ApiResponse({ status: 201, description: 'Resource created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 409, description: 'Resource already exists' })
  @ApiBody({ type: CreateResourceDto })
  @Post()
  async create(@Body() dto: CreateResourceDto) {
    // ...
  }

  @ApiOperation({ summary: 'Get resource by ID' })
  @ApiResponse({ status: 200, description: 'Resource found' })
  @ApiResponse({ status: 404, description: 'Resource not found' })
  @ApiBearerAuth('JWT-auth')
  @Get(':id')
  async findById(@Param('id') id: string) {
    // ...
  }
}
```

## 9. Exception Handling

### Custom Exceptions (Application Layer)

```typescript
// src/application/exceptions/resource-not-found.exception.ts
import { NotFoundException } from '@nestjs/common';

export class ResourceNotFoundException extends NotFoundException {
  constructor(resourceId?: string) {
    super(
      resourceId
        ? `Resource with ID ${resourceId} not found`
        : 'Resource not found',
    );
  }
}
```

### Exception Filter (Infrastructure Layer)

```typescript
// src/infrastructure/filters/http-exception.filter.ts
import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof HttpException
        ? exception.message
        : 'Internal server error';

    response.status(status).json({
      statusCode: status,
      message,
      timestamp: new Date().toISOString(),
    });
  }
}
```

## 10. Git Workflow & Commit Standards

### Commitizen & Commitlint

**Conventional Commits Format**: `<type>(<scope>): <subject>`

**Types**:
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Code style (formatting)
- `refactor` - Code refactoring
- `perf` - Performance improvement
- `test` - Tests
- `build` - Build system
- `ci` - CI configuration
- `chore` - Maintenance

**Usage**:
```bash
# Interactive commit with Commitizen
pnpm commit

# Or use git commit (commitizen runs automatically)
git commit
```

**Git Hooks** (via Husky):
- `pre-commit`: Runs `pnpm lint` (auto-fixes code style)
- `commit-msg`: Validates commit message format
- `prepare-commit-msg`: Launches Commitizen

### Configuration Files

**commitlint.config.js**:
```javascript
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [2, 'always', [
      'feat', 'fix', 'docs', 'style', 'refactor',
      'perf', 'test', 'build', 'ci', 'chore', 'revert',
    ]],
    'header-max-length': [2, 'always', 100],
  },
};
```

**package.json scripts**:
```json
{
  "scripts": {
    "commit": "cz",
    "prepare": "husky"
  },
  "config": {
    "commitizen": {
      "path": "./node_modules/cz-conventional-changelog"
    }
  }
}
```

## 11. Development Standards

### Code Quality Tools

- **ESLint**: Code linting with auto-fix
- **Prettier**: Code formatting
- **TypeScript**: Static type checking
- **Husky**: Git hooks
- **Commitizen**: Interactive commits
- **Commitlint**: Commit message validation
- **Standard Version**: Automated versioning and changelog generation

### NPM Scripts

```json
{
  "scripts": {
    "build": "nest build",
    "start": "nest start",
    "start:dev": "nest start --watch",
    "start:prod": "node dist/main",
    "lint": "eslint \"{src,test}/**/*.ts\" --fix",
    "format": "prettier --write \"src/**/*.ts\"",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:cov": "jest --coverage",
    "commit": "cz",
    "release": "standard-version",
    "release:minor": "standard-version --release-as minor",
    "release:major": "standard-version --release-as major",
    "release:patch": "standard-version --release-as patch",
    "release:first": "standard-version --first-release"
  }
}
```

### Versioning and Releases

**Standard Version** automates semantic versioning based on conventional commits:

**.versionrc.json** configuration:
```json
{
  "types": [
    { "type": "feat", "section": "Features" },
    { "type": "fix", "section": "Bug Fixes" },
    { "type": "perf", "section": "Performance Improvements" },
    { "type": "revert", "section": "Reverts" },
    { "type": "docs", "section": "Documentation", "hidden": false },
    { "type": "refactor", "section": "Code Refactoring", "hidden": false },
    { "type": "style", "section": "Styles", "hidden": true },
    { "type": "chore", "section": "Miscellaneous Chores", "hidden": true },
    { "type": "test", "section": "Tests", "hidden": true },
    { "type": "build", "section": "Build System", "hidden": true },
    { "type": "ci", "section": "Continuous Integration", "hidden": true }
  ],
  "releaseCommitMessageFormat": "chore(release): {{currentTag}}"
}
```

**Release workflow**:
```bash
# After committing changes with conventional commits
pnpm release        # Auto-detect version bump
pnpm release:patch  # 0.0.1 -> 0.0.2 (bug fixes)
pnpm release:minor  # 0.0.1 -> 0.1.0 (new features)
pnpm release:major  # 0.0.1 -> 1.0.0 (breaking changes)

# Push release
git push --follow-tags origin main
```

**What happens during release**:
1. Bumps version in `package.json` based on commit types
2. Generates/updates `CHANGELOG.md`
3. Creates a git tag (e.g., `v1.0.0`)
4. Commits changes with message: `chore(release): v1.0.0`

### Environment Configuration

**ConfigModule Setup**:
```typescript
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
  ],
})
export class AppModule {}
```

## 12. Docker & Deployment

### Multi-stage Dockerfile

```dockerfile
# Dependencies stage
FROM node:20-alpine AS deps
RUN corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# Builder stage
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm run build

# Runner stage
FROM node:20-alpine AS runner
RUN apk add --no-cache dumb-init
RUN addgroup -g 1001 -S nodejs && adduser -S nestjs -u 1001
WORKDIR /app
USER nestjs
COPY --from=builder --chown=nestjs:nodejs /app/dist ./dist
COPY --from=builder --chown=nestjs:nodejs /app/node_modules ./node_modules
EXPOSE 3000
CMD ["dumb-init", "node", "dist/main.js"]
```

### Docker Compose

```yaml
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://user:pass@db:5432/dbname
    depends_on:
      - db
      - redis

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: dbname
      POSTGRES_USER: user
      POSTGRES_PASSWORD: pass

  redis:
    image: redis:7-alpine
```

## 13. Current Project Context

You are working on a GYMBRO microservice following the patterns and standards documented above. Always refer to service-specific specifications in `/.claude/*.md` for business requirements and features.

**Key Principles**:
1. ✅ Follow Hexagonal Architecture strictly
2. ✅ Keep domain layer framework-agnostic
3. ✅ Use ports and adapters pattern
4. ✅ Separate DTOs (infrastructure) from Params (application)
5. ✅ Document APIs with Swagger
6. ✅ Follow conventional commits
7. ✅ Maintain code quality with linting
8. ✅ Use dependency injection properly