import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  VersionColumn,
} from 'typeorm';
import { PriceEntryEntity } from './price-entry.entity';

@Entity('price_lists')
export class PriceListEntity {
  @PrimaryColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column()
  type!: string;

  @Column()
  currency!: string;

  @Column('int')
  priority!: number;

  @Column({ type: 'timestamp', nullable: true })
  startDate?: Date;

  @Column({ type: 'timestamp', nullable: true })
  endDate?: Date;

  @Column('simple-array', { default: '' })
  customerGroupIds!: string[];

  @OneToMany(() => PriceEntryEntity, (entry) => entry.priceList, {
    cascade: true,
    eager: true,
  })
  entries!: PriceEntryEntity[];

  @VersionColumn()
  version!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
