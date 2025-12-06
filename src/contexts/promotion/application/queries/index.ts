import { BaseQuery } from '../../../../shared/application';
import {
  PromotionResponseDto,
  ApplicablePromotionResponseDto,
} from '../../infrastructure/api/dto';

export class GetPromotionQuery extends BaseQuery<PromotionResponseDto | null> {
  constructor(public readonly promotionId: string) {
    super();
  }
}

export class GetPromotionByCodeQuery extends BaseQuery<PromotionResponseDto | null> {
  constructor(public readonly code: string) {
    super();
  }
}

export class ListActivePromotionsQuery extends BaseQuery<
  PromotionResponseDto[]
> {
  constructor() {
    super();
  }
}

export class ValidatePromotionCodeQuery extends BaseQuery<{
  valid: boolean;
  discountAmount?: number;
  error?: string;
}> {
  constructor(
    public readonly code: string,
    public readonly cartItems: Array<{
      productId: string;
      variantId: string;
      categoryIds: string[];
      quantity: number;
      unitPrice: number;
      currency: string;
    }>,
    public readonly customerId: string,
    public readonly isFirstOrder?: boolean,
    public readonly customerSegmentIds?: string[],
  ) {
    super();
  }
}

export class GetApplicablePromotionsQuery extends BaseQuery<
  ApplicablePromotionResponseDto[]
> {
  constructor(
    public readonly cartItems: Array<{
      productId: string;
      variantId: string;
      categoryIds: string[];
      quantity: number;
      unitPrice: number;
      currency: string;
    }>,
    public readonly customerId: string,
    public readonly isFirstOrder?: boolean,
    public readonly customerSegmentIds?: string[],
  ) {
    super();
  }
}
