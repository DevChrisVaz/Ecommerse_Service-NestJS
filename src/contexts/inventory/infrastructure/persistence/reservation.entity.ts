import {
  Entity,
  Column,
  PrimaryColumn,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { StockItemEntity } from './stock-item.entity';
import { ReservationStatus } from '../../domain/entities/reservation';

@Entity('reservations')
export class ReservationEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column('uuid', { name: 'stock_item_id' })
  @Index()
  stockItemId: string;

  @ManyToOne(() => StockItemEntity, (s) => s.reservations, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'stock_item_id' })
  stockItem: StockItemEntity;

  @Column({ type: 'integer' })
  quantity: number;

  @Column('uuid', { name: 'order_id', nullable: true })
  @Index()
  orderId: string | null;

  @Column('uuid', { name: 'cart_id', nullable: true })
  @Index()
  cartId: string | null;

  @Column({
    type: 'enum',
    enum: ReservationStatus,
    default: ReservationStatus.ACTIVE,
  })
  @Index()
  status: ReservationStatus;

  @Column({ type: 'timestamptz', name: 'expires_at' })
  @Index()
  expiresAt: Date;

  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @Column({ type: 'timestamptz', name: 'confirmed_at', nullable: true })
  confirmedAt: Date | null;

  @Column({ type: 'timestamptz', name: 'released_at', nullable: true })
  releasedAt: Date | null;
}
