import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';
import {
  DiscountType,
  RuleType,
  PromotionStatus,
} from '../../../domain/value-objects';

export interface PromotionRuleData {
  type: RuleType;
  value: unknown;
}

export interface PromotionUsageData {
  orderId: string;
  customerId: string;
  discountAmount: number;
  currency: string;
  appliedAt: string;
}

@Entity('promotions')
@Index(['code'], { unique: true })
@Index(['status'])
@Index(['startDate', 'endDate'])
export class PromotionEntity {
  @PrimaryColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 50, unique: true })
  code!: string;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'text', default: '' })
  description!: string;

  @Column({ type: 'varchar', length: 50 })
  discountType!: DiscountType;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  discountAmount!: number;

  @Column({ type: 'varchar', length: 3, nullable: true })
  discountCurrency?: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  discountMaxAmount?: number;

  @Column({ type: 'varchar', length: 20 })
  status!: PromotionStatus;

  @Column({ type: 'timestamptz' })
  startDate!: Date;

  @Column({ type: 'timestamptz' })
  endDate!: Date;

  @Column({ type: 'int', nullable: true })
  totalLimit?: number;

  @Column({ type: 'int', nullable: true })
  perCustomerLimit?: number;

  @Column({ type: 'boolean', default: false })
  stackable!: boolean;

  @Column({ type: 'int', default: 0 })
  priority!: number;

  @Column({ type: 'jsonb', default: '[]' })
  rules!: PromotionRuleData[];

  @Column({ type: 'jsonb', default: '[]' })
  usages!: PromotionUsageData[];

  @Column({ type: 'jsonb', default: '{}' })
  customerUsageCount!: Record<string, number>;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}
