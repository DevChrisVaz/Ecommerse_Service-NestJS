import {
  Entity,
  Column,
  PrimaryColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
  VersionColumn,
} from 'typeorm';
import { ReservationEntity } from './reservation.entity';

@Entity('stock_items')
export class StockItemEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column('uuid', { name: 'variant_id', unique: true })
  @Index()
  variantId: string;

  @Column({ length: 50 })
  @Index()
  sku: string;

  @Column({ type: 'integer', name: 'available_quantity', default: 0 })
  availableQuantity: number;

  @Column({ type: 'integer', name: 'reserved_quantity', default: 0 })
  reservedQuantity: number;

  @Column({ type: 'integer', name: 'low_stock_threshold', default: 10 })
  lowStockThreshold: number;

  @OneToMany(() => ReservationEntity, (r) => r.stockItem, {
    cascade: true,
    eager: true,
  })
  reservations: ReservationEntity[];

  @VersionColumn()
  version: number;

  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz', name: 'updated_at' })
  updatedAt: Date;
}
