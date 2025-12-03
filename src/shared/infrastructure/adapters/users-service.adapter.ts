/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import {
  CircuitBreaker,
  CircuitBreakerFactory,
} from '../resilience/circuit-breaker';
import { withRetry } from '../resilience/retry';
import { withTimeout } from '../resilience/timeout';

export interface CustomerProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  defaultShippingAddress?: Address;
  defaultBillingAddress?: Address;
  customerSegmentIds: string[];
  isFirstOrder: boolean;
  totalOrders: number;
  totalSpent: number;
  currency: string;
  createdAt: Date;
}

export interface Address {
  street: string;
  street2?: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
}

export interface UsersServicePort {
  getCustomerProfile(customerId: string): Promise<CustomerProfile | null>;
  getCustomersBySegment(segmentId: string): Promise<CustomerProfile[]>;
  updateOrderStats(
    customerId: string,
    orderTotal: number,
    currency: string,
  ): Promise<void>;
  isFirstTimeCustomer(customerId: string): Promise<boolean>;
}

@Injectable()
export class UsersServiceAdapter implements UsersServicePort {
  private readonly logger = new Logger(UsersServiceAdapter.name);
  private readonly circuitBreaker: CircuitBreaker;
  private readonly timeout = 5000;

  constructor(circuitBreakerFactory: CircuitBreakerFactory) {
    this.circuitBreaker = circuitBreakerFactory.create('users-service', {
      failureThreshold: 5,
      successThreshold: 2,
      timeout: 30000,
    });
  }

  async getCustomerProfile(
    customerId: string,
  ): Promise<CustomerProfile | null> {
    return this.circuitBreaker.execute(async () => {
      return withRetry(
        async () => {
          return withTimeout(async () => {
            // In production, call Users Service API
            // const response = await this.httpClient.get(`/users/${customerId}`);
            // return response.data;

            return this.mockGetCustomerProfile(customerId);
          }, this.timeout);
        },
        { maxAttempts: 2 },
      );
    });
  }

  async getCustomersBySegment(segmentId: string): Promise<CustomerProfile[]> {
    return this.circuitBreaker.execute(async () => {
      return withTimeout(async () => {
        // In production, call Users Service API
        return this.mockGetCustomersBySegment(segmentId);
      }, this.timeout);
    });
  }

  async updateOrderStats(
    customerId: string,
    orderTotal: number,
    currency: string,
  ): Promise<void> {
    return this.circuitBreaker.execute(async () => {
      return withTimeout(async () => {
        // In production, call Users Service API
        this.logger.debug(
          `Updating order stats for ${customerId}: +${orderTotal} ${currency}`,
        );
      }, this.timeout);
    });
  }

  async isFirstTimeCustomer(customerId: string): Promise<boolean> {
    const profile = await this.getCustomerProfile(customerId);
    return profile?.isFirstOrder ?? true;
  }

  // Mock implementations
  private mockGetCustomerProfile(customerId: string): CustomerProfile | null {
    if (customerId.startsWith('unknown_')) {
      return null;
    }

    return {
      id: customerId,
      email: `customer-${customerId.slice(0, 8)}@example.com`,
      firstName: 'John',
      lastName: 'Doe',
      phone: '+1-555-123-4567',
      defaultShippingAddress: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        postalCode: '10001',
        country: 'US',
      },
      defaultBillingAddress: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        postalCode: '10001',
        country: 'US',
      },
      customerSegmentIds: ['vip', 'newsletter'],
      isFirstOrder: false,
      totalOrders: 5,
      totalSpent: 1250.0,
      currency: 'USD',
      createdAt: new Date('2024-01-01'),
    };
  }

  private mockGetCustomersBySegment(_segmentId: string): CustomerProfile[] {
    return [];
  }
}

/**
 * Mock adapter for testing
 */
export class MockUsersServiceAdapter implements UsersServicePort {
  private profiles: Map<string, CustomerProfile> = new Map();
  private shouldFail = false;

  addProfile(profile: CustomerProfile): void {
    this.profiles.set(profile.id, profile);
  }

  setShouldFail(fail: boolean): void {
    this.shouldFail = fail;
  }

  async getCustomerProfile(
    customerId: string,
  ): Promise<CustomerProfile | null> {
    if (this.shouldFail) {
      throw new Error('Users service unavailable');
    }

    return this.profiles.get(customerId) || null;
  }

  async getCustomersBySegment(segmentId: string): Promise<CustomerProfile[]> {
    if (this.shouldFail) {
      throw new Error('Users service unavailable');
    }

    return Array.from(this.profiles.values()).filter((p) =>
      p.customerSegmentIds.includes(segmentId),
    );
  }

  async updateOrderStats(
    _customerId: string,
    _orderTotal: number,
    _currency: string,
  ): Promise<void> {
    if (this.shouldFail) {
      throw new Error('Users service unavailable');
    }
  }

  async isFirstTimeCustomer(customerId: string): Promise<boolean> {
    const profile = await this.getCustomerProfile(customerId);
    return profile?.isFirstOrder ?? true;
  }

  reset(): void {
    this.profiles.clear();
    this.shouldFail = false;
  }
}
