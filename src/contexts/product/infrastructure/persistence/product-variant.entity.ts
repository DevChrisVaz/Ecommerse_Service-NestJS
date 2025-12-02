import {
  Entity,
  Column,
  PrimaryColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { ProductEntity } from './product.entity';

/**
 * TypeORM entity for ProductVariant persistence.
 */
@Entity('product_variants')
export class ProductVariantEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column('uuid', { name: 'product_id' })
  @Index()
  productId: string;

  @ManyToOne(() => ProductEntity, (product) => product.variants, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'product_id' })
  product: ProductEntity;

  @Column({ length: 50, unique: true })
  @Index()
  sku: string;

  @Column({ type: 'jsonb' })
  attributes: Record<string, string>;

  @Column({ type: 'integer', name: 'base_price_amount' })
  basePriceAmount: number;

  @Column({ length: 3, name: 'base_price_currency' })
  basePriceCurrency: string;

  @Column({ default: true, name: 'is_active' })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz', name: 'updated_at' })
  updatedAt: Date;
}
