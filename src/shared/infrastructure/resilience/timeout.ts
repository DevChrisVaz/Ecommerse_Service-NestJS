/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { TimeoutError } from './retry';

/**
 * Wrap an operation with a timeout
 */
export async function withTimeout<T>(
  operation: () => Promise<T>,
  timeoutMs: number,
  errorMessage?: string,
): Promise<T> {
  const timeoutPromise = new Promise<never>((_, reject) => {
    const timer = setTimeout(() => {
      reject(
        new TimeoutError(
          errorMessage || `Operation timed out after ${timeoutMs}ms`,
        ),
      );
    }, timeoutMs);

    // Prevent timer from keeping Node process alive
    if (timer.unref) {
      timer.unref();
    }
  });

  return Promise.race([operation(), timeoutPromise]);
}

/**
 * Decorator factory for timeout
 */
export function Timeout(
  timeoutMs: number,
  errorMessage?: string,
): MethodDecorator {
  return (
    _target: object,
    _propertyKey: string | symbol,
    descriptor: PropertyDescriptor,
  ) => {
    const originalMethod = descriptor.value;

    descriptor.value = async function (...args: unknown[]) {
      return withTimeout(
        () => originalMethod.apply(this, args),
        timeoutMs,
        errorMessage,
      );
    };

    return descriptor;
  };
}

/**
 * Combine timeout with fallback value
 */
export async function withTimeoutFallback<T>(
  operation: () => Promise<T>,
  timeoutMs: number,
  fallback: T,
): Promise<T> {
  try {
    return await withTimeout(operation, timeoutMs);
  } catch (error) {
    if (error instanceof TimeoutError) {
      return fallback;
    }
    throw error;
  }
}
