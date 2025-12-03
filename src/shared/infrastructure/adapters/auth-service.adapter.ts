/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import {
  CircuitBreaker,
  CircuitBreakerFactory,
} from '../resilience/circuit-breaker';
import { withRetry } from '../resilience/retry';
import { withTimeout } from '../resilience/timeout';

export interface JwtPayload {
  sub: string;
  email: string;
  roles: string[];
  permissions: string[];
  iat: number;
  exp: number;
}

export interface TokenValidationResult {
  valid: boolean;
  payload?: JwtPayload;
  error?: string;
}

export interface AuthServicePort {
  validateToken(token: string): Promise<TokenValidationResult>;
  refreshToken(
    refreshToken: string,
  ): Promise<{ accessToken: string; refreshToken: string }>;
  getUserPermissions(userId: string): Promise<string[]>;
}

@Injectable()
export class AuthServiceAdapter implements AuthServicePort {
  private readonly logger = new Logger(AuthServiceAdapter.name);
  private readonly circuitBreaker: CircuitBreaker;
  private readonly timeout = 5000; // 5 seconds

  constructor(circuitBreakerFactory: CircuitBreakerFactory) {
    this.circuitBreaker = circuitBreakerFactory.create('auth-service', {
      failureThreshold: 5,
      successThreshold: 2,
      timeout: 30000,
    });
  }

  async validateToken(token: string): Promise<TokenValidationResult> {
    return this.circuitBreaker.execute(async () => {
      return withRetry(
        async () => {
          return withTimeout(async () => {
            // In production, call the Auth Service API
            // const response = await this.httpClient.post('/auth/validate', { token });
            // return response.data;

            // Mock implementation for development
            return this.mockValidateToken(token);
          }, this.timeout);
        },
        { maxAttempts: 2 },
      );
    });
  }

  async refreshToken(
    refreshToken: string,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    return this.circuitBreaker.execute(async () => {
      return withTimeout(async () => {
        // In production, call the Auth Service API
        // const response = await this.httpClient.post('/auth/refresh', { refreshToken });
        // return response.data;

        // Mock implementation
        return this.mockRefreshToken(refreshToken);
      }, this.timeout);
    });
  }

  async getUserPermissions(userId: string): Promise<string[]> {
    return this.circuitBreaker.execute(async () => {
      return withTimeout(async () => {
        // In production, call the Auth Service API
        // const response = await this.httpClient.get(`/auth/permissions/${userId}`);
        // return response.data.permissions;

        // Mock implementation
        return this.mockGetPermissions(userId);
      }, this.timeout);
    });
  }

  // Mock implementations for development/testing
  private mockValidateToken(token: string): TokenValidationResult {
    if (!token || token === 'invalid') {
      return { valid: false, error: 'Invalid token' };
    }

    // Simple mock: decode base64 token or generate mock payload
    if (token.startsWith('mock_')) {
      const userId = token.replace('mock_', '');
      return {
        valid: true,
        payload: {
          sub: userId,
          email: `user-${userId}@example.com`,
          roles: ['customer'],
          permissions: ['read:orders', 'write:orders', 'read:products'],
          iat: Math.floor(Date.now() / 1000),
          exp: Math.floor(Date.now() / 1000) + 3600,
        },
      };
    }

    // For testing, accept any non-empty token
    return {
      valid: true,
      payload: {
        sub: 'test-user-id',
        email: 'test@example.com',
        roles: ['customer'],
        permissions: ['read:orders', 'write:orders'],
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + 3600,
      },
    };
  }

  private mockRefreshToken(_refreshToken: string): {
    accessToken: string;
    refreshToken: string;
  } {
    return {
      accessToken: `mock_refreshed_${Date.now()}`,
      refreshToken: `refresh_${Date.now()}`,
    };
  }

  private mockGetPermissions(_userId: string): string[] {
    return [
      'read:orders',
      'write:orders',
      'read:products',
      'write:cart',
      'read:subscriptions',
    ];
  }
}

/**
 * Mock adapter for testing
 */
export class MockAuthServiceAdapter implements AuthServicePort {
  private mockPayload: JwtPayload | null = null;
  private shouldFail = false;

  setMockPayload(payload: JwtPayload): void {
    this.mockPayload = payload;
  }

  setShouldFail(fail: boolean): void {
    this.shouldFail = fail;
  }

  async validateToken(_token: string): Promise<TokenValidationResult> {
    if (this.shouldFail) {
      throw new UnauthorizedException('Auth service unavailable');
    }

    if (this.mockPayload) {
      return { valid: true, payload: this.mockPayload };
    }

    return { valid: false, error: 'Token not configured' };
  }

  async refreshToken(
    _refreshToken: string,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    if (this.shouldFail) {
      throw new UnauthorizedException('Auth service unavailable');
    }

    return {
      accessToken: 'mock_access_token',
      refreshToken: 'mock_refresh_token',
    };
  }

  async getUserPermissions(_userId: string): Promise<string[]> {
    if (this.shouldFail) {
      throw new UnauthorizedException('Auth service unavailable');
    }

    return ['read:orders', 'write:orders'];
  }

  reset(): void {
    this.mockPayload = null;
    this.shouldFail = false;
  }
}
