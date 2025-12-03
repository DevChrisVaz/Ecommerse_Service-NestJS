import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual } from 'typeorm';
import { PromotionRepository } from '../../../domain/repositories';
import { Promotion } from '../../../domain/entities';
import {
  PromotionId,
  PromotionCode,
  DiscountValue,
  DiscountType,
  PromotionRule,
  UsageLimit,
  PromotionStatus,
  RuleType,
} from '../../../domain/value-objects';
import { PromotionEntity } from '../entities';

@Injectable()
export class TypeOrmPromotionRepository extends PromotionRepository {
  constructor(
    @InjectRepository(PromotionEntity)
    private readonly repository: Repository<PromotionEntity>,
  ) {
    super();
  }

  async save(promotion: Promotion): Promise<void> {
    const entity = this.toEntity(promotion);
    await this.repository.save(entity);
  }

  async findById(id: PromotionId): Promise<Promotion | null> {
    const entity = await this.repository.findOne({ where: { id: id.value } });
    if (!entity) {
      return null;
    }
    return this.toDomain(entity);
  }

  async findByCode(code: PromotionCode): Promise<Promotion | null> {
    const entity = await this.repository.findOne({
      where: { code: code.value },
    });
    if (!entity) {
      return null;
    }
    return this.toDomain(entity);
  }

  async findActive(): Promise<Promotion[]> {
    const now = new Date();
    const entities = await this.repository.find({
      where: {
        status: PromotionStatus.ACTIVE,
      },
    });
    // Filter by date range in memory (could also be done in query with more complex conditions)
    const activeEntities = entities.filter(
      (e) => e.startDate <= now && e.endDate >= now,
    );
    return activeEntities.map((e) => this.toDomain(e));
  }

  async findByStatus(status: PromotionStatus): Promise<Promotion[]> {
    const entities = await this.repository.find({ where: { status } });
    return entities.map((e) => this.toDomain(e));
  }

  async findExpiredActive(): Promise<Promotion[]> {
    const now = new Date();
    const entities = await this.repository.find({
      where: {
        status: PromotionStatus.ACTIVE,
        endDate: LessThanOrEqual(now),
      },
    });
    return entities.map((e) => this.toDomain(e));
  }

  async delete(id: PromotionId): Promise<void> {
    await this.repository.delete({ id: id.value });
  }

  private toEntity(promotion: Promotion): PromotionEntity {
    const entity = new PromotionEntity();
    entity.id = promotion.id.value;
    entity.code = promotion.code.value;
    entity.name = promotion.name;
    entity.description = promotion.description;
    entity.discountType = promotion.discount.type;
    entity.discountAmount = promotion.discount.amount;
    entity.discountCurrency = promotion.discount.currency;
    entity.discountMaxAmount = promotion.discount.maxDiscount;
    entity.status = promotion.status;
    entity.startDate = promotion.startDate;
    entity.endDate = promotion.endDate;
    entity.totalLimit = promotion.usageLimit.totalLimit ?? undefined;
    entity.perCustomerLimit =
      promotion.usageLimit.perCustomerLimit ?? undefined;
    entity.stackable = promotion.stackable;
    entity.priority = promotion.priority;
    entity.rules = promotion.rules.map((r) => ({
      type: r.type,
      value: r.value,
    }));
    entity.usages = []; // Usages stored separately for scalability
    entity.customerUsageCount = {};
    entity.createdAt = promotion.createdAt;
    entity.updatedAt = promotion.updatedAt;
    return entity;
  }

  private toDomain(entity: PromotionEntity): Promotion {
    // Recreate discount value
    let discount: DiscountValue;
    switch (entity.discountType) {
      case DiscountType.PERCENTAGE:
        discount = DiscountValue.percentage(
          Number(entity.discountAmount),
          entity.discountMaxAmount
            ? Number(entity.discountMaxAmount)
            : undefined,
        );
        break;
      case DiscountType.FIXED_AMOUNT:
        discount = DiscountValue.fixedAmount(
          Number(entity.discountAmount),
          entity.discountCurrency!,
        );
        break;
      case DiscountType.BOGO:
        discount = DiscountValue.buyOneGetOne();
        break;
      case DiscountType.FREE_SHIPPING:
        discount = DiscountValue.freeShipping();
        break;
      default:
        throw new Error(
          `Unknown discount type: ${String(entity.discountType)}`,
        );
    }

    // Recreate rules
    const rules = entity.rules.map((r) => this.createRule(r.type, r.value));

    // Recreate usage limit
    const usageLimit = UsageLimit.create(
      entity.totalLimit,
      entity.perCustomerLimit,
    );

    // Recreate usages map
    const customerUsageCount = new Map<string, number>(
      Object.entries(entity.customerUsageCount ?? {}),
    );

    return Promotion.reconstitute(PromotionId.create(entity.id), {
      code: PromotionCode.create(entity.code),
      name: entity.name,
      description: entity.description,
      discount,
      rules,
      usageLimit,
      status: entity.status,
      startDate: entity.startDate,
      endDate: entity.endDate,
      stackable: entity.stackable,
      priority: entity.priority,
      usages: (entity.usages ?? []).map((u) => ({
        orderId: u.orderId,
        customerId: u.customerId,
        discountAmount: u.discountAmount,
        currency: u.currency,
        appliedAt: new Date(u.appliedAt),
      })),
      customerUsageCount,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    });
  }

  private createRule(type: RuleType, value: unknown): PromotionRule {
    switch (type) {
      case RuleType.MINIMUM_AMOUNT: {
        const { amount, currency } = value as {
          amount: number;
          currency: string;
        };
        return PromotionRule.minimumAmount(amount, currency);
      }
      case RuleType.MINIMUM_QUANTITY:
        return PromotionRule.minimumQuantity(value as number);
      case RuleType.SPECIFIC_PRODUCTS:
        return PromotionRule.specificProducts(value as string[]);
      case RuleType.SPECIFIC_CATEGORIES:
        return PromotionRule.specificCategories(value as string[]);
      case RuleType.CUSTOMER_SEGMENT:
        return PromotionRule.customerSegment(value as string[]);
      case RuleType.FIRST_ORDER:
        return PromotionRule.firstOrderOnly();
      case RuleType.DATE_RANGE: {
        const { startDate, endDate } = value as {
          startDate: string;
          endDate: string;
        };
        return PromotionRule.dateRange(new Date(startDate), new Date(endDate));
      }
      default:
        throw new Error(`Unknown rule type: ${String(type)}`);
    }
  }
}
