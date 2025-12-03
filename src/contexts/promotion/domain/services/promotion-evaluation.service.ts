import { Injectable } from '@nestjs/common';
import { Promotion } from '../entities/promotion';
import { RuleEvaluationContext } from '../value-objects';

export interface CartItem {
  productId: string;
  variantId: string;
  categoryIds: string[];
  quantity: number;
  unitPrice: number;
  currency: string;
}

export interface EvaluationResult {
  promotion: Promotion;
  discountAmount: number;
  currency: string;
  reason?: string;
}

export interface ApplicablePromotion {
  promotionId: string;
  code: string;
  name: string;
  discountAmount: number;
  currency: string;
  stackable: boolean;
  priority: number;
}

@Injectable()
export class PromotionEvaluationService {
  /**
   * Evaluate a single promotion against a cart
   */
  evaluatePromotion(
    promotion: Promotion,
    items: CartItem[],
    customerId: string,
    options?: {
      isFirstOrder?: boolean;
      customerSegmentIds?: string[];
    },
  ): EvaluationResult | null {
    const subtotal = items.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0,
    );
    const currency = items[0]?.currency ?? 'USD';
    const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
    const productIds = [...new Set(items.map((item) => item.productId))];
    const categoryIds = [...new Set(items.flatMap((item) => item.categoryIds))];

    const context: RuleEvaluationContext = {
      subtotal,
      currency,
      totalQuantity,
      productIds,
      categoryIds,
      customerSegmentIds: options?.customerSegmentIds,
      isFirstOrder: options?.isFirstOrder,
      currentDate: new Date(),
    };

    const canApply = promotion.canBeApplied(context, customerId);
    if (!canApply.valid) {
      return null;
    }

    const discountAmount = promotion.calculateDiscount(subtotal, currency);

    return {
      promotion,
      discountAmount,
      currency,
    };
  }

  /**
   * Find all applicable promotions for a cart
   */
  findApplicablePromotions(
    promotions: Promotion[],
    items: CartItem[],
    customerId: string,
    options?: {
      isFirstOrder?: boolean;
      customerSegmentIds?: string[];
    },
  ): ApplicablePromotion[] {
    const applicable: ApplicablePromotion[] = [];

    for (const promotion of promotions) {
      const result = this.evaluatePromotion(
        promotion,
        items,
        customerId,
        options,
      );
      if (result && result.discountAmount > 0) {
        applicable.push({
          promotionId: promotion.id.value,
          code: promotion.code.value,
          name: promotion.name,
          discountAmount: result.discountAmount,
          currency: result.currency,
          stackable: promotion.stackable,
          priority: promotion.priority,
        });
      }
    }

    // Sort by priority (higher first), then by discount amount (higher first)
    return applicable.sort((a, b) => {
      if (a.priority !== b.priority) {
        return b.priority - a.priority;
      }
      return b.discountAmount - a.discountAmount;
    });
  }

  /**
   * Calculate the best combination of promotions (handling stackability)
   */
  calculateBestPromotionCombination(
    applicablePromotions: ApplicablePromotion[],
    subtotal: number,
  ): { promotions: ApplicablePromotion[]; totalDiscount: number } {
    if (applicablePromotions.length === 0) {
      return { promotions: [], totalDiscount: 0 };
    }

    // Separate stackable and non-stackable promotions
    const stackable = applicablePromotions.filter((p) => p.stackable);
    const nonStackable = applicablePromotions.filter((p) => !p.stackable);

    // Calculate total discount for stackable promotions
    let stackableDiscount = 0;
    const appliedStackable: ApplicablePromotion[] = [];
    let remainingSubtotal = subtotal;

    for (const promo of stackable) {
      if (remainingSubtotal <= 0) break;
      const discount = Math.min(promo.discountAmount, remainingSubtotal);
      stackableDiscount += discount;
      remainingSubtotal -= discount;
      appliedStackable.push(promo);
    }

    // Find the best non-stackable promotion
    const bestNonStackable = nonStackable[0]; // Already sorted by priority/discount
    const nonStackableDiscount = bestNonStackable?.discountAmount ?? 0;

    // Choose the better option
    if (nonStackableDiscount > stackableDiscount && bestNonStackable) {
      return {
        promotions: [bestNonStackable],
        totalDiscount: Math.min(nonStackableDiscount, subtotal),
      };
    }

    return {
      promotions: appliedStackable,
      totalDiscount: Math.min(stackableDiscount, subtotal),
    };
  }

  /**
   * Validate a promotion code
   */
  validatePromotionCode(
    promotion: Promotion | null,
    items: CartItem[],
    customerId: string,
    options?: {
      isFirstOrder?: boolean;
      customerSegmentIds?: string[];
    },
  ): { valid: boolean; discountAmount?: number; error?: string } {
    if (!promotion) {
      return { valid: false, error: 'Invalid promotion code' };
    }

    const result = this.evaluatePromotion(
      promotion,
      items,
      customerId,
      options,
    );
    if (!result) {
      const subtotal = items.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0,
      );
      const currency = items[0]?.currency ?? 'USD';
      const context: RuleEvaluationContext = {
        subtotal,
        currency,
        totalQuantity: items.reduce((sum, item) => sum + item.quantity, 0),
        productIds: items.map((item) => item.productId),
        categoryIds: items.flatMap((item) => item.categoryIds),
        customerSegmentIds: options?.customerSegmentIds,
        isFirstOrder: options?.isFirstOrder,
        currentDate: new Date(),
      };
      const canApply = promotion.canBeApplied(context, customerId);
      return {
        valid: false,
        error: canApply.reason ?? 'Promotion cannot be applied',
      };
    }

    if (result.discountAmount === 0) {
      return { valid: false, error: 'No discount applicable for your cart' };
    }

    return { valid: true, discountAmount: result.discountAmount };
  }
}
