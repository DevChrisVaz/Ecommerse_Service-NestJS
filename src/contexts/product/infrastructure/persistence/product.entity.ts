import {
  Entity,
  Column,
  PrimaryColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToMany,
  JoinTable,
  Index,
} from 'typeorm';
import { ProductStatus } from '../../domain/value-objects/product-status';
import { ProductVariantEntity } from './product-variant.entity';

/**
 * TypeORM entity for Product persistence.
 */
@Entity('products')
export class ProductEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ length: 200 })
  @Index()
  name: string;

  @Column({ type: 'text' })
  description: string;

  @Column({
    type: 'enum',
    enum: ProductStatus,
    default: ProductStatus.DRAFT,
  })
  @Index()
  status: ProductStatus;

  @Column('uuid', { array: true, default: [] })
  categoryIds: string[];

  @OneToMany(() => ProductVariantEntity, (variant) => variant.product, {
    cascade: true,
    eager: true,
  })
  variants: ProductVariantEntity[];

  @Column({ default: 0 })
  version: number;

  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz', name: 'updated_at' })
  updatedAt: Date;
}
