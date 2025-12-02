import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  Index,
} from 'typeorm';
import { OrderEntity } from './order.entity';

@Entity('order_events')
export class OrderEventEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column('uuid')
  @Index()
  orderId!: string;

  @Column()
  eventType!: string;

  @Column('jsonb')
  payload!: Record<string, unknown>;

  @Column('int')
  version!: number;

  @CreateDateColumn()
  occurredOn!: Date;

  @ManyToOne(() => OrderEntity, (order) => order.events, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'orderId' })
  order!: OrderEntity;
}
