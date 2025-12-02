import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { OrderEntity } from './order.entity';

@Entity('order_notes')
export class OrderNoteEntity {
  @PrimaryColumn('uuid')
  id!: string;

  @Column('uuid')
  orderId!: string;

  @Column('text')
  content!: string;

  @Column()
  isInternal!: boolean;

  @Column()
  addedBy!: string;

  @Column({ type: 'timestamp' })
  addedAt!: Date;

  @ManyToOne(() => OrderEntity, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'orderId' })
  order!: OrderEntity;
}
