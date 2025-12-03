/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Injectable, Logger } from '@nestjs/common';
import {
  CircuitBreaker,
  CircuitBreakerFactory,
} from '../resilience/circuit-breaker';
import { withRetry } from '../resilience/retry';
import { withTimeout } from '../resilience/timeout';

export interface ShippingRateRequest {
  origin: ShippingAddress;
  destination: ShippingAddress;
  packages: Array<{
    weight: number; // in kg
    dimensions: {
      length: number;
      width: number;
      height: number;
    }; // in cm
    value: number;
    currency: string;
  }>;
  serviceLevel?: 'standard' | 'express' | 'overnight';
}

export interface ShippingAddress {
  street?: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
}

export interface ShippingRate {
  carrierId: string;
  carrierName: string;
  serviceLevel: string;
  serviceName: string;
  rate: number;
  currency: string;
  estimatedDeliveryDays: number;
  estimatedDeliveryDate?: Date;
  isGuaranteed: boolean;
}

export interface ShippingLabel {
  labelId: string;
  trackingNumber: string;
  carrierCode: string;
  labelUrl: string;
  labelFormat: 'pdf' | 'png' | 'zpl';
}

export interface ShippingServicePort {
  getRates(request: ShippingRateRequest): Promise<ShippingRate[]>;
  createLabel(rateId: string, orderId: string): Promise<ShippingLabel>;
  trackShipment(
    trackingNumber: string,
    carrierCode: string,
  ): Promise<ShipmentStatus>;
}

export interface ShipmentStatus {
  trackingNumber: string;
  status:
    | 'pending'
    | 'in_transit'
    | 'out_for_delivery'
    | 'delivered'
    | 'exception';
  estimatedDelivery?: Date;
  lastUpdate: Date;
  events: Array<{
    timestamp: Date;
    location: string;
    description: string;
  }>;
}

@Injectable()
export class ShippingServiceAdapter implements ShippingServicePort {
  private readonly logger = new Logger(ShippingServiceAdapter.name);
  private readonly circuitBreaker: CircuitBreaker;
  private readonly timeout = 10000; // 10 seconds for shipping APIs

  constructor(circuitBreakerFactory: CircuitBreakerFactory) {
    this.circuitBreaker = circuitBreakerFactory.create('shipping-service', {
      failureThreshold: 3,
      successThreshold: 2,
      timeout: 30000,
    });
  }

  async getRates(request: ShippingRateRequest): Promise<ShippingRate[]> {
    return this.circuitBreaker.execute(async () => {
      return withRetry(
        async () => {
          return withTimeout(async () => {
            // In production, call shipping aggregator API (e.g., Shippo, EasyPost)
            return this.mockGetRates(request);
          }, this.timeout);
        },
        { maxAttempts: 2 },
      );
    });
  }

  async createLabel(rateId: string, orderId: string): Promise<ShippingLabel> {
    return this.circuitBreaker.execute(async () => {
      return withTimeout(async () => {
        // In production, call shipping API
        return this.mockCreateLabel(rateId, orderId);
      }, this.timeout);
    });
  }

  async trackShipment(
    trackingNumber: string,
    carrierCode: string,
  ): Promise<ShipmentStatus> {
    return this.circuitBreaker.execute(async () => {
      return withTimeout(async () => {
        // In production, call carrier tracking API
        return this.mockTrackShipment(trackingNumber, carrierCode);
      }, this.timeout);
    });
  }

  private mockGetRates(request: ShippingRateRequest): ShippingRate[] {
    const baseRate = this.calculateBaseRate(request);

    return [
      {
        carrierId: 'usps',
        carrierName: 'USPS',
        serviceLevel: 'standard',
        serviceName: 'Priority Mail',
        rate: baseRate,
        currency: 'USD',
        estimatedDeliveryDays: 3,
        isGuaranteed: false,
      },
      {
        carrierId: 'ups',
        carrierName: 'UPS',
        serviceLevel: 'express',
        serviceName: 'UPS 2nd Day Air',
        rate: baseRate * 1.5,
        currency: 'USD',
        estimatedDeliveryDays: 2,
        isGuaranteed: true,
      },
      {
        carrierId: 'fedex',
        carrierName: 'FedEx',
        serviceLevel: 'overnight',
        serviceName: 'FedEx Priority Overnight',
        rate: baseRate * 2.5,
        currency: 'USD',
        estimatedDeliveryDays: 1,
        isGuaranteed: true,
      },
    ];
  }

  private calculateBaseRate(request: ShippingRateRequest): number {
    // Simple rate calculation based on total weight
    const totalWeight = request.packages.reduce((sum, p) => sum + p.weight, 0);
    return Number((5 + totalWeight * 2).toFixed(2));
  }

  private mockCreateLabel(_rateId: string, orderId: string): ShippingLabel {
    const trackingNumber = `TRACK${Date.now()}${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

    return {
      labelId: `label_${orderId}`,
      trackingNumber,
      carrierCode: 'usps',
      labelUrl: `https://labels.example.com/${orderId}.pdf`,
      labelFormat: 'pdf',
    };
  }

  private mockTrackShipment(
    trackingNumber: string,
    _carrierCode: string,
  ): ShipmentStatus {
    const now = new Date();

    return {
      trackingNumber,
      status: 'in_transit',
      estimatedDelivery: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000),
      lastUpdate: now,
      events: [
        {
          timestamp: new Date(now.getTime() - 24 * 60 * 60 * 1000),
          location: 'Origin Facility',
          description: 'Package received',
        },
        {
          timestamp: new Date(now.getTime() - 12 * 60 * 60 * 1000),
          location: 'Regional Hub',
          description: 'In transit to destination',
        },
      ],
    };
  }
}

/**
 * Mock adapter for testing
 */
export class MockShippingServiceAdapter implements ShippingServicePort {
  private rates: ShippingRate[] = [];
  private shouldFail = false;

  setRates(rates: ShippingRate[]): void {
    this.rates = rates;
  }

  setShouldFail(fail: boolean): void {
    this.shouldFail = fail;
  }

  async getRates(_request: ShippingRateRequest): Promise<ShippingRate[]> {
    if (this.shouldFail) {
      throw new Error('Shipping service unavailable');
    }

    if (this.rates.length > 0) {
      return this.rates;
    }

    return [
      {
        carrierId: 'test',
        carrierName: 'Test Carrier',
        serviceLevel: 'standard',
        serviceName: 'Standard Shipping',
        rate: 9.99,
        currency: 'USD',
        estimatedDeliveryDays: 5,
        isGuaranteed: false,
      },
    ];
  }

  async createLabel(_rateId: string, orderId: string): Promise<ShippingLabel> {
    if (this.shouldFail) {
      throw new Error('Shipping service unavailable');
    }

    return {
      labelId: `mock_label_${orderId}`,
      trackingNumber: 'MOCKTRACK123',
      carrierCode: 'test',
      labelUrl: 'https://example.com/label.pdf',
      labelFormat: 'pdf',
    };
  }

  async trackShipment(
    trackingNumber: string,
    _carrierCode: string,
  ): Promise<ShipmentStatus> {
    if (this.shouldFail) {
      throw new Error('Shipping service unavailable');
    }

    return {
      trackingNumber,
      status: 'in_transit',
      lastUpdate: new Date(),
      events: [],
    };
  }

  reset(): void {
    this.rates = [];
    this.shouldFail = false;
  }
}
