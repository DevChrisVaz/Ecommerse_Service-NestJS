import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, QueryRunner, LessThan, IsNull, Not } from 'typeorm';
import { OutboxEvent } from './outbox.entity';
import { DomainEvent } from '../../domain/domain-event';

/**
 * Service for managing the outbox pattern.
 * Stores events transactionally and provides methods for publishing.
 */
@Injectable()
export class OutboxService {
  private readonly logger = new Logger(OutboxService.name);

  constructor(
    @InjectRepository(OutboxEvent)
    private readonly outboxRepository: Repository<OutboxEvent>,
  ) {}

  /**
   * Add events to the outbox within a transaction.
   * @param events Domain events to store
   * @param queryRunner The transaction's query runner
   */
  async addEvents(
    events: DomainEvent[],
    queryRunner?: QueryRunner,
  ): Promise<void> {
    const outboxEntities = events.map((event) => {
      const entity = new OutboxEvent();
      entity.aggregateId = event.aggregateId;
      entity.aggregateType = event.aggregateType;
      entity.eventType = event.eventType;
      entity.eventId = event.eventId;
      entity.eventData = event.payload;
      entity.metadata = event.metadata
        ? (event.metadata as unknown as Record<string, unknown>)
        : null;
      entity.published = false;
      entity.retryCount = 0;
      return entity;
    });

    if (queryRunner) {
      await queryRunner.manager.save(OutboxEvent, outboxEntities);
    } else {
      await this.outboxRepository.save(outboxEntities);
    }
  }

  /**
   * Get unpublished events for relay.
   * @param limit Maximum number of events to fetch
   */
  async getUnpublishedEvents(limit: number = 100): Promise<OutboxEvent[]> {
    return this.outboxRepository.find({
      where: {
        published: false,
        retryCount: LessThan(5), // Max 5 retries
      },
      order: { createdAt: 'ASC' },
      take: limit,
    });
  }

  /**
   * Mark an event as published.
   * @param eventId The outbox event ID
   */
  async markAsPublished(eventId: string): Promise<void> {
    await this.outboxRepository.update(eventId, {
      published: true,
      publishedAt: new Date(),
    });
  }

  /**
   * Mark an event as failed with error message.
   * @param eventId The outbox event ID
   * @param error The error message
   */
  async markAsFailed(eventId: string, error: string): Promise<void> {
    await this.outboxRepository
      .createQueryBuilder()
      .update(OutboxEvent)
      .set({
        retryCount: () => 'retry_count + 1',
        lastError: error,
      })
      .where('id = :id', { id: eventId })
      .execute();
  }

  /**
   * Clean up old published events.
   * @param olderThanDays Delete events published more than this many days ago
   */
  async cleanupOldEvents(olderThanDays: number = 7): Promise<number> {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - olderThanDays);

    const result = await this.outboxRepository.delete({
      published: true,
      publishedAt: LessThan(cutoffDate),
    });

    return result.affected ?? 0;
  }

  /**
   * Get failed events for inspection.
   */
  async getFailedEvents(limit: number = 100): Promise<OutboxEvent[]> {
    return this.outboxRepository.find({
      where: {
        published: false,
        lastError: Not(IsNull()),
      },
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }
}
