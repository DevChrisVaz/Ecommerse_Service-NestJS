import { Injectable, Logger } from '@nestjs/common';

export enum CircuitState {
  CLOSED = 'CLOSED',
  OPEN = 'OPEN',
  HALF_OPEN = 'HALF_OPEN',
}

export interface CircuitBreakerOptions {
  failureThreshold: number;
  successThreshold: number;
  timeout: number; // Time in ms before attempting to close the circuit
  name?: string;
}

export interface CircuitBreakerMetrics {
  state: CircuitState;
  failures: number;
  successes: number;
  lastFailure?: Date;
  lastStateChange: Date;
  totalCalls: number;
  failedCalls: number;
}

const DEFAULT_OPTIONS: CircuitBreakerOptions = {
  failureThreshold: 5,
  successThreshold: 2,
  timeout: 30000, // 30 seconds
};

/**
 * Circuit Breaker pattern implementation for resilient external service calls.
 *
 * States:
 * - CLOSED: Normal operation, requests flow through
 * - OPEN: Requests fail immediately, circuit is "broken"
 * - HALF_OPEN: Limited requests allowed to test if service recovered
 */
@Injectable()
export class CircuitBreaker {
  private readonly logger = new Logger(CircuitBreaker.name);
  private state: CircuitState = CircuitState.CLOSED;
  private failures = 0;
  private successes = 0;
  private lastFailureTime?: Date;
  private lastStateChangeTime: Date = new Date();
  private totalCalls = 0;
  private failedCalls = 0;
  private readonly options: CircuitBreakerOptions;

  constructor(options: Partial<CircuitBreakerOptions> = {}) {
    this.options = { ...DEFAULT_OPTIONS, ...options };
  }

  async execute<T>(operation: () => Promise<T>): Promise<T> {
    this.totalCalls++;

    if (this.state === CircuitState.OPEN) {
      if (this.shouldAttemptReset()) {
        this.transitionTo(CircuitState.HALF_OPEN);
      } else {
        throw new CircuitOpenError(
          `Circuit breaker is open for ${this.options.name || 'unknown service'}`,
        );
      }
    }

    try {
      const result = await operation();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure(error);
      throw error;
    }
  }

  private onSuccess(): void {
    this.failures = 0;

    if (this.state === CircuitState.HALF_OPEN) {
      this.successes++;
      if (this.successes >= this.options.successThreshold) {
        this.transitionTo(CircuitState.CLOSED);
      }
    }
  }

  private onFailure(error: unknown): void {
    this.failures++;
    this.failedCalls++;
    this.lastFailureTime = new Date();

    this.logger.warn(
      `Circuit breaker failure: ${this.options.name || 'unknown'} - ${error instanceof Error ? error.message : String(error)}`,
    );

    if (this.state === CircuitState.HALF_OPEN) {
      this.transitionTo(CircuitState.OPEN);
    } else if (
      this.state === CircuitState.CLOSED &&
      this.failures >= this.options.failureThreshold
    ) {
      this.transitionTo(CircuitState.OPEN);
    }
  }

  private shouldAttemptReset(): boolean {
    if (!this.lastFailureTime) return true;
    const timeSinceLastFailure = Date.now() - this.lastFailureTime.getTime();
    return timeSinceLastFailure >= this.options.timeout;
  }

  private transitionTo(newState: CircuitState): void {
    if (this.state !== newState) {
      this.logger.log(
        `Circuit breaker ${this.options.name || 'unknown'}: ${this.state} -> ${newState}`,
      );
      this.state = newState;
      this.lastStateChangeTime = new Date();

      if (newState === CircuitState.HALF_OPEN) {
        this.successes = 0;
      } else if (newState === CircuitState.CLOSED) {
        this.failures = 0;
        this.successes = 0;
      }
    }
  }

  getState(): CircuitState {
    return this.state;
  }

  getMetrics(): CircuitBreakerMetrics {
    return {
      state: this.state,
      failures: this.failures,
      successes: this.successes,
      lastFailure: this.lastFailureTime,
      lastStateChange: this.lastStateChangeTime,
      totalCalls: this.totalCalls,
      failedCalls: this.failedCalls,
    };
  }

  reset(): void {
    this.state = CircuitState.CLOSED;
    this.failures = 0;
    this.successes = 0;
    this.lastFailureTime = undefined;
    this.lastStateChangeTime = new Date();
    this.totalCalls = 0;
    this.failedCalls = 0;
  }

  forceOpen(): void {
    this.transitionTo(CircuitState.OPEN);
    this.lastFailureTime = new Date();
  }

  forceClose(): void {
    this.transitionTo(CircuitState.CLOSED);
  }
}

export class CircuitOpenError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CircuitOpenError';
  }
}

/**
 * Factory for creating circuit breakers
 */
@Injectable()
export class CircuitBreakerFactory {
  private breakers: Map<string, CircuitBreaker> = new Map();

  create(
    name: string,
    options?: Partial<CircuitBreakerOptions>,
  ): CircuitBreaker {
    if (this.breakers.has(name)) {
      return this.breakers.get(name)!;
    }

    const breaker = new CircuitBreaker({ ...options, name });
    this.breakers.set(name, breaker);
    return breaker;
  }

  get(name: string): CircuitBreaker | undefined {
    return this.breakers.get(name);
  }

  getAllMetrics(): Record<string, CircuitBreakerMetrics> {
    const metrics: Record<string, CircuitBreakerMetrics> = {};
    for (const [name, breaker] of this.breakers) {
      metrics[name] = breaker.getMetrics();
    }
    return metrics;
  }

  resetAll(): void {
    for (const breaker of this.breakers.values()) {
      breaker.reset();
    }
  }
}
