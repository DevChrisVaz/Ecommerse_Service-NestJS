import { BaseQuery } from '../../../../shared/application';
import { PaymentDto, PaymentMethodDto } from '../dtos';

export class GetPaymentQuery extends BaseQuery<PaymentDto | null> {
  constructor(public readonly paymentId: string) {
    super();
  }
}

export class GetPaymentsByOrderQuery extends BaseQuery<PaymentDto[]> {
  constructor(public readonly orderId: string) {
    super();
  }
}

export class GetPaymentsByCustomerQuery extends BaseQuery<PaymentDto[]> {
  constructor(
    public readonly customerId: string,
    public readonly limit?: number,
    public readonly offset?: number,
  ) {
    super();
  }
}

export class GetPaymentMethodsQuery extends BaseQuery<PaymentMethodDto[]> {
  constructor(public readonly customerId: string) {
    super();
  }
}

export class GetPaymentMethodQuery extends BaseQuery<PaymentMethodDto | null> {
  constructor(public readonly paymentMethodId: string) {
    super();
  }
}
