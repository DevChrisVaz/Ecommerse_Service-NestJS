/**
 * Represents a single step in a saga with execute and compensate actions.
 */
export interface SagaStep<TContext> {
  name: string;
  execute(context: TContext): Promise<void>;
  compensate(context: TContext): Promise<void>;
}

/**
 * Result of a saga step execution
 */
export interface SagaStepResult {
  stepName: string;
  success: boolean;
  error?: Error;
  duration: number;
}

/**
 * Builder for creating saga steps
 */
export class SagaStepBuilder<TContext> {
  private stepName: string = '';
  private executeAction?: (context: TContext) => Promise<void>;
  private compensateAction?: (context: TContext) => Promise<void>;

  name(name: string): this {
    this.stepName = name;
    return this;
  }

  onExecute(action: (context: TContext) => Promise<void>): this {
    this.executeAction = action;
    return this;
  }

  onCompensate(action: (context: TContext) => Promise<void>): this {
    this.compensateAction = action;
    return this;
  }

  build(): SagaStep<TContext> {
    if (!this.stepName) {
      throw new Error('Step name is required');
    }
    if (!this.executeAction) {
      throw new Error('Execute action is required');
    }
    if (!this.compensateAction) {
      throw new Error('Compensate action is required');
    }

    const executeAction = this.executeAction;
    const compensateAction = this.compensateAction;
    const name = this.stepName;

    return {
      name,
      execute: executeAction,
      compensate: compensateAction,
    };
  }
}

export function createStep<TContext>(): SagaStepBuilder<TContext> {
  return new SagaStepBuilder<TContext>();
}
