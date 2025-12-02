/**
 * Marker interface for queries.
 * Queries represent requests for data without side effects.
 */
export interface Query<TResult = unknown> {
  readonly _type: 'Query';
  readonly _resultType?: TResult;
}

/**
 * Base class for queries with common functionality.
 */
export abstract class BaseQuery<TResult = unknown> implements Query<TResult> {
  readonly _type = 'Query' as const;
  readonly _resultType?: TResult;
  readonly timestamp: Date;

  constructor() {
    this.timestamp = new Date();
  }
}

/**
 * Type helper to extract the result type from a query.
 */
export type QueryResult<Q extends Query<unknown>> = Q extends Query<infer R>
  ? R
  : never;
