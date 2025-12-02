import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { CartEntity } from './cart.entity';

@Entity('cart_items')
export class CartItemEntity {
  @PrimaryColumn('uuid')
  id!: string;

  @Column('uuid')
  cartId!: string;

  @Column('uuid')
  @Index()
  variantId!: string;

  @Column('uuid')
  productId!: string;

  @Column()
  productName!: string;

  @Column()
  variantName!: string;

  @Column()
  sku!: string;

  @Column('int')
  quantity!: number;

  @Column('decimal', { precision: 12, scale: 2 })
  unitPrice!: number;

  @Column()
  currency!: string;

  @Column({ type: 'timestamp' })
  addedAt!: Date;

  @ManyToOne(() => CartEntity, (cart) => cart.items, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'cartId' })
  cart!: CartEntity;
}
