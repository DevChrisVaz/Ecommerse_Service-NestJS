/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable, Logger } from '@nestjs/common';
import {
  CircuitBreaker,
  CircuitBreakerFactory,
} from '../resilience/circuit-breaker';
import { withTimeoutFallback } from '../resilience/timeout';

export interface TaxCalculationRequest {
  subtotal: number;
  shippingAmount: number;
  currency: string;
  shippingAddress: {
    postalCode: string;
    state?: string;
    country: string;
  };
  lineItems: Array<{
    productId: string;
    quantity: number;
    amount: number;
    taxCode?: string;
  }>;
  customerTaxExempt?: boolean;
  exemptionCertificate?: string;
}

export interface TaxCalculationResult {
  totalTax: number;
  taxBreakdown: Array<{
    name: string;
    rate: number;
    amount: number;
    jurisdiction: string;
  }>;
  effectiveRate: number;
  currency: string;
  isFallback: boolean;
}

export interface TaxServicePort {
  calculateTax(request: TaxCalculationRequest): Promise<TaxCalculationResult>;
  validateExemption(
    customerId: string,
    certificate: string,
  ): Promise<{ valid: boolean; expiresAt?: Date }>;
}

// Default fallback tax rates by country/state
const FALLBACK_TAX_RATES: Record<string, Record<string, number>> = {
  US: {
    CA: 0.0725,
    NY: 0.08,
    TX: 0.0625,
    FL: 0.06,
    WA: 0.065,
    default: 0.05,
  },
  CA: { default: 0.13 },
  GB: { default: 0.2 },
  DE: { default: 0.19 },
  FR: { default: 0.2 },
  default: { default: 0.1 },
};

@Injectable()
export class TaxServiceAdapter implements TaxServicePort {
  private readonly logger = new Logger(TaxServiceAdapter.name);
  private readonly circuitBreaker: CircuitBreaker;
  private readonly timeout = 3000; // 3 seconds - tax calc should be fast

  constructor(circuitBreakerFactory: CircuitBreakerFactory) {
    this.circuitBreaker = circuitBreakerFactory.create('tax-service', {
      failureThreshold: 3,
      successThreshold: 2,
      timeout: 15000,
    });
  }

  async calculateTax(
    request: TaxCalculationRequest,
  ): Promise<TaxCalculationResult> {
    // If customer is tax exempt, return zero tax
    if (request.customerTaxExempt) {
      return {
        totalTax: 0,
        taxBreakdown: [],
        effectiveRate: 0,
        currency: request.currency,
        isFallback: false,
      };
    }

    try {
      return await this.circuitBreaker.execute(async () => {
        return withTimeoutFallback(
          async () => {
            // In production, call Tax Service API (e.g., Avalara, TaxJar)
            // const response = await this.httpClient.post('/tax/calculate', request);
            // return { ...response.data, isFallback: false };

            // Mock implementation - simulate API response
            return this.mockCalculateTax(request);
          },
          this.timeout,
          this.calculateFallbackTax(request),
        );
      });
    } catch (error) {
      this.logger.warn(`Tax service error, using fallback: ${error}`);
      return this.calculateFallbackTax(request);
    }
  }

  async validateExemption(
    customerId: string,
    certificate: string,
  ): Promise<{ valid: boolean; expiresAt?: Date }> {
    try {
      return await this.circuitBreaker.execute(async () => {
        // In production, validate with tax authority
        return this.mockValidateExemption(customerId, certificate);
      });
    } catch {
      return { valid: false };
    }
  }

  private calculateFallbackTax(
    request: TaxCalculationRequest,
  ): TaxCalculationResult {
    const { country, state } = request.shippingAddress;
    const countryRates =
      FALLBACK_TAX_RATES[country] || FALLBACK_TAX_RATES.default;
    const rate = state
      ? countryRates[state] || countryRates.default
      : countryRates.default;

    const taxableAmount = request.subtotal + request.shippingAmount;
    const totalTax = Number((taxableAmount * rate).toFixed(2));

    return {
      totalTax,
      taxBreakdown: [
        {
          name: 'Sales Tax (Estimated)',
          rate,
          amount: totalTax,
          jurisdiction: state ? `${state}, ${country}` : country,
        },
      ],
      effectiveRate: rate,
      currency: request.currency,
      isFallback: true,
    };
  }

  private mockCalculateTax(
    request: TaxCalculationRequest,
  ): TaxCalculationResult {
    const fallback = this.calculateFallbackTax(request);
    return { ...fallback, isFallback: false };
  }

  private mockValidateExemption(
    _customerId: string,
    certificate: string,
  ): { valid: boolean; expiresAt?: Date } {
    if (certificate.startsWith('VALID_')) {
      const expiresAt = new Date();
      expiresAt.setFullYear(expiresAt.getFullYear() + 1);
      return { valid: true, expiresAt };
    }
    return { valid: false };
  }
}

/**
 * Mock adapter for testing
 */
export class MockTaxServiceAdapter implements TaxServicePort {
  private fixedTaxRate = 0.1;
  private shouldFail = false;

  setTaxRate(rate: number): void {
    this.fixedTaxRate = rate;
  }

  setShouldFail(fail: boolean): void {
    this.shouldFail = fail;
  }

  async calculateTax(
    request: TaxCalculationRequest,
  ): Promise<TaxCalculationResult> {
    if (this.shouldFail) {
      throw new Error('Tax service unavailable');
    }

    if (request.customerTaxExempt) {
      return {
        totalTax: 0,
        taxBreakdown: [],
        effectiveRate: 0,
        currency: request.currency,
        isFallback: false,
      };
    }

    const taxableAmount = request.subtotal + request.shippingAmount;
    const totalTax = Number((taxableAmount * this.fixedTaxRate).toFixed(2));

    return {
      totalTax,
      taxBreakdown: [
        {
          name: 'Mock Tax',
          rate: this.fixedTaxRate,
          amount: totalTax,
          jurisdiction: 'Test',
        },
      ],
      effectiveRate: this.fixedTaxRate,
      currency: request.currency,
      isFallback: false,
    };
  }

  async validateExemption(
    _customerId: string,
    _certificate: string,
  ): Promise<{ valid: boolean; expiresAt?: Date }> {
    if (this.shouldFail) {
      throw new Error('Tax service unavailable');
    }
    return { valid: true, expiresAt: new Date('2030-01-01') };
  }

  reset(): void {
    this.fixedTaxRate = 0.1;
    this.shouldFail = false;
  }
}
