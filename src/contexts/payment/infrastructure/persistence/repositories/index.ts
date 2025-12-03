import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from '../../../domain/entities/payment';
import {
  PaymentMethod,
  BillingAddress,
} from '../../../domain/entities/payment-method';
import { PaymentRepository } from '../../../domain/repositories/payment.repository';
import { PaymentMethodRepository } from '../../../domain/repositories/payment-method.repository';
import { PaymentStatus, CardBrand } from '../../../domain/value-objects';
import { PaymentEntity, PaymentMethodEntity } from '../entities';

@Injectable()
export class TypeOrmPaymentRepository extends PaymentRepository {
  constructor(
    @InjectRepository(PaymentEntity)
    private readonly repository: Repository<PaymentEntity>,
  ) {
    super();
  }

  async save(payment: Payment): Promise<void> {
    const entity = this.toEntity(payment);
    await this.repository.save(entity);
  }

  async findById(id: string): Promise<Payment | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findByOrderId(orderId: string): Promise<Payment[]> {
    const entities = await this.repository.find({
      where: { orderId },
      order: { createdAt: 'DESC' },
    });
    return entities.map((e) => this.toDomain(e));
  }

  async findByCustomerId(customerId: string): Promise<Payment[]> {
    const entities = await this.repository.find({
      where: { customerId },
      order: { createdAt: 'DESC' },
    });
    return entities.map((e) => this.toDomain(e));
  }

  async findByStatus(status: PaymentStatus): Promise<Payment[]> {
    const entities = await this.repository.find({
      where: { status },
      order: { createdAt: 'DESC' },
    });
    return entities.map((e) => this.toDomain(e));
  }

  async findByGatewayTransactionId(
    transactionId: string,
  ): Promise<Payment | null> {
    const entity = await this.repository.findOne({
      where: { gatewayTransactionId: transactionId },
    });
    return entity ? this.toDomain(entity) : null;
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }

  private toEntity(payment: Payment): PaymentEntity {
    const entity = new PaymentEntity();
    entity.id = payment.id.value;
    entity.orderId = payment.orderId;
    entity.customerId = payment.customerId;
    entity.amount = payment.amount.amount;
    entity.currency = payment.amount.currency;
    entity.status = payment.status;
    entity.paymentMethodId = payment.paymentMethodId || null;
    entity.gatewayId = payment.gatewayTransactionId?.gatewayId || null;
    entity.gatewayTransactionId =
      payment.gatewayTransactionId?.transactionId || null;
    entity.authorizationCode = payment.authorizationCode || null;
    entity.capturedAmount = payment.capturedAmount;
    entity.refunds = payment.refunds.map((r) => ({
      refundId: r.refundId,
      amount: r.amount,
      currency: r.currency,
      reason: r.reason,
      refundedAt: r.refundedAt.toISOString(),
      gatewayRefundId: r.gatewayRefundId,
    }));
    entity.errorCode = payment.errorCode || null;
    entity.errorMessage = payment.errorMessage || null;
    entity.metadata = payment.metadata;
    entity.createdAt = payment.createdAt;
    entity.updatedAt = payment.updatedAt;
    return entity;
  }

  private toDomain(entity: PaymentEntity): Payment {
    return Payment.reconstitute(
      entity.id,
      entity.orderId,
      entity.customerId,
      Number(entity.amount),
      entity.currency,
      entity.status,
      entity.paymentMethodId || undefined,
      entity.gatewayId || undefined,
      entity.gatewayTransactionId || undefined,
      entity.authorizationCode || undefined,
      Number(entity.capturedAmount),
      entity.refunds.map((r) => ({
        refundId: r.refundId,
        amount: r.amount,
        currency: r.currency,
        reason: r.reason,
        refundedAt: new Date(r.refundedAt),
        gatewayRefundId: r.gatewayRefundId,
      })),
      entity.errorCode || undefined,
      entity.errorMessage || undefined,
      entity.metadata,
      entity.createdAt,
      entity.updatedAt,
    );
  }
}

@Injectable()
export class TypeOrmPaymentMethodRepository extends PaymentMethodRepository {
  constructor(
    @InjectRepository(PaymentMethodEntity)
    private readonly repository: Repository<PaymentMethodEntity>,
  ) {
    super();
  }

  async save(paymentMethod: PaymentMethod): Promise<void> {
    const entity = this.toEntity(paymentMethod);
    await this.repository.save(entity);
  }

  async findById(id: string): Promise<PaymentMethod | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findByCustomerId(customerId: string): Promise<PaymentMethod[]> {
    const entities = await this.repository.find({
      where: { customerId },
      order: { createdAt: 'DESC' },
    });
    return entities.map((e) => this.toDomain(e));
  }

  async findDefaultByCustomerId(
    customerId: string,
  ): Promise<PaymentMethod | null> {
    const entity = await this.repository.findOne({
      where: { customerId, isDefault: true, isActive: true },
    });
    return entity ? this.toDomain(entity) : null;
  }

  async findActiveByCustomerId(customerId: string): Promise<PaymentMethod[]> {
    const entities = await this.repository.find({
      where: { customerId, isActive: true },
      order: { isDefault: 'DESC', createdAt: 'DESC' },
    });
    return entities.map((e) => this.toDomain(e));
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }

  private toEntity(method: PaymentMethod): PaymentMethodEntity {
    const entity = new PaymentMethodEntity();
    entity.id = method.id.value;
    entity.customerId = method.customerId;
    entity.type = method.type;
    entity.gatewayToken = method.gatewayToken;
    entity.cardBrand = method.cardInfo?.brand || null;
    entity.cardLast4 = method.cardInfo?.last4 || null;
    entity.cardExpiryMonth = method.cardInfo?.expiryMonth || null;
    entity.cardExpiryYear = method.cardInfo?.expiryYear || null;
    entity.cardHolderName = method.cardInfo?.holderName || null;
    entity.billingAddress = method.billingAddress || null;
    entity.isDefault = method.isDefault;
    entity.isActive = method.isActive;
    entity.createdAt = method.createdAt;
    entity.updatedAt = method.updatedAt;
    return entity;
  }

  private toDomain(entity: PaymentMethodEntity): PaymentMethod {
    let cardInfo:
      | {
          brand: CardBrand;
          last4: string;
          expiryMonth: number;
          expiryYear: number;
          holderName?: string;
        }
      | undefined;

    if (
      entity.cardBrand &&
      entity.cardLast4 &&
      entity.cardExpiryMonth &&
      entity.cardExpiryYear
    ) {
      cardInfo = {
        brand: entity.cardBrand,
        last4: entity.cardLast4,
        expiryMonth: entity.cardExpiryMonth,
        expiryYear: entity.cardExpiryYear,
        holderName: entity.cardHolderName || undefined,
      };
    }

    return PaymentMethod.reconstitute(
      entity.id,
      entity.customerId,
      entity.type,
      entity.gatewayToken,
      cardInfo,
      entity.billingAddress as BillingAddress | undefined,
      entity.isDefault,
      entity.isActive,
      entity.createdAt,
      entity.updatedAt,
    );
  }
}
