import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual, In } from 'typeorm';
import { Subscription } from '../../../domain/entities/subscription';
import { SubscriptionItem } from '../../../domain/entities/subscription-item';
import { SubscriptionRepository } from '../../../domain/repositories';
import {
  SubscriptionStatus,
  CancellationDetails,
  PauseDetails,
} from '../../../domain/value-objects';
import { SubscriptionEntity, SubscriptionItemEntity } from '../entities';

@Injectable()
export class TypeOrmSubscriptionRepository extends SubscriptionRepository {
  constructor(
    @InjectRepository(SubscriptionEntity)
    private readonly repository: Repository<SubscriptionEntity>,
  ) {
    super();
  }

  async save(subscription: Subscription): Promise<void> {
    const entity = this.toEntity(subscription);
    await this.repository.save(entity);
  }

  async findById(id: string): Promise<Subscription | null> {
    const entity = await this.repository.findOne({
      where: { id },
      relations: ['items'],
    });
    return entity ? this.toDomain(entity) : null;
  }

  async findByCustomerId(customerId: string): Promise<Subscription[]> {
    const entities = await this.repository.find({
      where: { customerId },
      relations: ['items'],
      order: { createdAt: 'DESC' },
    });
    return entities.map((e) => this.toDomain(e));
  }

  async findByStatus(status: SubscriptionStatus): Promise<Subscription[]> {
    const entities = await this.repository.find({
      where: { status },
      relations: ['items'],
      order: { createdAt: 'DESC' },
    });
    return entities.map((e) => this.toDomain(e));
  }

  async findActiveByCustomerId(customerId: string): Promise<Subscription[]> {
    const entities = await this.repository.find({
      where: {
        customerId,
        status: In([SubscriptionStatus.ACTIVE, SubscriptionStatus.TRIALING]),
      },
      relations: ['items'],
      order: { createdAt: 'DESC' },
    });
    return entities.map((e) => this.toDomain(e));
  }

  async findDueForRenewal(beforeDate: Date): Promise<Subscription[]> {
    const entities = await this.repository.find({
      where: {
        status: SubscriptionStatus.ACTIVE,
        nextBillingDate: LessThanOrEqual(beforeDate),
      },
      relations: ['items'],
    });
    return entities.map((e) => this.toDomain(e));
  }

  async findTrialEndingSoon(withinDays: number): Promise<Subscription[]> {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + withinDays);

    const entities = await this.repository
      .createQueryBuilder('subscription')
      .leftJoinAndSelect('subscription.items', 'items')
      .where('subscription.status = :status', {
        status: SubscriptionStatus.TRIALING,
      })
      .andWhere('subscription.nextBillingDate <= :futureDate', { futureDate })
      .getMany();

    return entities.map((e) => this.toDomain(e));
  }

  async findPastDue(): Promise<Subscription[]> {
    const entities = await this.repository.find({
      where: { status: SubscriptionStatus.PAST_DUE },
      relations: ['items'],
    });
    return entities.map((e) => this.toDomain(e));
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }

  private toEntity(subscription: Subscription): SubscriptionEntity {
    const entity = new SubscriptionEntity();
    entity.id = subscription.id.value;
    entity.customerId = subscription.customerId;
    entity.planId = subscription.planId;
    entity.planName = subscription.planName;
    entity.status = subscription.status;
    entity.billingInterval = subscription.billingCycle.interval;
    entity.billingIntervalCount = subscription.billingCycle.intervalCount;
    entity.priceAmount = subscription.price.amount;
    entity.priceCurrency = subscription.price.currency;
    entity.trial = subscription.trial
      ? {
          days: subscription.trial.days,
          startDate: subscription.trial.startDate.toISOString(),
          endDate: subscription.trial.endDate.toISOString(),
        }
      : null;
    entity.currentPeriod = subscription.currentPeriod
      ? {
          startDate: subscription.currentPeriod.startDate.toISOString(),
          endDate: subscription.currentPeriod.endDate.toISOString(),
        }
      : null;
    entity.paymentMethodId = subscription.paymentMethodId || null;
    entity.paymentRetryCount = subscription.paymentRetryCount;
    entity.nextBillingDate = subscription.nextBillingDate || null;
    entity.cancellation = subscription.cancellation
      ? {
          reason: subscription.cancellation.reason,
          cancelledAt: subscription.cancellation.cancelledAt.toISOString(),
          effectiveAt: subscription.cancellation.effectiveAt.toISOString(),
          feedback: subscription.cancellation.feedback,
        }
      : null;
    entity.pauseDetails = subscription.pauseDetails
      ? {
          reason: subscription.pauseDetails.reason,
          pausedAt: subscription.pauseDetails.pausedAt.toISOString(),
          resumeAt: subscription.pauseDetails.resumeAt?.toISOString(),
        }
      : null;
    entity.metadata = subscription.metadata;
    entity.createdAt = subscription.createdAt;
    entity.updatedAt = subscription.updatedAt;
    entity.items = subscription.items.map((item) =>
      this.toItemEntity(item, subscription.id.value),
    );
    return entity;
  }

  private toItemEntity(
    item: SubscriptionItem,
    subscriptionId: string,
  ): SubscriptionItemEntity {
    const entity = new SubscriptionItemEntity();
    entity.id = item.id.value;
    entity.subscriptionId = subscriptionId;
    entity.productId = item.productId;
    entity.variantId = item.variantId || null;
    entity.name = item.name;
    entity.quantity = item.quantity;
    entity.unitPrice = item.unitPrice;
    entity.currency = item.currency;
    entity.metadata = item.metadata;
    entity.createdAt = item.createdAt;
    entity.updatedAt = item.updatedAt;
    return entity;
  }

  private toDomain(entity: SubscriptionEntity): Subscription {
    const items = (entity.items || []).map((itemEntity) =>
      SubscriptionItem.reconstitute(
        itemEntity.id,
        itemEntity.productId,
        itemEntity.variantId || undefined,
        itemEntity.name,
        itemEntity.quantity,
        Number(itemEntity.unitPrice),
        itemEntity.currency,
        itemEntity.metadata,
        itemEntity.createdAt,
        itemEntity.updatedAt,
      ),
    );

    let cancellation: CancellationDetails | undefined;
    if (entity.cancellation) {
      cancellation = {
        reason: entity.cancellation.reason,
        cancelledAt: new Date(entity.cancellation.cancelledAt),
        effectiveAt: new Date(entity.cancellation.effectiveAt),
        feedback: entity.cancellation.feedback,
      };
    }

    let pauseDetails: PauseDetails | undefined;
    if (entity.pauseDetails) {
      pauseDetails = {
        reason: entity.pauseDetails.reason,
        pausedAt: new Date(entity.pauseDetails.pausedAt),
        resumeAt: entity.pauseDetails.resumeAt
          ? new Date(entity.pauseDetails.resumeAt)
          : undefined,
      };
    }

    return Subscription.reconstitute(
      entity.id,
      entity.customerId,
      entity.planId,
      entity.planName,
      entity.status,
      entity.billingInterval,
      entity.billingIntervalCount,
      Number(entity.priceAmount),
      entity.priceCurrency,
      items,
      entity.trial
        ? {
            days: entity.trial.days,
            startDate: new Date(entity.trial.startDate),
            endDate: new Date(entity.trial.endDate),
          }
        : undefined,
      entity.currentPeriod
        ? {
            startDate: new Date(entity.currentPeriod.startDate),
            endDate: new Date(entity.currentPeriod.endDate),
          }
        : undefined,
      entity.paymentMethodId || undefined,
      entity.paymentRetryCount,
      entity.nextBillingDate || undefined,
      cancellation,
      pauseDetails,
      entity.metadata,
      entity.createdAt,
      entity.updatedAt,
    );
  }
}
