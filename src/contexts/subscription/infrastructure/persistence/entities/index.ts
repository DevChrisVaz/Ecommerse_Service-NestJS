import {
  Entity,
  Column,
  PrimaryColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import {
  SubscriptionStatus,
  BillingInterval,
} from '../../../domain/value-objects';

@Entity('subscription_items')
export class SubscriptionItemEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column('uuid')
  subscriptionId: string;

  @Column('uuid')
  productId: string;

  @Column('uuid', { nullable: true })
  variantId: string | null;

  @Column()
  name: string;

  @Column('int')
  quantity: number;

  @Column('decimal', { precision: 12, scale: 2 })
  unitPrice: number;

  @Column({ length: 3 })
  currency: string;

  @Column('jsonb', { default: '{}' })
  metadata: Record<string, unknown>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => SubscriptionEntity, (sub) => sub.items)
  @JoinColumn({ name: 'subscriptionId' })
  subscription: SubscriptionEntity;
}

@Entity('subscriptions')
@Index(['customerId'])
@Index(['status'])
@Index(['nextBillingDate'])
export class SubscriptionEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column('uuid')
  customerId: string;

  @Column('uuid')
  planId: string;

  @Column()
  planName: string;

  @Column({
    type: 'enum',
    enum: SubscriptionStatus,
    default: SubscriptionStatus.TRIALING,
  })
  status: SubscriptionStatus;

  @Column({
    type: 'enum',
    enum: BillingInterval,
  })
  billingInterval: BillingInterval;

  @Column('int', { default: 1 })
  billingIntervalCount: number;

  @Column('decimal', { precision: 12, scale: 2 })
  priceAmount: number;

  @Column({ length: 3 })
  priceCurrency: string;

  @Column('jsonb', { nullable: true })
  trial: {
    days: number;
    startDate: string;
    endDate: string;
  } | null;

  @Column('jsonb', { nullable: true })
  currentPeriod: {
    startDate: string;
    endDate: string;
  } | null;

  @Column('uuid', { nullable: true })
  paymentMethodId: string | null;

  @Column('int', { default: 0 })
  paymentRetryCount: number;

  @Column({ type: 'timestamp', nullable: true })
  nextBillingDate: Date | null;

  @Column('jsonb', { nullable: true })
  cancellation: {
    reason: string;
    cancelledAt: string;
    effectiveAt: string;
    feedback?: string;
  } | null;

  @Column('jsonb', { nullable: true })
  pauseDetails: {
    reason: string;
    pausedAt: string;
    resumeAt?: string;
  } | null;

  @Column('jsonb', { default: '{}' })
  metadata: Record<string, unknown>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => SubscriptionItemEntity, (item) => item.subscription, {
    cascade: true,
    eager: true,
  })
  items: SubscriptionItemEntity[];
}
