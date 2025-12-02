import { Controller, Get } from '@nestjs/common';
import {
  HealthCheck,
  HealthCheckService,
  TypeOrmHealthIndicator,
  HealthCheckResult,
  HealthIndicatorResult,
} from '@nestjs/terminus';
import { RedisCacheService } from '../../cache/redis-cache.service';

/**
 * Health check endpoints for Kubernetes probes.
 */
@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly db: TypeOrmHealthIndicator,
    private readonly redis: RedisCacheService,
  ) {}

  /**
   * Liveness probe - checks if the application is running.
   * Kubernetes uses this to know when to restart the container.
   */
  @Get('live')
  async liveness(): Promise<{ status: string }> {
    return { status: 'ok' };
  }

  /**
   * Readiness probe - checks if the application can handle traffic.
   * Kubernetes uses this to know when to add the pod to the load balancer.
   */
  @Get('ready')
  @HealthCheck()
  async readiness(): Promise<HealthCheckResult> {
    return this.health.check([
      () => this.db.pingCheck('database'),
      () => this.checkRedis(),
    ]);
  }

  /**
   * Startup probe - checks if the application has started.
   * Kubernetes uses this to know when the container is ready to start probes.
   */
  @Get('startup')
  @HealthCheck()
  async startup(): Promise<HealthCheckResult> {
    return this.health.check([() => this.db.pingCheck('database')]);
  }

  /**
   * Detailed health check for monitoring.
   */
  @Get()
  @HealthCheck()
  async check(): Promise<HealthCheckResult> {
    return this.health.check([
      () => this.db.pingCheck('database'),
      () => this.checkRedis(),
    ]);
  }

  private async checkRedis(): Promise<HealthIndicatorResult> {
    const isHealthy = this.redis.isConnected();
    const result: HealthIndicatorResult = {
      redis: {
        status: isHealthy ? 'up' : 'down',
      },
    };

    if (!isHealthy) {
      throw new Error('Redis health check failed');
    }

    return result;
  }
}
