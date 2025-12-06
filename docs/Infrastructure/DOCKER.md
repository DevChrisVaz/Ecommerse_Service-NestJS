# Docker Setup Guide

Complete guide for running the Ecommerce microservice with Docker.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Development Setup](#development-setup)
- [Production Setup](#production-setup)
- [Docker Commands](#docker-commands)
- [Services](#services)
- [Troubleshooting](#troubleshooting)

## Prerequisites

- Docker Engine 20.10+ or Docker Desktop
- Docker Compose v2.0+
- At least 4GB of available RAM
- At least 10GB of available disk space

Verify installation:
```bash
docker --version
docker compose version
```

## Quick Start

### Development Mode (Recommended for Local Development)

1. **Copy environment variables:**
```bash
cp .env.example .env
```

2. **Start all services with hot reload:**
```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up
```

3. **Access the services:**
- API: http://localhost:3000
- Swagger API Docs: http://localhost:3000/api
- Health Check: http://localhost:3000/health
- pgAdmin: http://localhost:5050
- Redis Commander: http://localhost:8081
- Maildev (Email Testing): http://localhost:1080

### Production Mode

1. **Build and start production containers:**
```bash
docker compose up -d
```

2. **Check logs:**
```bash
docker compose logs -f app
```

## Development Setup

### Running in Development Mode

Development mode includes:
- Hot reload for code changes
- Debugger support on port 9229
- Database management tools (pgAdmin, Redis Commander)
- Email testing tool (Maildev)
- Source code mounted as volume
- More verbose logging

```bash
# Start all development services
docker compose -f docker-compose.yml -f docker-compose.dev.yml up

# Start in detached mode
docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d

# View logs
docker compose -f docker-compose.yml -f docker-compose.dev.yml logs -f

# Stop services
docker compose -f docker-compose.yml -f docker-compose.dev.yml down
```

### Making Code Changes

When running in development mode:
1. Make changes to your code
2. NestJS will automatically detect changes and reload
3. No need to restart containers

### Running Tests

```bash
# Run tests in container
docker compose -f docker-compose.yml -f docker-compose.dev.yml exec app pnpm test

# Run tests with coverage
docker compose -f docker-compose.yml -f docker-compose.dev.yml exec app pnpm test:cov

# Run e2e tests
docker compose -f docker-compose.yml -f docker-compose.dev.yml exec app pnpm test:e2e
```

### Debugging

Attach your debugger to port 9229 when running in development mode.

**VS Code Debug Configuration:**
```json
{
  "type": "node",
  "request": "attach",
  "name": "Docker: Attach to Node",
  "port": 9229,
  "address": "localhost",
  "localRoot": "${workspaceFolder}",
  "remoteRoot": "/app",
  "protocol": "inspector",
  "skipFiles": ["<node_internals>/**"]
}
```

## Production Setup

### Building Production Image

```bash
# Build the production image
docker compose build app

# Build with no cache
docker compose build --no-cache app

# Build with specific tag
docker build -t ecommerce-api:v1.0.0 .
```

### Running Production Containers

```bash
# Start production services
docker compose up -d

# Scale application instances
docker compose up -d --scale app=3

# View running containers
docker compose ps

# View logs
docker compose logs -f app

# Stop services
docker compose down

# Stop and remove volumes
docker compose down -v
```

### Environment Variables

Create a `.env` file for production with secure values:

```env
# Application
NODE_ENV=production
APP_PORT=3000

# Database
DATABASE_NAME=ecommerce_prod
DATABASE_USER=ecommerce_prod
DATABASE_PASSWORD=your-secure-database-password

# Redis
REDIS_PORT=6379

# Authentication
JWT_SECRET=your-super-secure-jwt-secret-key
JWT_EXPIRES_IN=1h
```

**Important:** Never commit the `.env` file to version control.

## Docker Commands

### Container Management

```bash
# Start services
docker compose up -d

# Stop services
docker compose down

# Restart a specific service
docker compose restart app

# Remove containers and volumes
docker compose down -v

# View container status
docker compose ps

# View real-time logs
docker compose logs -f app

# Execute command in running container
docker compose exec app sh

# Run one-off command
docker compose run --rm app pnpm lint
```

### Image Management

```bash
# List images
docker images

# Remove image
docker rmi ecommerce-api:latest

# Prune unused images
docker image prune -a

# View image layers
docker history ecommerce-api:latest
```

### Volume Management

```bash
# List volumes
docker volume ls

# Inspect volume
docker volume inspect ecommerce-postgres-data

# Remove volume
docker volume rm ecommerce-postgres-data

# Backup PostgreSQL data
docker run --rm -v ecommerce-postgres-data:/data -v $(pwd):/backup alpine tar czf /backup/postgres-backup.tar.gz -C /data .

# Restore PostgreSQL data
docker run --rm -v ecommerce-postgres-data:/data -v $(pwd):/backup alpine tar xzf /backup/postgres-backup.tar.gz -C /data
```

### Network Management

```bash
# List networks
docker network ls

# Inspect network
docker network inspect ecommerce-network

# Remove network
docker network rm ecommerce-network
```

## Services

### Application (NestJS API)

**Ports:**
- 3000: HTTP API
- 9229: Debugger (development only)

**Health Endpoints:**
- `/health` - Overall health check
- `/health/live` - Liveness probe
- `/health/ready` - Readiness probe
- `/health/startup` - Startup probe

**Resource Limits (Production):**
- CPU: 1.0 cores (limit)
- Memory: 512MB (limit)

### PostgreSQL Database

**Ports:**
- 5432: PostgreSQL

**Credentials (Development):**
- Database: ecommerce
- User: ecommerce
- Password: ecommerce_secret

**Data Volume:** `ecommerce-postgres-data`

### Redis Cache

**Ports:**
- 6379: Redis

**Configuration:**
- Max Memory: 256MB
- Eviction Policy: allkeys-lru
- Persistence: AOF enabled

**Data Volume:** `ecommerce-redis-data`

### pgAdmin (Development Only)

**Port:** 5050

**Credentials:**
- Email: admin@localhost.com
- Password: admin

**Usage:**
1. Open http://localhost:5050
2. Add server connection:
   - Host: postgres
   - Port: 5432
   - Username: ecommerce
   - Password: ecommerce_secret

### Redis Commander (Development Only)

**Port:** 8081

**Credentials:**
- Username: admin
- Password: admin

**Usage:** Open http://localhost:8081

### Maildev (Development Only)

**Ports:**
- 1080: Web UI
- 1025: SMTP Server

**Usage:**
1. Configure your app to send emails to `maildev:1025`
2. View emails at http://localhost:1080

## Troubleshooting

### Port Already in Use

If you get a "port already in use" error:

```bash
# Find process using the port (e.g., 3000)
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or change the port in .env
echo "APP_PORT=3001" >> .env
```

### Container Fails to Start

Check logs for errors:
```bash
docker compose logs app
```

Common issues:
- Database not ready: Wait for PostgreSQL health check to pass
- Port conflicts: Check if ports are already in use
- Out of memory: Increase Docker memory limits

### Database Connection Issues

```bash
# Check if PostgreSQL is healthy
docker compose ps postgres

# Check PostgreSQL logs
docker compose logs postgres

# Test connection from app container
docker compose exec app sh -c 'wget -O- postgres:5432'
```

### Rebuild After Dependency Changes

If you modify `package.json`:

```bash
# Rebuild images
docker compose build --no-cache

# Restart services
docker compose up -d
```

### Clean Slate Restart

To start completely fresh:

```bash
# Stop all containers
docker compose down -v

# Remove all project images
docker rmi ecommerce-api:latest ecommerce-api:dev

# Remove all volumes
docker volume rm ecommerce-postgres-data ecommerce-redis-data ecommerce-pgadmin-data

# Rebuild and start
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```

### Performance Issues

If containers are slow:

1. **Increase Docker resources:**
   - Docker Desktop → Settings → Resources
   - Increase CPU and Memory allocation

2. **Use BuildKit for faster builds:**
```bash
export DOCKER_BUILDKIT=1
docker compose build
```

3. **Clean up unused resources:**
```bash
docker system prune -a --volumes
```

### View Container Resource Usage

```bash
# Real-time stats
docker stats

# Specific container stats
docker stats ecommerce-api
```

## Best Practices

### Development

1. Always use docker-compose.dev.yml for development
2. Never modify node_modules inside the container
3. Use `.env` file for environment-specific settings
4. Keep Docker Desktop running for file watching

### Production

1. Use specific image tags instead of `latest`
2. Set resource limits for all services
3. Use secrets management for sensitive data
4. Enable health checks for all services
5. Implement proper logging and monitoring
6. Regular backup of volumes
7. Keep base images updated

### Security

1. Never commit `.env` file
2. Use strong passwords in production
3. Run containers as non-root user (already configured)
4. Scan images for vulnerabilities:
```bash
docker scan ecommerce-api:latest
```

5. Keep dependencies updated:
```bash
pnpm update
docker compose build --no-cache
```

## Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [NestJS Docker Guide](https://docs.nestjs.com/recipes/docker)
- [PostgreSQL Docker Hub](https://hub.docker.com/_/postgres)
- [Redis Docker Hub](https://hub.docker.com/_/redis)
