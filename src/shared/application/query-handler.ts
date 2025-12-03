import { Query } from './query';

/**
 * Interface for query handlers.
 * Each query type should have exactly one handler.
 */
export interface QueryHandler<
  TQuery extends Query<TResult>,
  TResult = unknown,
> {
  /**
   * Execute the query and return the result.
   */
  execute(query: TQuery): Promise<TResult>;
}

/**
 * Decorator metadata key for query handler registration.
 */
export const QUERY_HANDLER_METADATA = 'QUERY_HANDLER_METADATA';

/**
 * Decorator to mark a class as a query handler for a specific query type.
 */
export function QueryHandlerFor<TQuery extends Query<unknown>>(
  query: new (...args: unknown[]) => TQuery,
): ClassDecorator {
  return (target: object) => {
    Reflect.defineMetadata(QUERY_HANDLER_METADATA, query, target);
  };
}

/**
 * Get the query type that a handler handles.
 */
export function getHandledQuery(
  handler: object,
): (new (...args: unknown[]) => Query<unknown>) | undefined {
  return Reflect.getMetadata(QUERY_HANDLER_METADATA, handler.constructor) as
    | (new (...args: unknown[]) => Query<unknown>)
    | undefined;
}

// Alias for backward compatibility
export type IQueryHandler<
  TQuery extends Query<TResult>,
  TResult = unknown,
> = QueryHandler<TQuery, TResult>;
