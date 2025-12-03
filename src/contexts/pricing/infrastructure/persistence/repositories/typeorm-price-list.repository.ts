import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PriceList } from '../../../domain/entities/price-list';
import { PriceListRepository } from '../../../domain/repositories/price-list.repository';
import {
  PriceListId,
  PriceEntryId,
  PriceListType,
  PriceTier,
} from '../../../domain/value-objects';
import { PriceListEntity } from '../entities/price-list.entity';
import { PriceEntryEntity } from '../entities/price-entry.entity';
import { Money } from '../../../../../shared/domain/money';

@Injectable()
export class TypeOrmPriceListRepository extends PriceListRepository {
  constructor(
    @InjectRepository(PriceListEntity)
    private readonly priceListRepo: Repository<PriceListEntity>,
    @InjectRepository(PriceEntryEntity)
    private readonly priceEntryRepo: Repository<PriceEntryEntity>,
  ) {
    super();
  }

  async findById(id: PriceListId): Promise<PriceList | null> {
    const entity = await this.priceListRepo.findOne({
      where: { id: id.value },
      relations: ['entries'],
    });

    if (!entity) return null;
    return this.toDomain(entity);
  }

  async save(priceList: PriceList): Promise<void> {
    const entity = this.toEntity(priceList);

    // Delete existing entries and save new ones
    await this.priceEntryRepo.delete({ priceListId: entity.id });
    await this.priceListRepo.save(entity);
  }

  async delete(id: PriceListId): Promise<void> {
    await this.priceListRepo.delete({ id: id.value });
  }

  async findAll(): Promise<PriceList[]> {
    const entities = await this.priceListRepo.find({
      relations: ['entries'],
    });

    return entities.map((e) => this.toDomain(e));
  }

  async findApplicable(params: {
    currency?: string;
    customerGroupId?: string;
    date?: Date;
  }): Promise<PriceList[]> {
    const queryBuilder = this.priceListRepo
      .createQueryBuilder('pl')
      .leftJoinAndSelect('pl.entries', 'entries');

    if (params.currency) {
      queryBuilder.andWhere('pl.currency = :currency', {
        currency: params.currency,
      });
    }

    if (params.date) {
      queryBuilder.andWhere(
        '(pl.startDate IS NULL OR pl.startDate <= :date) AND (pl.endDate IS NULL OR pl.endDate >= :date)',
        { date: params.date },
      );
    }

    const entities = await queryBuilder.getMany();

    // Filter by customer group in application layer (since it's stored as simple-array)
    return entities
      .map((e) => this.toDomain(e))
      .filter((pl) => pl.appliesToCustomerGroup(params.customerGroupId));
  }

  async findByVariantId(variantId: string): Promise<PriceList[]> {
    const entries = await this.priceEntryRepo.find({
      where: { variantId },
      relations: ['priceList', 'priceList.entries'],
    });

    const uniquePriceLists = new Map<string, PriceListEntity>();
    for (const entry of entries) {
      if (entry.priceList) {
        uniquePriceLists.set(entry.priceList.id, entry.priceList);
      }
    }

    return Array.from(uniquePriceLists.values()).map((e) => this.toDomain(e));
  }

  private toDomain(entity: PriceListEntity): PriceList {
    const entries = new Map<
      string,
      {
        id: PriceEntryId;
        variantId: string;
        basePrice: Money;
        tiers: PriceTier[];
        isActive: boolean;
      }
    >();

    for (const entry of entity.entries ?? []) {
      const baseTier =
        entry.tiers.find((t) => t.minQuantity === 1) ?? entry.tiers[0];
      const basePrice = Money.create(
        baseTier?.amount ?? 0,
        baseTier?.currency ?? entity.currency,
      );

      const tiers = entry.tiers
        .filter((t) => t.minQuantity > 1)
        .map((t) =>
          PriceTier.create({
            minQuantity: t.minQuantity,
            maxQuantity: t.maxQuantity,
            priceAmount: t.amount,
            currency: t.currency,
          }),
        );

      entries.set(entry.variantId, {
        id: PriceEntryId.create(entry.id),
        variantId: entry.variantId,
        basePrice,
        tiers,
        isActive: true,
      });
    }

    return PriceList.reconstitute(PriceListId.create(entity.id), {
      name: entity.name,
      type: entity.type as PriceListType,
      currency: entity.currency,
      priority: entity.priority,
      isActive: true,
      validFrom: entity.startDate ?? null,
      validUntil: entity.endDate ?? null,
      customerGroupIds: entity.customerGroupIds ?? [],
      entries,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    });
  }

  private toEntity(priceList: PriceList): PriceListEntity {
    const entity = new PriceListEntity();
    entity.id = priceList.id.value;
    entity.name = priceList.name;
    entity.type = priceList.type.toString();
    entity.currency = priceList.currency;
    entity.priority = priceList.priority;
    entity.startDate = priceList.validFrom ?? undefined;
    entity.endDate = priceList.validUntil ?? undefined;
    entity.customerGroupIds = priceList.customerGroupIds;
    entity.createdAt = priceList.createdAt;
    entity.updatedAt = priceList.updatedAt;

    entity.entries = priceList.entries.map((entry) => {
      const entryEntity = new PriceEntryEntity();
      entryEntity.id = entry.id.value;
      entryEntity.priceListId = priceList.id.value;
      entryEntity.variantId = entry.variantId;
      entryEntity.tiers = [
        {
          minQuantity: 1,
          amount: entry.basePrice.amount,
          currency: entry.basePrice.currency,
        },
        ...entry.tiers.map((t) => ({
          minQuantity: t.minQuantity,
          maxQuantity: t.maxQuantity ?? undefined,
          amount: t.priceAmount,
          currency: t.currency,
        })),
      ];
      return entryEntity;
    });

    return entity;
  }
}
