#!/bin/bash
# =============================================================================
# Docker Setup Script for Ecommerce Microservice
# =============================================================================
# This script helps set up the Docker environment for development
# Usage: ./scripts/docker-setup.sh
# =============================================================================

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Functions
print_header() {
    echo ""
    echo -e "${CYAN}============================================${NC}"
    echo -e "${CYAN}$1${NC}"
    echo -e "${CYAN}============================================${NC}"
    echo ""
}

print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ $1${NC}"
}

# Check if Docker is installed
check_docker() {
    print_header "Checking Docker Installation"

    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed"
        print_info "Please install Docker from: https://docs.docker.com/get-docker/"
        exit 1
    fi

    print_success "Docker is installed: $(docker --version)"

    if ! command -v docker compose &> /dev/null; then
        print_error "Docker Compose is not installed"
        print_info "Please install Docker Compose from: https://docs.docker.com/compose/install/"
        exit 1
    fi

    print_success "Docker Compose is installed: $(docker compose version)"

    # Check if Docker daemon is running
    if ! docker info &> /dev/null; then
        print_error "Docker daemon is not running"
        print_info "Please start Docker Desktop or Docker daemon"
        exit 1
    fi

    print_success "Docker daemon is running"
}

# Setup environment file
setup_env() {
    print_header "Setting up Environment Variables"

    if [ -f .env ]; then
        print_warning ".env file already exists"
        read -p "Do you want to overwrite it? (y/N): " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            print_info "Keeping existing .env file"
            return
        fi
    fi

    cp .env.example .env
    print_success "Created .env file from .env.example"
    print_info "Please review and update .env file with your configuration"

    # Ask if user wants to edit .env now
    read -p "Do you want to edit .env now? (y/N): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        ${EDITOR:-nano} .env
    fi
}

# Clean up old containers and volumes
cleanup() {
    print_header "Cleaning up old containers and volumes"

    read -p "Do you want to remove existing containers and volumes? (y/N): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        print_info "Stopping and removing containers..."
        docker compose down -v 2>/dev/null || true
        docker compose -f docker-compose.yml -f docker-compose.dev.yml down -v 2>/dev/null || true

        print_info "Removing images..."
        docker rmi ecommerce-api:latest ecommerce-api:dev 2>/dev/null || true

        print_success "Cleanup complete"
    else
        print_info "Skipping cleanup"
    fi
}

# Build Docker images
build_images() {
    print_header "Building Docker Images"

    print_info "Building development image..."
    docker compose -f docker-compose.yml -f docker-compose.dev.yml build

    print_success "Docker images built successfully"
}

# Start services
start_services() {
    print_header "Starting Services"

    print_info "Starting development environment..."
    docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d

    print_success "Services started successfully"
}

# Wait for services to be healthy
wait_for_services() {
    print_header "Waiting for Services to be Healthy"

    print_info "Waiting for PostgreSQL..."
    timeout=60
    counter=0
    until docker compose exec -T postgres pg_isready -U ecommerce &> /dev/null || [ $counter -eq $timeout ]; do
        sleep 1
        counter=$((counter + 1))
        printf "."
    done
    echo ""

    if [ $counter -eq $timeout ]; then
        print_error "PostgreSQL failed to start"
        exit 1
    fi
    print_success "PostgreSQL is ready"

    print_info "Waiting for Redis..."
    counter=0
    until docker compose exec -T redis redis-cli ping &> /dev/null || [ $counter -eq $timeout ]; do
        sleep 1
        counter=$((counter + 1))
        printf "."
    done
    echo ""

    if [ $counter -eq $timeout ]; then
        print_error "Redis failed to start"
        exit 1
    fi
    print_success "Redis is ready"

    print_info "Waiting for API..."
    counter=0
    until curl -f http://localhost:3000/health &> /dev/null || [ $counter -eq $timeout ]; do
        sleep 1
        counter=$((counter + 1))
        printf "."
    done
    echo ""

    if [ $counter -eq $timeout ]; then
        print_warning "API is taking longer than expected to start"
        print_info "Check logs with: docker compose logs -f app"
    else
        print_success "API is ready"
    fi
}

# Display access information
display_info() {
    print_header "Setup Complete!"

    echo -e "${GREEN}Services are running:${NC}"
    echo ""
    echo -e "  ${CYAN}API:${NC}                http://localhost:3000"
    echo -e "  ${CYAN}API Documentation:${NC}  http://localhost:3000/api"
    echo -e "  ${CYAN}Health Check:${NC}       http://localhost:3000/health"
    echo -e "  ${CYAN}pgAdmin:${NC}            http://localhost:5050"
    echo -e "  ${CYAN}Redis Commander:${NC}    http://localhost:8081"
    echo -e "  ${CYAN}Maildev:${NC}            http://localhost:1080"
    echo ""
    echo -e "${YELLOW}Useful Commands:${NC}"
    echo ""
    echo -e "  ${CYAN}View logs:${NC}          docker compose logs -f"
    echo -e "  ${CYAN}Stop services:${NC}      docker compose down"
    echo -e "  ${CYAN}Restart services:${NC}   docker compose restart"
    echo -e "  ${CYAN}Run tests:${NC}          docker compose exec app pnpm test"
    echo -e "  ${CYAN}Access shell:${NC}       docker compose exec app sh"
    echo ""
    echo -e "${YELLOW}Or use the Makefile:${NC}"
    echo ""
    echo -e "  ${CYAN}make help${NC}           Show all available commands"
    echo -e "  ${CYAN}make logs${NC}           View logs"
    echo -e "  ${CYAN}make test${NC}           Run tests"
    echo -e "  ${CYAN}make shell${NC}          Open shell in container"
    echo ""
}

# Main execution
main() {
    print_header "Ecommerce Microservice - Docker Setup"

    check_docker
    setup_env
    cleanup
    build_images
    start_services
    wait_for_services
    display_info

    print_success "Setup completed successfully!"
    echo ""
}

# Run main function
main
