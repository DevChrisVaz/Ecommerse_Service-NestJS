import {
  DiscountType,
  RuleType,
  PromotionStatus,
} from '../../../domain/value-objects';

export interface PromotionRuleResponseDto {
  type: RuleType;
  value: unknown;
}

export interface PromotionResponseDto {
  id: string;
  code: string;
  name: string;
  description: string;
  discountType: DiscountType;
  discountAmount: number;
  discountCurrency?: string;
  discountMaxAmount?: number;
  status: PromotionStatus;
  startDate: string;
  endDate: string;
  totalLimit: number | null;
  perCustomerLimit: number | null;
  totalUsageCount: number;
  stackable: boolean;
  priority: number;
  rules: PromotionRuleResponseDto[];
  createdAt: string;
  updatedAt: string;
}

export interface ApplicablePromotionResponseDto {
  promotionId: string;
  code: string;
  name: string;
  discountAmount: number;
  currency: string;
  stackable: boolean;
  priority: number;
}

export interface PromotionValidationResultResponseDto {
  valid: boolean;
  discountAmount?: number;
  error?: string;
}

export function mapPromotionToResponseDto(promotion: {
  id: { value: string };
  code: { value: string };
  name: string;
  description: string;
  discount: {
    type: DiscountType;
    amount: number;
    currency?: string;
    maxDiscount?: number;
  };
  status: PromotionStatus;
  startDate: Date;
  endDate: Date;
  usageLimit: {
    totalLimit: number | null;
    perCustomerLimit: number | null;
  };
  totalUsageCount: number;
  stackable: boolean;
  priority: number;
  rules: Array<{ type: RuleType; value: unknown }>;
  createdAt: Date;
  updatedAt: Date;
}): PromotionResponseDto {
  return {
    id: promotion.id.value,
    code: promotion.code.value,
    name: promotion.name,
    description: promotion.description,
    discountType: promotion.discount.type,
    discountAmount: promotion.discount.amount,
    discountCurrency: promotion.discount.currency,
    discountMaxAmount: promotion.discount.maxDiscount,
    status: promotion.status,
    startDate: promotion.startDate.toISOString(),
    endDate: promotion.endDate.toISOString(),
    totalLimit: promotion.usageLimit.totalLimit,
    perCustomerLimit: promotion.usageLimit.perCustomerLimit,
    totalUsageCount: promotion.totalUsageCount,
    stackable: promotion.stackable,
    priority: promotion.priority,
    rules: promotion.rules.map((r) => ({ type: r.type, value: r.value })),
    createdAt: promotion.createdAt.toISOString(),
    updatedAt: promotion.updatedAt.toISOString(),
  };
}
