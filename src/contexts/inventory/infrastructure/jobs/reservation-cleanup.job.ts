import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ScheduledJobsService } from '../../../../shared/infrastructure/scheduling';
import { StockItemRepository } from '../../domain/repositories';

/**
 * Scheduled job to release expired inventory reservations.
 * Runs every 5 minutes to clean up reservations that have not been confirmed.
 */
@Injectable()
export class ReservationCleanupJob implements OnModuleInit {
  private readonly logger = new Logger(ReservationCleanupJob.name);
  private static readonly JOB_NAME = 'reservation-cleanup';
  private static readonly INTERVAL_MS = 5 * 60 * 1000; // 5 minutes

  constructor(
    private readonly scheduledJobs: ScheduledJobsService,
    private readonly stockItemRepository: StockItemRepository,
  ) {}

  onModuleInit(): void {
    this.scheduledJobs.registerJob(
      ReservationCleanupJob.JOB_NAME,
      () => this.execute(),
      { intervalMs: ReservationCleanupJob.INTERVAL_MS },
    );
  }

  async execute(): Promise<void> {
    this.logger.log('Starting reservation cleanup');

    try {
      // Find all stock items with expired reservations
      const stockItems =
        await this.stockItemRepository.findWithExpiredReservations();
      let releasedCount = 0;

      for (const stockItem of stockItems) {
        const expiredCount = stockItem.releaseExpiredReservations();
        if (expiredCount > 0) {
          await this.stockItemRepository.save(stockItem);
          releasedCount += expiredCount;
        }
      }

      this.logger.log(
        `Reservation cleanup completed: ${releasedCount} reservations released from ${stockItems.length} items`,
      );
    } catch (error) {
      this.logger.error(`Reservation cleanup failed: ${error}`);
      throw error;
    }
  }
}
