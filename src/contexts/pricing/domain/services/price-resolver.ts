import { Injectable } from '@nestjs/common';
import { Money } from '../../../../shared/domain/money';
import { PriceList } from '../entities/price-list';
import { PriceListRepository } from '../repositories/price-list.repository';

export interface PriceResolutionContext {
  variantId: string;
  quantity: number;
  customerGroupId?: string;
  currency?: string;
  date?: Date;
}

export interface ResolvedPrice {
  price: Money;
  priceListId: string;
  priceListName: string;
  priceListType: string;
}

@Injectable()
export class PriceResolver {
  constructor(private readonly priceListRepository: PriceListRepository) {}

  async resolvePrice(context: PriceResolutionContext): Promise<ResolvedPrice | null> {
    const date = context.date ?? new Date();

    // Get all applicable price lists sorted by priority
    const priceLists = await this.priceListRepository.findApplicable({
      currency: context.currency,
      customerGroupId: context.customerGroupId,
      date,
    });

    // Sort by priority (higher priority first)
    const sorted = priceLists.sort((a, b) => b.priority - a.priority);

    for (const priceList of sorted) {
      const price = priceList.getPrice(context.variantId, context.quantity);
      if (price) {
        return {
          price,
          priceListId: priceList.id.value,
          priceListName: priceList.name,
          priceListType: priceList.type,
        };
      }
    }

    return null;
  }

  async resolvePrices(
    contexts: PriceResolutionContext[],
  ): Promise<Map<string, ResolvedPrice | null>> {
    const results = new Map<string, ResolvedPrice | null>();

    // Batch resolve for efficiency
    const uniqueContexts = new Map<string, PriceResolutionContext>();
    for (const ctx of contexts) {
      uniqueContexts.set(ctx.variantId, ctx);
    }

    for (const [variantId, ctx] of uniqueContexts) {
      const resolved = await this.resolvePrice(ctx);
      results.set(variantId, resolved);
    }

    return results;
  }
}
