# Docker Quick Start Guide

Fast reference for getting started with Docker.

## First Time Setup (Choose One)

### Option 1: Automated Setup (Recommended)
```bash
./scripts/docker-setup.sh
```

### Option 2: Manual Setup
```bash
# Copy environment file
cp .env.example .env

# Start development environment
make dev
```

### Option 3: Using Docker Compose Directly
```bash
# Copy environment file
cp .env.example .env

# Start services
docker compose -f docker-compose.yml -f docker-compose.dev.yml up
```

## Daily Development Commands

### Using Makefile (Easiest)

```bash
# Start development (with logs)
make dev

# Start development (background)
make dev-d

# View logs
make logs

# Stop services
make down

# Restart services
make restart

# Run tests
make test

# Access shell
make shell

# See all commands
make help
```

### Using Docker Compose

```bash
# Start services
docker compose -f docker-compose.yml -f docker-compose.dev.yml up

# Start in background
docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d

# View logs
docker compose logs -f app

# Stop services
docker compose down

# Rebuild
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```

## Access Services

Once running, access:

- **API**: http://localhost:3000
- **API Docs (Swagger)**: http://localhost:3000/api
- **Health Check**: http://localhost:3000/health
- **pgAdmin**: http://localhost:5050 (admin@localhost.com / admin)
- **Redis Commander**: http://localhost:8081 (admin / admin)
- **Maildev**: http://localhost:1080

## Common Tasks

### Run Tests
```bash
make test                           # All tests
make test-watch                     # Watch mode
make test-cov                       # With coverage
make test-e2e                       # E2E tests
```

### Database Operations
```bash
make shell-db                       # PostgreSQL shell
make db-backup                      # Backup database
make db-restore                     # Restore from backup
```

### Code Quality
```bash
make lint                           # Run linter
make format                         # Format code
```

### Debugging
```bash
# Start in dev mode (debugger on port 9229)
make dev

# In VS Code, use "Docker: Attach to Node" debug configuration
```

### View Logs
```bash
make logs                           # All services
make logs-app                       # Application only
make logs-db                        # PostgreSQL only
make logs-redis                     # Redis only
```

### Clean Up
```bash
make clean                          # Remove containers and volumes
make clean-all                      # Remove everything including images
make prune                          # Clean up all Docker resources
```

## Production Deployment

### Local Production Mode
```bash
make prod-build                     # Build and start
make prod-down                      # Stop production
```

### Kubernetes
```bash
# Create secrets first
kubectl create secret generic ecommerce-secrets \
  --from-literal=database-password=YOUR_PASSWORD \
  --from-literal=jwt-secret=YOUR_JWT_SECRET \
  -n ecommerce

# Deploy
kubectl apply -f k8s/

# Check status
kubectl get all -n ecommerce

# View logs
kubectl logs -f deployment/ecommerce-api -n ecommerce
```

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>

# Or change port in .env
echo "APP_PORT=3001" >> .env
```

### Container Won't Start
```bash
# Check logs
make logs-app

# Check all services
docker compose ps

# Rebuild from scratch
make clean
make dev-build
```

### Database Issues
```bash
# Check PostgreSQL health
docker compose ps postgres

# Access database shell
make shell-db

# Reset database
make db-reset
```

### General Reset
```bash
# Complete reset
make clean-all
./scripts/docker-setup.sh
```

## Environment Variables

Edit `.env` file to customize:

```env
# Application
NODE_ENV=development
PORT=3000

# Database (use 'postgres' for Docker, 'localhost' for local)
DATABASE_HOST=postgres
DATABASE_USER=ecommerce
DATABASE_PASSWORD=ecommerce_secret

# Redis (use 'redis' for Docker, 'localhost' for local)
REDIS_HOST=redis

# JWT
JWT_SECRET=your-secret-key
```

## Development Workflow

1. **Start services**: `make dev-d`
2. **Check health**: `curl http://localhost:3000/health`
3. **Make changes**: Edit code (hot reload enabled)
4. **Run tests**: `make test`
5. **Check logs**: `make logs-app`
6. **Stop services**: `make down`

## VS Code Integration

### Debug Configuration
Add to `.vscode/launch.json`:
```json
{
  "type": "node",
  "request": "attach",
  "name": "Docker: Attach to Node",
  "port": 9229,
  "address": "localhost",
  "localRoot": "${workspaceFolder}",
  "remoteRoot": "/app",
  "protocol": "inspector"
}
```

### Tasks
Add to `.vscode/tasks.json`:
```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Start Docker Dev",
      "type": "shell",
      "command": "make dev-d"
    },
    {
      "label": "Stop Docker",
      "type": "shell",
      "command": "make down"
    }
  ]
}
```

## Tips and Tricks

### Speed Up Builds
```bash
# Enable BuildKit
export DOCKER_BUILDKIT=1

# Use build cache
docker compose build --parallel
```

### Save Resources
```bash
# Stop services when not in use
make down

# Prune unused resources weekly
make prune
```

### Inspect Containers
```bash
# Get shell access
make shell

# Check environment variables
docker compose exec app env

# Check resource usage
docker stats
```

### Database Management
```bash
# Export data
docker compose exec postgres pg_dump -U ecommerce ecommerce > backup.sql

# Import data
cat backup.sql | docker compose exec -T postgres psql -U ecommerce ecommerce

# Connect with external tool (e.g., DBeaver)
# Host: localhost
# Port: 5432
# Database: ecommerce
# User: ecommerce
# Password: ecommerce_secret
```

## Getting Help

- **Makefile commands**: `make help`
- **Docker guide**: See `DOCKER.md`
- **Kubernetes guide**: See `k8s/README.md`
- **Full summary**: See `DOCKER_SUMMARY.md`

## Next Steps

1. Review and update `.env` file
2. Start development: `make dev`
3. Open API docs: http://localhost:3000/api
4. Run tests: `make test`
5. Start coding!
