import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { PriceListEntity } from './price-list.entity';

export interface PriceTierData {
  minQuantity: number;
  maxQuantity?: number;
  amount: number;
  currency: string;
}

@Entity('price_entries')
export class PriceEntryEntity {
  @PrimaryColumn('uuid')
  id!: string;

  @Column('uuid')
  priceListId!: string;

  @Column('uuid')
  variantId!: string;

  @Column('jsonb')
  tiers!: PriceTierData[];

  @ManyToOne(() => PriceListEntity, (priceList) => priceList.entries, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'priceListId' })
  priceList!: PriceListEntity;
}
