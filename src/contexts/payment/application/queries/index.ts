import { BaseQuery } from '../../../../shared/application';
import {
  PaymentResponseDto,
  PaymentMethodResponseDto,
} from '../../infrastructure/api/dto';

export class GetPaymentQuery extends BaseQuery<PaymentResponseDto | null> {
  constructor(public readonly paymentId: string) {
    super();
  }
}

export class GetPaymentsByOrderQuery extends BaseQuery<PaymentResponseDto[]> {
  constructor(public readonly orderId: string) {
    super();
  }
}

export class GetPaymentsByCustomerQuery extends BaseQuery<
  PaymentResponseDto[]
> {
  constructor(
    public readonly customerId: string,
    public readonly limit?: number,
    public readonly offset?: number,
  ) {
    super();
  }
}

export class GetPaymentMethodsQuery extends BaseQuery<
  PaymentMethodResponseDto[]
> {
  constructor(public readonly customerId: string) {
    super();
  }
}

export class GetPaymentMethodQuery extends BaseQuery<PaymentMethodResponseDto | null> {
  constructor(public readonly paymentMethodId: string) {
    super();
  }
}
