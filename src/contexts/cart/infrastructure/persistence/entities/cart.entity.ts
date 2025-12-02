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
import { CartItemEntity } from './cart-item.entity';

@Entity('carts')
export class CartEntity {
  @PrimaryColumn('uuid')
  id!: string;

  @Column({ nullable: true })
  @Index()
  customerId?: string;

  @Column()
  @Index()
  sessionId!: string;

  @Column()
  status!: string;

  @Column()
  currency!: string;

  @Column('decimal', { precision: 12, scale: 2 })
  subtotal!: number;

  @Column('decimal', { precision: 12, scale: 2 })
  discount!: number;

  @Column('decimal', { precision: 12, scale: 2 })
  tax!: number;

  @Column('decimal', { precision: 12, scale: 2 })
  total!: number;

  @Column('simple-array', { default: '' })
  appliedPromotionIds!: string[];

  @Column({ type: 'timestamp' })
  expiresAt!: Date;

  @OneToMany(() => CartItemEntity, (item) => item.cart, {
    cascade: true,
    eager: true,
  })
  items!: CartItemEntity[];

  @VersionColumn()
  version!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
