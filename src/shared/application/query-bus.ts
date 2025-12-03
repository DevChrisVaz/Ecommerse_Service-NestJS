import { Query } from './query';
import { QueryHandler } from './query-handler';

/**
 * Abstract query bus for dispatching queries to their handlers.
 * This is a port that can be implemented by different infrastructure adapters.
 */
export abstract class QueryBus {
  /**
   * Dispatch a query to its registered handler.
   * @param query The query to dispatch
   * @returns The result of the query execution
   * @throws Error if no handler is registered for the query type
   */
  abstract dispatch<TQuery extends Query<TResult>, TResult>(
    query: TQuery,
  ): Promise<TResult>;

  /**
   * Alias for dispatch - execute a query.
   */
  execute<TQuery extends Query<TResult>, TResult>(
    query: TQuery,
  ): Promise<TResult> {
    return this.dispatch(query);
  }

  /**
   * Register a query handler.
   * @param queryType The query class to handle
   * @param handler The handler instance
   */
  abstract register<TQuery extends Query<TResult>, TResult>(
    queryType: new (...args: unknown[]) => TQuery,
    handler: QueryHandler<TQuery, TResult>,
  ): void;
}

/**
 * In-memory implementation of QueryBus.
 * Suitable for single-process applications.
 */
export class InMemoryQueryBus extends QueryBus {
  private handlers: Map<
    new (...args: unknown[]) => Query<unknown>,
    QueryHandler<Query<unknown>, unknown>
  > = new Map();

  async dispatch<TQuery extends Query<TResult>, TResult>(
    query: TQuery,
  ): Promise<TResult> {
    const queryType = query.constructor as new (...args: unknown[]) => TQuery;
    const handler = this.handlers.get(queryType);

    if (!handler) {
      throw new Error(`No handler registered for query: ${queryType.name}`);
    }

    return handler.execute(query) as Promise<TResult>;
  }

  register<TQuery extends Query<TResult>, TResult>(
    queryType: new (...args: unknown[]) => TQuery,
    handler: QueryHandler<TQuery, TResult>,
  ): void {
    if (this.handlers.has(queryType)) {
      throw new Error(
        `Handler already registered for query: ${queryType.name}`,
      );
    }
    this.handlers.set(
      queryType,
      handler as QueryHandler<Query<unknown>, unknown>,
    );
  }

  /**
   * Check if a handler is registered for a query type.
   */
  hasHandler(queryType: new (...args: unknown[]) => Query<unknown>): boolean {
    return this.handlers.has(queryType);
  }

  /**
   * Clear all registered handlers (useful for testing).
   */
  clear(): void {
    this.handlers.clear();
  }
}
