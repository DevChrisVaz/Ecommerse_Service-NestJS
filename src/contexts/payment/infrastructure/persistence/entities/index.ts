import {
  Entity,
  Column,
  PrimaryColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';
import {
  PaymentStatus,
  PaymentMethodType,
  CardBrand,
} from '../../../domain/value-objects';

@Entity('payments')
@Index(['orderId'])
@Index(['customerId'])
@Index(['status'])
@Index(['gatewayTransactionId'])
export class PaymentEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column('uuid')
  orderId: string;

  @Column('uuid')
  customerId: string;

  @Column('decimal', { precision: 12, scale: 2 })
  amount: number;

  @Column({ length: 3 })
  currency: string;

  @Column({
    type: 'enum',
    enum: PaymentStatus,
    default: PaymentStatus.PENDING,
  })
  status: PaymentStatus;

  @Column('uuid', { nullable: true })
  paymentMethodId: string | null;

  @Column('varchar', { nullable: true })
  gatewayId: string | null;

  @Column('varchar', { nullable: true })
  gatewayTransactionId: string | null;

  @Column('varchar', { nullable: true })
  authorizationCode: string | null;

  @Column('decimal', { precision: 12, scale: 2, default: 0 })
  capturedAmount: number;

  @Column('jsonb', { default: '[]' })
  refunds: Array<{
    refundId: string;
    amount: number;
    currency: string;
    reason: string;
    refundedAt: string;
    gatewayRefundId?: string;
  }>;

  @Column('varchar', { nullable: true })
  errorCode: string | null;

  @Column('text', { nullable: true })
  errorMessage: string | null;

  @Column('jsonb', { default: '{}' })
  metadata: Record<string, unknown>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('payment_methods')
@Index(['customerId'])
@Index(['customerId', 'isActive'])
@Index(['customerId', 'isDefault'])
export class PaymentMethodEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column('uuid')
  customerId: string;

  @Column({
    type: 'enum',
    enum: PaymentMethodType,
  })
  type: PaymentMethodType;

  @Column('varchar')
  gatewayToken: string;

  @Column({
    type: 'enum',
    enum: CardBrand,
    nullable: true,
  })
  cardBrand: CardBrand | null;

  @Column('varchar', { length: 4, nullable: true })
  cardLast4: string | null;

  @Column({ type: 'smallint', nullable: true })
  cardExpiryMonth: number | null;

  @Column({ type: 'smallint', nullable: true })
  cardExpiryYear: number | null;

  @Column('varchar', { nullable: true })
  cardHolderName: string | null;

  @Column('jsonb', { nullable: true })
  billingAddress: {
    line1: string;
    line2?: string;
    city: string;
    state?: string;
    postalCode: string;
    country: string;
  } | null;

  @Column('boolean', { default: false })
  isDefault: boolean;

  @Column('boolean', { default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
