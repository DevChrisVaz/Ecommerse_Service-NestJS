/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Identifier } from '../domain/identifier';

/**
 * Test utilities for common testing scenarios
 */

/**
 * Generate a random UUID for testing
 */
export function randomId(): string {
  return Identifier.generateUUID();
}

/**
 * Generate multiple random UUIDs
 */
export function randomIds(count: number): string[] {
  return Array.from({ length: count }, () => randomId());
}

/**
 * Create a deterministic ID for snapshot testing
 */
export function deterministicId(seed: string): string {
  // Simple hash-like ID generation for deterministic testing
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  const hex = Math.abs(hash).toString(16).padStart(8, '0');
  return `${hex.slice(0, 8)}-${hex.slice(0, 4)}-4${hex.slice(1, 4)}-8${hex.slice(0, 3)}-${hex.slice(0, 12).padEnd(12, '0')}`;
}

/**
 * Wait for a specified number of milliseconds
 */
export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Wait for a condition to be true
 */
export async function waitFor(
  condition: () => boolean | Promise<boolean>,
  options: { timeout?: number; interval?: number } = {},
): Promise<void> {
  const { timeout = 5000, interval = 100 } = options;
  const startTime = Date.now();

  while (Date.now() - startTime < timeout) {
    if (await condition()) {
      return;
    }
    await wait(interval);
  }

  throw new Error('waitFor timeout exceeded');
}

/**
 * Create a date relative to now
 */
export function daysFromNow(days: number): Date {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
}

/**
 * Create a date relative to now
 */
export function hoursFromNow(hours: number): Date {
  const date = new Date();
  date.setHours(date.getHours() + hours);
  return date;
}

/**
 * Create a date in the past
 */
export function daysAgo(days: number): Date {
  return daysFromNow(-days);
}

/**
 * Freeze time for testing (works with jest.useFakeTimers)
 */
export function freezeTime(date: Date = new Date()): void {
  jest.useFakeTimers();
  jest.setSystemTime(date);
}

/**
 * Unfreeze time
 */
export function unfreezeTime(): void {
  jest.useRealTimers();
}

/**
 * Create a mock function that tracks calls
 */
export function createSpyFn<
  T extends (...args: unknown[]) => unknown,
>(): jest.Mock<ReturnType<T>, Parameters<T>> {
  return jest.fn();
}

/**
 * Assert that a promise rejects with a specific error
 */
export async function expectToReject(
  promise: Promise<unknown>,
  errorMessage?: string | RegExp,
): Promise<Error> {
  try {
    await promise;
    throw new Error('Expected promise to reject');
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === 'Expected promise to reject'
    ) {
      throw error;
    }
    if (errorMessage) {
      const message = error instanceof Error ? error.message : String(error);
      if (typeof errorMessage === 'string') {
        expect(message).toContain(errorMessage);
      } else {
        expect(message).toMatch(errorMessage);
      }
    }
    return error as Error;
  }
}

/**
 * Create test data factories
 */
export interface TestDataFactory<T> {
  create(overrides?: Partial<T>): T;
  createMany(count: number, overrides?: Partial<T>): T[];
}

export function createTestDataFactory<T>(
  defaults: () => T,
): TestDataFactory<T> {
  return {
    create(overrides?: Partial<T>): T {
      return { ...defaults(), ...overrides };
    },
    createMany(count: number, overrides?: Partial<T>): T[] {
      return Array.from({ length: count }, () => this.create(overrides));
    },
  };
}

/**
 * Money test helpers
 */
export const TestMoney = {
  usd: (amount: number) => ({ amount, currency: 'USD' }),
  eur: (amount: number) => ({ amount, currency: 'EUR' }),
  gbp: (amount: number) => ({ amount, currency: 'GBP' }),
};

/**
 * Address test helper
 */
export const TestAddress = {
  valid: () => ({
    street: '123 Main St',
    city: 'New York',
    state: 'NY',
    postalCode: '10001',
    country: 'US',
  }),
  minimal: () => ({
    street: '456 Oak Ave',
    city: 'Los Angeles',
    postalCode: '90001',
    country: 'US',
  }),
};

/**
 * Customer test helper
 */
export const TestCustomer = {
  create: (overrides?: { id?: string; email?: string; name?: string }) => ({
    id: overrides?.id || randomId(),
    email: overrides?.email || `customer-${randomId().slice(0, 8)}@test.com`,
    name: overrides?.name || 'Test Customer',
  }),
};
