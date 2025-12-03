import { Logger } from '@nestjs/common';
import { SagaStep, SagaStepResult } from './saga-step';

export enum SagaStatus {
  PENDING = 'PENDING',
  RUNNING = 'RUNNING',
  COMPLETED = 'COMPLETED',
  COMPENSATING = 'COMPENSATING',
  COMPENSATED = 'COMPENSATED',
  FAILED = 'FAILED',
}

export interface SagaResult<TContext> {
  sagaId: string;
  status: SagaStatus;
  context: TContext;
  stepResults: SagaStepResult[];
  completedSteps: string[];
  failedStep?: string;
  error?: Error;
  startedAt: Date;
  completedAt?: Date;
  duration: number;
}

export interface SagaOptions {
  maxRetries?: number;
  retryDelayMs?: number;
  timeout?: number;
}

const DEFAULT_OPTIONS: SagaOptions = {
  maxRetries: 0,
  retryDelayMs: 1000,
  timeout: 60000,
};

/**
 * Base class for implementing the Saga pattern.
 * Provides transaction management with compensating actions.
 */
export abstract class Saga<TContext> {
  protected readonly logger: Logger;
  protected readonly steps: SagaStep<TContext>[] = [];
  protected readonly options: SagaOptions;
  private sagaId: string = '';

  constructor(name: string, options: SagaOptions = {}) {
    this.logger = new Logger(name);
    this.options = { ...DEFAULT_OPTIONS, ...options };
  }

  protected addStep(step: SagaStep<TContext>): void {
    this.steps.push(step);
  }

  async execute(context: TContext): Promise<SagaResult<TContext>> {
    this.sagaId = this.generateSagaId();
    const startedAt = new Date();
    const stepResults: SagaStepResult[] = [];
    const completedSteps: string[] = [];
    let status = SagaStatus.RUNNING;
    let failedStep: string | undefined;
    let error: Error | undefined;

    this.logger.log(`Saga ${this.sagaId} started`);

    try {
      // Execute each step in order
      for (const step of this.steps) {
        const stepStart = Date.now();

        try {
          this.logger.debug(`Executing step: ${step.name}`);
          await step.execute(context);

          stepResults.push({
            stepName: step.name,
            success: true,
            duration: Date.now() - stepStart,
          });
          completedSteps.push(step.name);
        } catch (stepError) {
          this.logger.error(
            `Step ${step.name} failed: ${stepError instanceof Error ? stepError.message : stepError}`,
          );

          stepResults.push({
            stepName: step.name,
            success: false,
            error: stepError as Error,
            duration: Date.now() - stepStart,
          });

          failedStep = step.name;
          error = stepError as Error;

          // Trigger compensation
          status = SagaStatus.COMPENSATING;
          await this.compensate(context, completedSteps, stepResults);
          status = SagaStatus.COMPENSATED;

          break;
        }
      }

      if (!failedStep) {
        status = SagaStatus.COMPLETED;
        this.logger.log(`Saga ${this.sagaId} completed successfully`);
      }
    } catch (compensationError) {
      status = SagaStatus.FAILED;
      this.logger.error(
        `Saga ${this.sagaId} failed during compensation: ${compensationError}`,
      );
      error = compensationError as Error;
    }

    const completedAt = new Date();

    return {
      sagaId: this.sagaId,
      status,
      context,
      stepResults,
      completedSteps,
      failedStep,
      error,
      startedAt,
      completedAt,
      duration: completedAt.getTime() - startedAt.getTime(),
    };
  }

  private async compensate(
    context: TContext,
    completedSteps: string[],
    stepResults: SagaStepResult[],
  ): Promise<void> {
    this.logger.log(`Starting compensation for ${completedSteps.length} steps`);

    // Compensate in reverse order
    const stepsToCompensate = [...this.steps]
      .filter((s) => completedSteps.includes(s.name))
      .reverse();

    for (const step of stepsToCompensate) {
      const stepStart = Date.now();

      try {
        this.logger.debug(`Compensating step: ${step.name}`);
        await step.compensate(context);

        stepResults.push({
          stepName: `${step.name} (compensate)`,
          success: true,
          duration: Date.now() - stepStart,
        });
      } catch (compensateError) {
        this.logger.error(
          `Compensation for ${step.name} failed: ${compensateError}`,
        );

        stepResults.push({
          stepName: `${step.name} (compensate)`,
          success: false,
          error: compensateError as Error,
          duration: Date.now() - stepStart,
        });

        // Continue compensating other steps even if one fails
      }
    }
  }

  private generateSagaId(): string {
    return `saga_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
  }

  getSagaId(): string {
    return this.sagaId;
  }
}
