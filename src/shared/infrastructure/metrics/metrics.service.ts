import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  Registry,
  Counter,
  Histogram,
  Gauge,
  collectDefaultMetrics,
} from 'prom-client';

/**
 * Prometheus metrics service for application monitoring.
 * Provides pre-configured metrics for HTTP requests, database operations,
 * cache operations, and custom business metrics.
 */
@Injectable()
export class MetricsService implements OnModuleInit {
  private readonly registry: Registry;

  // HTTP metrics
  readonly httpRequestsTotal: Counter;
  readonly httpRequestDuration: Histogram;
  readonly httpRequestsInFlight: Gauge;

  // Database metrics
  readonly dbQueriesTotal: Counter;
  readonly dbQueryDuration: Histogram;
  readonly dbConnectionPoolSize: Gauge;
  readonly dbConnectionPoolUsed: Gauge;

  // Cache metrics
  readonly cacheHitsTotal: Counter;
  readonly cacheMissesTotal: Counter;
  readonly cacheOperationDuration: Histogram;

  // Event metrics
  readonly eventsPublishedTotal: Counter;
  readonly eventsProcessedTotal: Counter;
  readonly eventsFailedTotal: Counter;

  // Business metrics
  readonly ordersCreatedTotal: Counter;
  readonly cartsCreatedTotal: Counter;
  readonly checkoutsTotal: Counter;
  readonly checkoutsSuccessTotal: Counter;
  readonly checkoutsFailedTotal: Counter;

  constructor(private readonly configService: ConfigService) {
    this.registry = new Registry();

    const appName = this.configService.get<string>('app.name', 'ecommerce');
    this.registry.setDefaultLabels({ app: appName });

    // HTTP metrics
    this.httpRequestsTotal = new Counter({
      name: 'http_requests_total',
      help: 'Total number of HTTP requests',
      labelNames: ['method', 'path', 'status'],
      registers: [this.registry],
    });

    this.httpRequestDuration = new Histogram({
      name: 'http_request_duration_seconds',
      help: 'HTTP request duration in seconds',
      labelNames: ['method', 'path', 'status'],
      buckets: [0.001, 0.005, 0.01, 0.05, 0.1, 0.5, 1, 2, 5],
      registers: [this.registry],
    });

    this.httpRequestsInFlight = new Gauge({
      name: 'http_requests_in_flight',
      help: 'Number of HTTP requests currently being processed',
      labelNames: ['method', 'path'],
      registers: [this.registry],
    });

    // Database metrics
    this.dbQueriesTotal = new Counter({
      name: 'db_queries_total',
      help: 'Total number of database queries',
      labelNames: ['operation', 'table', 'status'],
      registers: [this.registry],
    });

    this.dbQueryDuration = new Histogram({
      name: 'db_query_duration_seconds',
      help: 'Database query duration in seconds',
      labelNames: ['operation', 'table'],
      buckets: [0.001, 0.005, 0.01, 0.05, 0.1, 0.5, 1, 2],
      registers: [this.registry],
    });

    this.dbConnectionPoolSize = new Gauge({
      name: 'db_connection_pool_size',
      help: 'Size of the database connection pool',
      registers: [this.registry],
    });

    this.dbConnectionPoolUsed = new Gauge({
      name: 'db_connection_pool_used',
      help: 'Number of connections currently in use',
      registers: [this.registry],
    });

    // Cache metrics
    this.cacheHitsTotal = new Counter({
      name: 'cache_hits_total',
      help: 'Total number of cache hits',
      labelNames: ['cache'],
      registers: [this.registry],
    });

    this.cacheMissesTotal = new Counter({
      name: 'cache_misses_total',
      help: 'Total number of cache misses',
      labelNames: ['cache'],
      registers: [this.registry],
    });

    this.cacheOperationDuration = new Histogram({
      name: 'cache_operation_duration_seconds',
      help: 'Cache operation duration in seconds',
      labelNames: ['cache', 'operation'],
      buckets: [0.0001, 0.0005, 0.001, 0.005, 0.01, 0.05],
      registers: [this.registry],
    });

    // Event metrics
    this.eventsPublishedTotal = new Counter({
      name: 'events_published_total',
      help: 'Total number of domain events published',
      labelNames: ['event_type'],
      registers: [this.registry],
    });

    this.eventsProcessedTotal = new Counter({
      name: 'events_processed_total',
      help: 'Total number of domain events processed',
      labelNames: ['event_type', 'handler'],
      registers: [this.registry],
    });

    this.eventsFailedTotal = new Counter({
      name: 'events_failed_total',
      help: 'Total number of domain events that failed processing',
      labelNames: ['event_type', 'handler', 'error_type'],
      registers: [this.registry],
    });

    // Business metrics
    this.ordersCreatedTotal = new Counter({
      name: 'orders_created_total',
      help: 'Total number of orders created',
      labelNames: ['status'],
      registers: [this.registry],
    });

    this.cartsCreatedTotal = new Counter({
      name: 'carts_created_total',
      help: 'Total number of carts created',
      registers: [this.registry],
    });

    this.checkoutsTotal = new Counter({
      name: 'checkouts_total',
      help: 'Total number of checkout attempts',
      registers: [this.registry],
    });

    this.checkoutsSuccessTotal = new Counter({
      name: 'checkouts_success_total',
      help: 'Total number of successful checkouts',
      registers: [this.registry],
    });

    this.checkoutsFailedTotal = new Counter({
      name: 'checkouts_failed_total',
      help: 'Total number of failed checkouts',
      labelNames: ['reason'],
      registers: [this.registry],
    });
  }

  onModuleInit(): void {
    // Collect default Node.js metrics (memory, CPU, etc.)
    collectDefaultMetrics({ register: this.registry });
  }

  /**
   * Get all metrics in Prometheus text format.
   */
  async getMetrics(): Promise<string> {
    return this.registry.metrics();
  }

  /**
   * Get the content type for metrics response.
   */
  getContentType(): string {
    return this.registry.contentType;
  }

  /**
   * Get the metrics registry for custom metric registration.
   */
  getRegistry(): Registry {
    return this.registry;
  }

  /**
   * Helper to time an async operation and record to a histogram.
   */
  async timeAsync<T>(
    histogram: Histogram,
    labels: Record<string, string>,
    operation: () => Promise<T>,
  ): Promise<T> {
    const end = histogram.startTimer(labels);
    try {
      const result = await operation();
      end();
      return result;
    } catch (error) {
      end();
      throw error;
    }
  }
}
