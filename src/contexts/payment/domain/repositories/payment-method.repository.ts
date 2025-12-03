import { PaymentMethod } from '../entities/payment-method';

export abstract class PaymentMethodRepository {
  abstract save(paymentMethod: PaymentMethod): Promise<void>;
  abstract findById(id: string): Promise<PaymentMethod | null>;
  abstract findByCustomerId(customerId: string): Promise<PaymentMethod[]>;
  abstract findDefaultByCustomerId(
    customerId: string,
  ): Promise<PaymentMethod | null>;
  abstract findActiveByCustomerId(customerId: string): Promise<PaymentMethod[]>;
  abstract delete(id: string): Promise<void>;
}
