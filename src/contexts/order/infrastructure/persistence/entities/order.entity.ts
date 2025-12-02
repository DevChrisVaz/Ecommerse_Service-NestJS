import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  VersionColumn,
  Index,
} from 'typeorm';
import { OrderItemEntity } from './order-item.entity';
import { OrderEventEntity } from './order-event.entity';

@Entity('orders')
export class OrderEntity {
  @PrimaryColumn('uuid')
  id!: string;

  @Column('uuid')
  @Index()
  customerId!: string;

  @Column('uuid')
  cartId!: string;

  @Column()
  @Index()
  status!: string;

  // Shipping Address
  @Column()
  recipientName!: string;

  @Column()
  street!: string;

  @Column()
  city!: string;

  @Column()
  state!: string;

  @Column()
  postalCode!: string;

  @Column()
  country!: string;

  @Column({ nullable: true })
  phone?: string;

  // Totals
  @Column('decimal', { precision: 12, scale: 2 })
  subtotal!: number;

  @Column('decimal', { precision: 12, scale: 2 })
  discount!: number;

  @Column('decimal', { precision: 12, scale: 2 })
  shipping!: number;

  @Column('decimal', { precision: 12, scale: 2 })
  tax!: number;

  @Column('decimal', { precision: 12, scale: 2 })
  total!: number;

  @Column()
  currency!: string;

  @Column('simple-array', { default: '' })
  promotionIds!: string[];

  // Payment info
  @Column({ nullable: true })
  paymentId?: string;

  @Column('decimal', { precision: 12, scale: 2, nullable: true })
  paymentAmount?: number;

  @Column({ nullable: true })
  paymentCurrency?: string;

  @Column({ nullable: true })
  paymentMethod?: string;

  @Column({ type: 'timestamp', nullable: true })
  paidAt?: Date;

  // Shipping info
  @Column({ nullable: true })
  trackingNumber?: string;

  @Column({ nullable: true })
  carrier?: string;

  @Column({ type: 'timestamp', nullable: true })
  shippedAt?: Date;

  @Column({ type: 'timestamp', nullable: true })
  estimatedDeliveryDate?: Date;

  @Column({ type: 'timestamp', nullable: true })
  deliveredAt?: Date;

  @Column({ nullable: true })
  signedBy?: string;

  // Cancellation
  @Column({ nullable: true })
  cancelReason?: string;

  @Column({ nullable: true })
  cancelledBy?: string;

  @Column({ type: 'timestamp', nullable: true })
  cancelledAt?: Date;

  // Refund
  @Column({ nullable: true })
  refundId?: string;

  @Column('decimal', { precision: 12, scale: 2, nullable: true })
  refundAmount?: number;

  @Column({ nullable: true })
  refundReason?: string;

  @Column({ type: 'timestamp', nullable: true })
  refundedAt?: Date;

  @OneToMany(() => OrderItemEntity, (item) => item.order, {
    cascade: true,
    eager: true,
  })
  items!: OrderItemEntity[];

  @OneToMany(() => OrderEventEntity, (event) => event.order)
  events!: OrderEventEntity[];

  @VersionColumn()
  version!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
