# =============================================================================
# Multi-stage Dockerfile for NestJS Ecommerce Microservice
# Optimized for production with pnpm, security hardening, and minimal image size
# =============================================================================

# -----------------------------------------------------------------------------
# Stage 1: Base - Setup pnpm and Node.js environment
# -----------------------------------------------------------------------------
FROM node:22-alpine AS base

# Enable corepack for pnpm support
RUN corepack enable && corepack prepare pnpm@latest --activate

# Install security updates and required packages
RUN apk update && \
    apk upgrade && \
    apk add --no-cache dumb-init wget && \
    rm -rf /var/cache/apk/*

WORKDIR /app

# -----------------------------------------------------------------------------
# Stage 2: Dependencies - Install all dependencies
# -----------------------------------------------------------------------------
FROM base AS deps

# Copy package files for dependency installation
COPY package.json pnpm-lock.yaml ./

# Fetch dependencies into virtual store (better layer caching)
RUN pnpm fetch

# Install all dependencies (including dev dependencies for building)
RUN pnpm install --frozen-lockfile --offline

# -----------------------------------------------------------------------------
# Stage 3: Builder - Build the application
# -----------------------------------------------------------------------------
FROM base AS builder

# Copy dependencies from deps stage
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/package.json ./package.json

# Copy source code and configuration files
COPY tsconfig*.json ./
COPY nest-cli.json ./
COPY src ./src

# Build the application
RUN pnpm build

# Remove dev dependencies and keep only production dependencies
RUN pnpm prune --prod

# -----------------------------------------------------------------------------
# Stage 4: Production - Final minimal production image
# -----------------------------------------------------------------------------
FROM node:22-alpine AS production

# Add OCI labels for container metadata
LABEL org.opencontainers.image.title="Ecommerce Microservice"
LABEL org.opencontainers.image.description="Domain-driven, event-sourced ecommerce API built with NestJS"
LABEL org.opencontainers.image.vendor="VazTechs"
LABEL org.opencontainers.image.source="https://github.com/VazTechs/Ecommerce"

# Install only runtime dependencies and security updates
RUN apk update && \
    apk upgrade && \
    apk add --no-cache dumb-init wget && \
    rm -rf /var/cache/apk/*

# Create non-root user and group for security
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nestjs

WORKDIR /app

# Copy production dependencies and built application with proper ownership
COPY --from=builder --chown=nestjs:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=nestjs:nodejs /app/dist ./dist
COPY --from=builder --chown=nestjs:nodejs /app/package.json ./package.json

# Set environment variables
ENV NODE_ENV=production \
    PORT=3000 \
    NODE_OPTIONS="--max-old-space-size=512"

# Switch to non-root user
USER nestjs

# Expose application port
EXPOSE 3000

# Health check using the /health endpoint
HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || exit 1

# Use dumb-init to handle signals properly (PID 1 problem)
ENTRYPOINT ["/usr/bin/dumb-init", "--"]

# Start the application
CMD ["node", "dist/main.js"]

# -----------------------------------------------------------------------------
# Stage 5: Development - Hot-reload development environment
# -----------------------------------------------------------------------------
FROM base AS development

# Install all dependencies including dev dependencies
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/package.json ./package.json

# Copy configuration files
COPY tsconfig*.json ./
COPY nest-cli.json ./

# Development doesn't need to copy source (mounted as volume)
# Set development environment
ENV NODE_ENV=development

# Expose application and debug ports
EXPOSE 3000 9229

# Start in development mode with hot reload
CMD ["pnpm", "start:dev"]
