import { Controller, Get, Res } from '@nestjs/common';
import type { Response } from 'express';
import { MetricsService } from './metrics.service';

/**
 * Prometheus metrics endpoint controller.
 * Exposes /metrics endpoint for Prometheus scraping.
 */
@Controller('metrics')
export class MetricsController {
  constructor(private readonly metricsService: MetricsService) {}

  /**
   * GET /metrics
   * Returns all metrics in Prometheus text format.
   */
  @Get()
  async getMetrics(@Res() response: Response): Promise<void> {
    const metrics = await this.metricsService.getMetrics();
    response
      .set('Content-Type', this.metricsService.getContentType())
      .send(metrics);
  }
}
