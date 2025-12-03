import { Injectable } from '@nestjs/common';
import { Cart } from '../entities/cart';
import { Money } from '../../../../shared/domain/money';

export interface CartTotals {
  subtotal: Money;
  discountTotal: Money;
  taxTotal: Money;
  shippingTotal: Money;
  grandTotal: Money;
  itemCount: number;
  totalQuantity: number;
}

export interface CartCalculationOptions {
  taxRate?: number;
  shippingAmount?: number;
  currency?: string;
}

/**
 * Domain service for cart calculations.
 * Handles subtotals, discounts, tax, and shipping calculations.
 */
@Injectable()
export class CartCalculationService {
  calculateTotals(
    cart: Cart,
    options: CartCalculationOptions = {},
  ): CartTotals {
    const currency = options.currency || 'USD';
    const taxRate = options.taxRate || 0;
    const shippingAmount = options.shippingAmount || 0;

    // Calculate subtotal from cart items
    const subtotal = cart.items.reduce((total, item) => {
      return total + item.lineTotal.amount;
    }, 0);

    // Get discount from cart totals (already tracked by Cart entity)
    const discountTotal = cart.totals.discount;

    // Calculate taxable amount (subtotal - discounts)
    const taxableAmount = Math.max(0, subtotal - discountTotal);

    // Calculate tax
    const taxTotal = Number((taxableAmount * taxRate).toFixed(2));

    // Calculate grand total
    const grandTotal = Math.max(0, taxableAmount + taxTotal + shippingAmount);

    // Count items and quantities
    const itemCount = cart.items.length;
    const totalQuantity = cart.items.reduce(
      (sum, item) => sum + item.quantity,
      0,
    );

    return {
      subtotal: Money.create(subtotal, currency),
      discountTotal: Money.create(discountTotal, currency),
      taxTotal: Money.create(taxTotal, currency),
      shippingTotal: Money.create(shippingAmount, currency),
      grandTotal: Money.create(grandTotal, currency),
      itemCount,
      totalQuantity,
    };
  }

  calculateItemSubtotal(unitPrice: number, quantity: number): number {
    return Number((unitPrice * quantity).toFixed(2));
  }

  calculateDiscountedPrice(
    originalPrice: number,
    discountPercentage: number,
  ): number {
    const discount = originalPrice * (discountPercentage / 100);
    return Number((originalPrice - discount).toFixed(2));
  }

  isEligibleForFreeShipping(
    subtotal: number,
    freeShippingThreshold: number,
  ): boolean {
    return subtotal >= freeShippingThreshold;
  }

  calculateShipping(
    subtotal: number,
    options: {
      baseRate: number;
      freeShippingThreshold?: number;
      weightBasedRate?: number;
      totalWeight?: number;
    },
  ): number {
    // Free shipping check
    if (
      options.freeShippingThreshold &&
      subtotal >= options.freeShippingThreshold
    ) {
      return 0;
    }

    // Weight-based calculation
    if (options.weightBasedRate && options.totalWeight) {
      return Number(
        (
          options.baseRate +
          options.weightBasedRate * options.totalWeight
        ).toFixed(2),
      );
    }

    return options.baseRate;
  }

  applyPromotion(
    cart: Cart,
    _promotionCode: string,
    discountAmount: number,
    discountType: 'percentage' | 'fixed',
  ): number {
    const subtotal = cart.items.reduce(
      (total, item) => total + item.lineTotal.amount,
      0,
    );

    if (discountType === 'percentage') {
      return Number((subtotal * (discountAmount / 100)).toFixed(2));
    }

    return Math.min(discountAmount, subtotal);
  }

  validateCartForCheckout(cart: Cart): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (cart.items.length === 0) {
      errors.push('Cart is empty');
    }

    if (cart.items.length > 100) {
      errors.push('Cart exceeds maximum item limit (100)');
    }

    for (const item of cart.items) {
      if (item.quantity <= 0) {
        errors.push(`Invalid quantity for item ${item.productId}`);
      }
      if (item.quantity > 9999) {
        errors.push(`Item ${item.productId} exceeds maximum quantity (9999)`);
      }
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }
}
