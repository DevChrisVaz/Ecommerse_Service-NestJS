import { AggregateRoot } from '../domain/aggregate-root';
import { Identifier } from '../domain/identifier';
import { TransactionContext } from './unit-of-work';

/**
 * Base repository interface for aggregates.
 * Repositories provide persistence operations for aggregate roots.
 */
export abstract class Repository<
  TAggregate extends AggregateRoot<TId>,
  TId extends Identifier,
> {
  /**
   * Save an aggregate (insert or update).
   * @param aggregate The aggregate to save
   * @param tx Optional transaction context
   */
  abstract save(aggregate: TAggregate, tx?: TransactionContext): Promise<void>;

  /**
   * Find an aggregate by its ID.
   * @param id The aggregate ID
   * @param tx Optional transaction context
   * @returns The aggregate or null if not found
   */
  abstract findById(
    id: TId,
    tx?: TransactionContext,
  ): Promise<TAggregate | null>;

  /**
   * Delete an aggregate.
   * @param aggregate The aggregate to delete
   * @param tx Optional transaction context
   */
  abstract delete(
    aggregate: TAggregate,
    tx?: TransactionContext,
  ): Promise<void>;

  /**
   * Check if an aggregate exists.
   * @param id The aggregate ID
   * @param tx Optional transaction context
   */
  abstract exists(id: TId, tx?: TransactionContext): Promise<boolean>;
}

/**
 * Base repository interface for event-sourced aggregates.
 */
export abstract class EventSourcedRepository<
  TAggregate extends AggregateRoot<TId>,
  TId extends Identifier,
> extends Repository<TAggregate, TId> {
  /**
   * Get the event history for an aggregate.
   * @param id The aggregate ID
   * @param fromVersion Optional starting version (exclusive)
   * @returns Array of domain events
   */
  abstract getEventHistory(
    id: TId,
    fromVersion?: number,
  ): Promise<Array<{ version: number; event: unknown }>>;

  /**
   * Get a snapshot of the aggregate at a specific version.
   * @param id The aggregate ID
   * @param maxVersion Optional maximum version to load
   */
  abstract getSnapshot(
    id: TId,
    maxVersion?: number,
  ): Promise<{ version: number; state: unknown } | null>;

  /**
   * Save a snapshot for an aggregate.
   * @param id The aggregate ID
   * @param version The version this snapshot represents
   * @param state The serialized aggregate state
   */
  abstract saveSnapshot(
    id: TId,
    version: number,
    state: unknown,
  ): Promise<void>;
}

/**
 * Pagination parameters for list queries.
 */
export interface PaginationParams {
  page?: number;
  perPage?: number;
  cursor?: string;
}

/**
 * Paginated result.
 */
export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
  nextCursor?: string;
}

/**
 * Create a paginated result.
 */
export function paginate<T>(
  items: T[],
  total: number,
  params: PaginationParams,
): PaginatedResult<T> {
  const page = params.page ?? 1;
  const perPage = params.perPage ?? 20;
  const totalPages = Math.ceil(total / perPage);

  return {
    items,
    total,
    page,
    perPage,
    totalPages,
    hasNext: page < totalPages,
    hasPrevious: page > 1,
  };
}
