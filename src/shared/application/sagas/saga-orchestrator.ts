import { Injectable, Logger } from '@nestjs/common';
import { Saga, SagaResult, SagaStatus } from './saga';

export interface SagaExecution {
  sagaId: string;
  sagaType: string;
  status: SagaStatus;
  startedAt: Date;
  completedAt?: Date;
  error?: string;
}

/**
 * Orchestrator for managing saga execution and tracking.
 */
@Injectable()
export class SagaOrchestrator {
  private readonly logger = new Logger(SagaOrchestrator.name);
  private readonly executions: Map<string, SagaExecution> = new Map();

  async run<TContext>(
    saga: Saga<TContext>,
    context: TContext,
  ): Promise<SagaResult<TContext>> {
    const sagaType = saga.constructor.name;
    this.logger.log(`Starting saga: ${sagaType}`);

    const result = await saga.execute(context);

    // Track execution
    this.executions.set(result.sagaId, {
      sagaId: result.sagaId,
      sagaType,
      status: result.status,
      startedAt: result.startedAt,
      completedAt: result.completedAt,
      error: result.error?.message,
    });

    if (result.status === SagaStatus.COMPLETED) {
      this.logger.log(`Saga ${sagaType} completed in ${result.duration}ms`);
    } else {
      this.logger.warn(`Saga ${sagaType} ended with status: ${result.status}`);
    }

    return result;
  }

  getExecution(sagaId: string): SagaExecution | undefined {
    return this.executions.get(sagaId);
  }

  getExecutionsByStatus(status: SagaStatus): SagaExecution[] {
    return Array.from(this.executions.values()).filter(
      (e) => e.status === status,
    );
  }

  getRecentExecutions(limit: number = 100): SagaExecution[] {
    return Array.from(this.executions.values())
      .sort((a, b) => b.startedAt.getTime() - a.startedAt.getTime())
      .slice(0, limit);
  }

  clearOldExecutions(olderThanMs: number = 24 * 60 * 60 * 1000): number {
    const threshold = Date.now() - olderThanMs;
    let cleared = 0;

    for (const [sagaId, execution] of this.executions) {
      if (execution.startedAt.getTime() < threshold) {
        this.executions.delete(sagaId);
        cleared++;
      }
    }

    return cleared;
  }
}
