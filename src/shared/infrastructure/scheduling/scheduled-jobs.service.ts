import {
  Injectable,
  Logger,
  OnModuleInit,
  OnModuleDestroy,
} from '@nestjs/common';

export interface ScheduledJob {
  name: string;
  cronExpression?: string;
  intervalMs?: number;
  handler: () => Promise<void>;
  enabled: boolean;
  lastRun?: Date;
  lastResult?: 'success' | 'failure';
  lastError?: string;
  runCount: number;
}

/**
 * Simple in-memory job scheduler for background tasks.
 * In production, use a proper job queue like BullMQ or Agenda.
 */
@Injectable()
export class ScheduledJobsService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(ScheduledJobsService.name);
  private readonly jobs: Map<string, ScheduledJob> = new Map();
  private readonly intervals: Map<string, NodeJS.Timeout> = new Map();
  private isRunning = false;

  onModuleInit(): void {
    this.isRunning = true;
    this.startAllJobs();
  }

  onModuleDestroy(): void {
    this.isRunning = false;
    this.stopAllJobs();
  }

  registerJob(
    name: string,
    handler: () => Promise<void>,
    options: { intervalMs?: number; enabled?: boolean } = {},
  ): void {
    const job: ScheduledJob = {
      name,
      intervalMs: options.intervalMs || 60000, // Default: 1 minute
      handler,
      enabled: options.enabled ?? true,
      runCount: 0,
    };

    this.jobs.set(name, job);

    if (this.isRunning && job.enabled) {
      this.startJob(name);
    }
  }

  private startJob(name: string): void {
    const job = this.jobs.get(name);
    if (!job || !job.enabled || !job.intervalMs) return;

    const interval = setInterval(() => {
      void this.executeJob(name);
    }, job.intervalMs);

    this.intervals.set(name, interval);
    this.logger.log(
      `Scheduled job started: ${name} (every ${job.intervalMs}ms)`,
    );
  }

  private async executeJob(name: string): Promise<void> {
    const job = this.jobs.get(name);
    if (!job || !job.enabled) return;

    const startTime = Date.now();
    job.lastRun = new Date();
    job.runCount++;

    try {
      this.logger.debug(`Executing scheduled job: ${name}`);
      await job.handler();
      job.lastResult = 'success';
      job.lastError = undefined;
      this.logger.debug(`Job ${name} completed in ${Date.now() - startTime}ms`);
    } catch (error) {
      job.lastResult = 'failure';
      job.lastError = error instanceof Error ? error.message : String(error);
      this.logger.error(`Job ${name} failed: ${job.lastError}`);
    }
  }

  async runJobNow(name: string): Promise<void> {
    await this.executeJob(name);
  }

  private startAllJobs(): void {
    for (const [name, job] of this.jobs) {
      if (job.enabled) {
        this.startJob(name);
      }
    }
  }

  private stopAllJobs(): void {
    for (const [name, interval] of this.intervals) {
      clearInterval(interval);
      this.logger.log(`Scheduled job stopped: ${name}`);
    }
    this.intervals.clear();
  }

  enableJob(name: string): void {
    const job = this.jobs.get(name);
    if (job) {
      job.enabled = true;
      if (this.isRunning && !this.intervals.has(name)) {
        this.startJob(name);
      }
    }
  }

  disableJob(name: string): void {
    const job = this.jobs.get(name);
    if (job) {
      job.enabled = false;
      const interval = this.intervals.get(name);
      if (interval) {
        clearInterval(interval);
        this.intervals.delete(name);
      }
    }
  }

  getJobStatus(name: string): ScheduledJob | undefined {
    return this.jobs.get(name);
  }

  getAllJobStatuses(): ScheduledJob[] {
    return Array.from(this.jobs.values());
  }
}
