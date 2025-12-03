/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable, Logger } from '@nestjs/common';
import {
  CircuitBreaker,
  CircuitBreakerFactory,
} from '../resilience/circuit-breaker';
import { withTimeoutFallback } from '../resilience/timeout';

export interface FraudCheckRequest {
  orderId: string;
  customerId: string;
  email: string;
  ipAddress?: string;
  amount: number;
  currency: string;
  paymentMethod: {
    type: string;
    last4?: string;
    bin?: string;
  };
  shippingAddress: {
    street: string;
    city: string;
    state?: string;
    postalCode: string;
    country: string;
  };
  billingAddress?: {
    street: string;
    city: string;
    state?: string;
    postalCode: string;
    country: string;
  };
  deviceFingerprint?: string;
  previousOrderCount: number;
}

export interface FraudCheckResult {
  riskScore: number; // 0-100, where 100 is highest risk
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  recommendation: 'approve' | 'review' | 'decline';
  signals: FraudSignal[];
  checkId: string;
  isFallback: boolean;
}

export interface FraudSignal {
  type: string;
  severity: 'info' | 'warning' | 'critical';
  description: string;
  score: number;
}

export interface FraudServicePort {
  checkTransaction(request: FraudCheckRequest): Promise<FraudCheckResult>;
  reportFraud(orderId: string, reason: string): Promise<void>;
  reportFalsePositive(checkId: string): Promise<void>;
}

@Injectable()
export class FraudDetectionAdapter implements FraudServicePort {
  private readonly logger = new Logger(FraudDetectionAdapter.name);
  private readonly circuitBreaker: CircuitBreaker;
  private readonly timeout = 2000; // 2 seconds - fraud check should be fast

  constructor(circuitBreakerFactory: CircuitBreakerFactory) {
    this.circuitBreaker = circuitBreakerFactory.create('fraud-detection', {
      failureThreshold: 3,
      successThreshold: 2,
      timeout: 10000,
    });
  }

  async checkTransaction(
    request: FraudCheckRequest,
  ): Promise<FraudCheckResult> {
    try {
      return await this.circuitBreaker.execute(async () => {
        return withTimeoutFallback(
          async () => {
            // In production, call fraud detection API (e.g., Sift, Signifyd)
            return this.mockCheckTransaction(request);
          },
          this.timeout,
          this.getFallbackResult(request),
        );
      });
    } catch (error) {
      this.logger.warn(`Fraud detection error, using fallback: ${error}`);
      return this.getFallbackResult(request);
    }
  }

  async reportFraud(orderId: string, reason: string): Promise<void> {
    try {
      await this.circuitBreaker.execute(async () => {
        // In production, report to fraud detection service
        this.logger.log(`Fraud reported for order ${orderId}: ${reason}`);
      });
    } catch (error) {
      this.logger.error(`Failed to report fraud: ${error}`);
    }
  }

  async reportFalsePositive(checkId: string): Promise<void> {
    try {
      await this.circuitBreaker.execute(async () => {
        // In production, report false positive to improve ML model
        this.logger.log(`False positive reported for check ${checkId}`);
      });
    } catch (error) {
      this.logger.error(`Failed to report false positive: ${error}`);
    }
  }

  private mockCheckTransaction(request: FraudCheckRequest): FraudCheckResult {
    const signals: FraudSignal[] = [];
    let riskScore = 0;

    // High-value order check
    if (request.amount > 1000) {
      signals.push({
        type: 'high_value',
        severity: 'warning',
        description: 'High value transaction',
        score: 15,
      });
      riskScore += 15;
    }

    // New customer check
    if (request.previousOrderCount === 0) {
      signals.push({
        type: 'new_customer',
        severity: 'info',
        description: 'First order from this customer',
        score: 10,
      });
      riskScore += 10;
    }

    // Address mismatch check
    if (
      request.billingAddress &&
      request.shippingAddress.country !== request.billingAddress.country
    ) {
      signals.push({
        type: 'address_mismatch',
        severity: 'warning',
        description: 'Shipping and billing countries differ',
        score: 20,
      });
      riskScore += 20;
    }

    // Determine risk level and recommendation
    let riskLevel: FraudCheckResult['riskLevel'];
    let recommendation: FraudCheckResult['recommendation'];

    if (riskScore < 20) {
      riskLevel = 'low';
      recommendation = 'approve';
    } else if (riskScore < 50) {
      riskLevel = 'medium';
      recommendation = 'approve';
    } else if (riskScore < 75) {
      riskLevel = 'high';
      recommendation = 'review';
    } else {
      riskLevel = 'critical';
      recommendation = 'decline';
    }

    return {
      riskScore,
      riskLevel,
      recommendation,
      signals,
      checkId: `check_${Date.now()}`,
      isFallback: false,
    };
  }

  private getFallbackResult(request: FraudCheckRequest): FraudCheckResult {
    // Conservative fallback: allow low-value orders, review high-value
    const riskScore = request.amount > 500 ? 50 : 20;

    return {
      riskScore,
      riskLevel: riskScore > 50 ? 'medium' : 'low',
      recommendation: riskScore > 50 ? 'review' : 'approve',
      signals: [
        {
          type: 'fallback_mode',
          severity: 'info',
          description: 'Fraud service unavailable, using fallback rules',
          score: 0,
        },
      ],
      checkId: `fallback_${Date.now()}`,
      isFallback: true,
    };
  }
}

/**
 * Mock adapter for testing
 */
export class MockFraudDetectionAdapter implements FraudServicePort {
  private mockResult: FraudCheckResult | null = null;
  private shouldFail = false;
  private reportedFrauds: string[] = [];

  setMockResult(result: FraudCheckResult): void {
    this.mockResult = result;
  }

  setShouldFail(fail: boolean): void {
    this.shouldFail = fail;
  }

  async checkTransaction(
    _request: FraudCheckRequest,
  ): Promise<FraudCheckResult> {
    if (this.shouldFail) {
      throw new Error('Fraud detection service unavailable');
    }

    if (this.mockResult) {
      return this.mockResult;
    }

    return {
      riskScore: 10,
      riskLevel: 'low',
      recommendation: 'approve',
      signals: [],
      checkId: 'mock_check_id',
      isFallback: false,
    };
  }

  async reportFraud(orderId: string, _reason: string): Promise<void> {
    if (this.shouldFail) {
      throw new Error('Fraud detection service unavailable');
    }
    this.reportedFrauds.push(orderId);
  }

  async reportFalsePositive(_checkId: string): Promise<void> {
    if (this.shouldFail) {
      throw new Error('Fraud detection service unavailable');
    }
  }

  getReportedFrauds(): string[] {
    return [...this.reportedFrauds];
  }

  reset(): void {
    this.mockResult = null;
    this.shouldFail = false;
    this.reportedFrauds = [];
  }
}
