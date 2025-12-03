/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Logger } from '@nestjs/common';

export interface RetryOptions {
  maxAttempts: number;
  delayMs: number;
  backoffMultiplier?: number;
  maxDelayMs?: number;
  retryableErrors?: Array<new (...args: unknown[]) => Error>;
  onRetry?: (attempt: number, error: Error) => void;
}

const DEFAULT_OPTIONS: RetryOptions = {
  maxAttempts: 3,
  delayMs: 1000,
  backoffMultiplier: 2,
  maxDelayMs: 30000,
};

/**
 * Retry utility with exponential backoff
 */
export async function withRetry<T>(
  operation: () => Promise<T>,
  options: Partial<RetryOptions> = {},
): Promise<T> {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  const logger = new Logger('Retry');
  let lastError: Error | undefined;
  let currentDelay = opts.delayMs;

  for (let attempt = 1; attempt <= opts.maxAttempts; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error as Error;

      // Check if error is retryable
      if (opts.retryableErrors && opts.retryableErrors.length > 0) {
        const isRetryable = opts.retryableErrors.some(
          (ErrorType) => error instanceof ErrorType,
        );
        if (!isRetryable) {
          throw error;
        }
      }

      if (attempt === opts.maxAttempts) {
        break;
      }

      logger.warn(
        `Attempt ${attempt}/${opts.maxAttempts} failed: ${lastError.message}. Retrying in ${currentDelay}ms...`,
      );

      opts.onRetry?.(attempt, lastError);

      await sleep(currentDelay);

      // Calculate next delay with backoff
      if (opts.backoffMultiplier) {
        currentDelay = Math.min(
          currentDelay * opts.backoffMultiplier,
          opts.maxDelayMs || Infinity,
        );
      }
    }
  }

  throw lastError ?? new Error('All retry attempts failed');
}

/**
 * Decorator factory for retry logic
 */
export function Retry(options: Partial<RetryOptions> = {}): MethodDecorator {
  return (
    _target: object,
    _propertyKey: string | symbol,
    descriptor: PropertyDescriptor,
  ) => {
    const originalMethod = descriptor.value;

    descriptor.value = async function (...args: unknown[]) {
      return withRetry(() => originalMethod.apply(this, args), options);
    };

    return descriptor;
  };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Retryable error types
 */
export class TransientError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'TransientError';
  }
}

export class NetworkError extends TransientError {
  constructor(message: string) {
    super(message);
    this.name = 'NetworkError';
  }
}

export class TimeoutError extends TransientError {
  constructor(message: string) {
    super(message);
    this.name = 'TimeoutError';
  }
}

export class ServiceUnavailableError extends TransientError {
  constructor(message: string) {
    super(message);
    this.name = 'ServiceUnavailableError';
  }
}
