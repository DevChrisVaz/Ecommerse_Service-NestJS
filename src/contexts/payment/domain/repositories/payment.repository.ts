import { Payment } from '../entities/payment';
import { PaymentStatus } from '../value-objects';

export abstract class PaymentRepository {
  abstract save(payment: Payment): Promise<void>;
  abstract findById(id: string): Promise<Payment | null>;
  abstract findByOrderId(orderId: string): Promise<Payment[]>;
  abstract findByCustomerId(customerId: string): Promise<Payment[]>;
  abstract findByStatus(status: PaymentStatus): Promise<Payment[]>;
  abstract findByGatewayTransactionId(
    transactionId: string,
  ): Promise<Payment | null>;
  abstract delete(id: string): Promise<void>;
}
