# =============================================================================
# Makefile for Docker-based Ecommerce Microservice
# =============================================================================
# This Makefile provides convenient shortcuts for common Docker operations
# Usage: make <target>
# =============================================================================

.PHONY: help dev prod up down build rebuild logs shell clean test lint format

# Default target
.DEFAULT_GOAL := help

# Colors for output
CYAN := \033[0;36m
GREEN := \033[0;32m
YELLOW := \033[0;33m
RED := \033[0;31m
RESET := \033[0m

# =============================================================================
# Help
# =============================================================================
help: ## Show this help message
	@echo "$(CYAN)Ecommerce Microservice - Docker Commands$(RESET)"
	@echo ""
	@echo "$(GREEN)Usage:$(RESET) make [target]"
	@echo ""
	@echo "$(YELLOW)Available targets:$(RESET)"
	@awk 'BEGIN {FS = ":.*##"; printf ""} /^[a-zA-Z_-]+:.*?##/ { printf "  $(CYAN)%-15s$(RESET) %s\n", $$1, $$2 }' $(MAKEFILE_LIST)

# =============================================================================
# Development
# =============================================================================
dev: ## Start development environment with hot reload
	@echo "$(GREEN)Starting development environment...$(RESET)"
	docker compose -f docker-compose.yml -f docker-compose.dev.yml up

dev-d: ## Start development environment in detached mode
	@echo "$(GREEN)Starting development environment (detached)...$(RESET)"
	docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d

dev-build: ## Build and start development environment
	@echo "$(GREEN)Building and starting development environment...$(RESET)"
	docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build

dev-down: ## Stop development environment
	@echo "$(YELLOW)Stopping development environment...$(RESET)"
	docker compose -f docker-compose.yml -f docker-compose.dev.yml down

# =============================================================================
# Production
# =============================================================================
prod: ## Start production environment
	@echo "$(GREEN)Starting production environment...$(RESET)"
	docker compose up -d

prod-build: ## Build and start production environment
	@echo "$(GREEN)Building and starting production environment...$(RESET)"
	docker compose up --build -d

prod-down: ## Stop production environment
	@echo "$(YELLOW)Stopping production environment...$(RESET)"
	docker compose down

# =============================================================================
# Common Operations
# =============================================================================
up: dev-d ## Alias for dev-d (start development in background)

down: dev-down ## Stop all services

build: ## Build all images
	@echo "$(GREEN)Building images...$(RESET)"
	docker compose build

rebuild: ## Rebuild all images without cache
	@echo "$(GREEN)Rebuilding images without cache...$(RESET)"
	docker compose build --no-cache

restart: ## Restart all services
	@echo "$(YELLOW)Restarting services...$(RESET)"
	docker compose restart

# =============================================================================
# Logs & Monitoring
# =============================================================================
logs: ## Show logs for all services
	docker compose logs -f

logs-app: ## Show logs for application service
	docker compose logs -f app

logs-db: ## Show logs for PostgreSQL service
	docker compose logs -f postgres

logs-redis: ## Show logs for Redis service
	docker compose logs -f redis

ps: ## Show running containers
	docker compose ps

stats: ## Show container resource usage
	docker stats

# =============================================================================
# Shell Access
# =============================================================================
shell: ## Open shell in application container
	docker compose exec app sh

shell-db: ## Open PostgreSQL shell
	docker compose exec postgres psql -U ecommerce -d ecommerce

shell-redis: ## Open Redis CLI
	docker compose exec redis redis-cli

# =============================================================================
# Database Operations
# =============================================================================
db-migrate: ## Run database migrations
	docker compose exec app pnpm migration:run

db-seed: ## Seed database with initial data
	docker compose exec app pnpm seed

db-reset: ## Reset database (drop and recreate)
	@echo "$(RED)WARNING: This will delete all data!$(RESET)"
	@read -p "Are you sure? [y/N] " -n 1 -r; \
	if [[ $$REPLY =~ ^[Yy]$$ ]]; then \
		docker compose exec postgres psql -U postgres -c "DROP DATABASE IF EXISTS ecommerce;"; \
		docker compose exec postgres psql -U postgres -c "CREATE DATABASE ecommerce;"; \
		echo "$(GREEN)Database reset complete$(RESET)"; \
	fi

db-backup: ## Backup PostgreSQL database
	@echo "$(GREEN)Backing up database...$(RESET)"
	@mkdir -p backups
	docker compose exec -T postgres pg_dump -U ecommerce ecommerce > backups/backup-$$(date +%Y%m%d-%H%M%S).sql
	@echo "$(GREEN)Backup created in backups/ directory$(RESET)"

db-restore: ## Restore PostgreSQL database from latest backup
	@echo "$(YELLOW)Restoring database from latest backup...$(RESET)"
	@LATEST=$$(ls -t backups/*.sql | head -1); \
	if [ -z "$$LATEST" ]; then \
		echo "$(RED)No backup files found$(RESET)"; \
		exit 1; \
	fi; \
	echo "Restoring from $$LATEST"; \
	docker compose exec -T postgres psql -U ecommerce ecommerce < $$LATEST; \
	echo "$(GREEN)Database restored$(RESET)"

# =============================================================================
# Testing
# =============================================================================
test: ## Run all tests
	docker compose exec app pnpm test

test-watch: ## Run tests in watch mode
	docker compose exec app pnpm test:watch

test-cov: ## Run tests with coverage
	docker compose exec app pnpm test:cov

test-e2e: ## Run end-to-end tests
	docker compose exec app pnpm test:e2e

# =============================================================================
# Code Quality
# =============================================================================
lint: ## Run linter
	docker compose exec app pnpm lint

format: ## Format code
	docker compose exec app pnpm format

# =============================================================================
# Cleanup
# =============================================================================
clean: ## Remove all containers, volumes, and networks
	@echo "$(RED)Removing all containers, volumes, and networks...$(RESET)"
	docker compose down -v
	docker compose -f docker-compose.yml -f docker-compose.dev.yml down -v

clean-all: clean ## Remove everything including images
	@echo "$(RED)Removing all images...$(RESET)"
	docker rmi ecommerce-api:latest ecommerce-api:dev 2>/dev/null || true
	@echo "$(GREEN)Cleanup complete$(RESET)"

prune: ## Remove unused Docker resources
	@echo "$(YELLOW)Pruning unused Docker resources...$(RESET)"
	docker system prune -af --volumes
	@echo "$(GREEN)Prune complete$(RESET)"

# =============================================================================
# Health & Status
# =============================================================================
health: ## Check health of all services
	@echo "$(CYAN)Checking service health...$(RESET)"
	@curl -f http://localhost:3000/health || echo "$(RED)API is not healthy$(RESET)"

status: ## Show detailed status of all services
	@echo "$(CYAN)=== Service Status ===$(RESET)"
	@docker compose ps
	@echo ""
	@echo "$(CYAN)=== Container Resources ===$(RESET)"
	@docker stats --no-stream
	@echo ""
	@echo "$(CYAN)=== Volumes ===$(RESET)"
	@docker volume ls | grep ecommerce

# =============================================================================
# Setup
# =============================================================================
setup: ## Initial setup (copy .env and start services)
	@if [ ! -f .env ]; then \
		echo "$(GREEN)Copying .env.example to .env...$(RESET)"; \
		cp .env.example .env; \
		echo "$(YELLOW)Please update .env with your configuration$(RESET)"; \
	else \
		echo "$(YELLOW).env already exists$(RESET)"; \
	fi
	@echo "$(GREEN)Starting development environment...$(RESET)"
	$(MAKE) dev-build

# =============================================================================
# Documentation
# =============================================================================
docs: ## Open API documentation (Swagger)
	@echo "$(GREEN)Opening API documentation...$(RESET)"
	@open http://localhost:3000/api || xdg-open http://localhost:3000/api || echo "Visit http://localhost:3000/api"

pgadmin: ## Open pgAdmin
	@echo "$(GREEN)Opening pgAdmin...$(RESET)"
	@open http://localhost:5050 || xdg-open http://localhost:5050 || echo "Visit http://localhost:5050"

redis-ui: ## Open Redis Commander
	@echo "$(GREEN)Opening Redis Commander...$(RESET)"
	@open http://localhost:8081 || xdg-open http://localhost:8081 || echo "Visit http://localhost:8081"

mail-ui: ## Open Maildev
	@echo "$(GREEN)Opening Maildev...$(RESET)"
	@open http://localhost:1080 || xdg-open http://localhost:1080 || echo "Visit http://localhost:1080"

# =============================================================================
# CI/CD Helpers
# =============================================================================
ci-build: ## Build for CI/CD
	docker build --target production -t ecommerce-api:latest .

ci-test: ## Run tests in CI/CD
	docker compose -f docker-compose.yml run --rm app pnpm test

ci-lint: ## Run linter in CI/CD
	docker compose -f docker-compose.yml run --rm app pnpm lint

# =============================================================================
# Version & Info
# =============================================================================
version: ## Show Docker and Docker Compose versions
	@echo "$(CYAN)Docker Version:$(RESET)"
	@docker --version
	@echo "$(CYAN)Docker Compose Version:$(RESET)"
	@docker compose version
