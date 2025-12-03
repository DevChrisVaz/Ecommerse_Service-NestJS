/* eslint-disable @typescript-eslint/require-await */
// Async methods for future Redis compatibility (currently in-memory)
import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';

export interface CachedPrice {
  productId: string;
  variantId?: string;
  amount: number;
  currency: string;
  priceListId: string;
  cachedAt: Date;
  expiresAt: Date;
}

export interface PriceCacheOptions {
  ttlSeconds?: number;
  maxSize?: number;
}

const DEFAULT_OPTIONS: PriceCacheOptions = {
  ttlSeconds: 300, // 5 minutes
  maxSize: 10000,
};

/**
 * In-memory price cache service.
 * In production, this would use Redis for distributed caching.
 */
@Injectable()
export class PriceCacheService implements OnModuleDestroy {
  private readonly logger = new Logger(PriceCacheService.name);
  private readonly cache: Map<string, CachedPrice> = new Map();
  private readonly options: PriceCacheOptions;
  private cleanupInterval?: NodeJS.Timeout;

  constructor(options: PriceCacheOptions = {}) {
    this.options = { ...DEFAULT_OPTIONS, ...options };
    this.startCleanupTimer();
  }

  onModuleDestroy(): void {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
    }
  }

  private getCacheKey(
    productId: string,
    variantId?: string,
    priceListId?: string,
  ): string {
    return `price:${productId}:${variantId || 'default'}:${priceListId || 'default'}`;
  }

  async get(
    productId: string,
    variantId?: string,
    priceListId?: string,
  ): Promise<CachedPrice | null> {
    const key = this.getCacheKey(productId, variantId, priceListId);
    const cached = this.cache.get(key);

    if (!cached) {
      return null;
    }

    // Check if expired
    if (cached.expiresAt < new Date()) {
      this.cache.delete(key);
      return null;
    }

    return cached;
  }

  async set(
    productId: string,
    variantId: string | undefined,
    priceListId: string,
    amount: number,
    currency: string,
    ttlSeconds?: number,
  ): Promise<void> {
    // Enforce max size
    if (this.cache.size >= (this.options.maxSize || DEFAULT_OPTIONS.maxSize!)) {
      this.evictOldest();
    }

    const key = this.getCacheKey(productId, variantId, priceListId);
    const ttl =
      ttlSeconds || this.options.ttlSeconds || DEFAULT_OPTIONS.ttlSeconds!;
    const now = new Date();
    const expiresAt = new Date(now.getTime() + ttl * 1000);

    this.cache.set(key, {
      productId,
      variantId,
      amount,
      currency,
      priceListId,
      cachedAt: now,
      expiresAt,
    });
  }

  async invalidate(productId: string, variantId?: string): Promise<void> {
    const prefix = `price:${productId}:${variantId || ''}`;

    for (const key of this.cache.keys()) {
      if (key.startsWith(prefix)) {
        this.cache.delete(key);
      }
    }
  }

  async invalidateAll(): Promise<void> {
    this.cache.clear();
    this.logger.log('Price cache cleared');
  }

  async invalidateByPriceList(priceListId: string): Promise<void> {
    const suffix = `:${priceListId}`;

    for (const key of this.cache.keys()) {
      if (key.endsWith(suffix)) {
        this.cache.delete(key);
      }
    }
  }

  getStats(): {
    size: number;
    maxSize: number;
    ttlSeconds: number;
  } {
    return {
      size: this.cache.size,
      maxSize: this.options.maxSize || DEFAULT_OPTIONS.maxSize!,
      ttlSeconds: this.options.ttlSeconds || DEFAULT_OPTIONS.ttlSeconds!,
    };
  }

  private evictOldest(): void {
    let oldestKey: string | null = null;
    let oldestTime = Date.now();

    for (const [key, value] of this.cache) {
      if (value.cachedAt.getTime() < oldestTime) {
        oldestTime = value.cachedAt.getTime();
        oldestKey = key;
      }
    }

    if (oldestKey) {
      this.cache.delete(oldestKey);
    }
  }

  private startCleanupTimer(): void {
    // Clean up expired entries every minute
    this.cleanupInterval = setInterval(() => {
      this.cleanupExpired();
    }, 60000);

    // Don't prevent process from exiting
    if (this.cleanupInterval.unref) {
      this.cleanupInterval.unref();
    }
  }

  private cleanupExpired(): void {
    const now = new Date();
    let removedCount = 0;

    for (const [key, value] of this.cache) {
      if (value.expiresAt < now) {
        this.cache.delete(key);
        removedCount++;
      }
    }

    if (removedCount > 0) {
      this.logger.debug(
        `Cleaned up ${removedCount} expired price cache entries`,
      );
    }
  }
}

/**
 * Mock cache for testing
 */
export class MockPriceCacheService extends PriceCacheService {
  private getCount = 0;
  private setCount = 0;
  private hitCount = 0;
  private missCount = 0;

  override async get(
    productId: string,
    variantId?: string,
    priceListId?: string,
  ): Promise<CachedPrice | null> {
    this.getCount++;
    const result = await super.get(productId, variantId, priceListId);

    if (result) {
      this.hitCount++;
    } else {
      this.missCount++;
    }

    return result;
  }

  override async set(
    productId: string,
    variantId: string | undefined,
    priceListId: string,
    amount: number,
    currency: string,
    ttlSeconds?: number,
  ): Promise<void> {
    this.setCount++;
    return super.set(
      productId,
      variantId,
      priceListId,
      amount,
      currency,
      ttlSeconds,
    );
  }

  getCacheStats(): {
    gets: number;
    sets: number;
    hits: number;
    misses: number;
    hitRate: number;
  } {
    const hitRate = this.getCount > 0 ? this.hitCount / this.getCount : 0;
    return {
      gets: this.getCount,
      sets: this.setCount,
      hits: this.hitCount,
      misses: this.missCount,
      hitRate,
    };
  }

  resetStats(): void {
    this.getCount = 0;
    this.setCount = 0;
    this.hitCount = 0;
    this.missCount = 0;
  }
}
