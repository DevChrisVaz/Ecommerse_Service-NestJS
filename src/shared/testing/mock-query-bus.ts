import { Query } from '../application/query';
import { QueryBus } from '../application/query-bus';
import { QueryHandler } from '../application/query-handler';

interface ExecutedQuery {
  query: Query;
  result?: unknown;
  error?: Error;
  timestamp: Date;
}

/**
 * Mock query bus for testing that tracks executed queries.
 */
export class MockQueryBus extends QueryBus {
  private executedQueries: ExecutedQuery[] = [];
  private handlers: Map<string, QueryHandler<Query<unknown>, unknown>> =
    new Map();
  private mockResults: Map<string, unknown> = new Map();
  private mockErrors: Map<string, Error> = new Map();

  async dispatch<TQuery extends Query<TResult>, TResult>(
    query: TQuery,
  ): Promise<TResult> {
    const queryName = query.constructor.name;

    // Check for mock error
    if (this.mockErrors.has(queryName)) {
      const error = this.mockErrors.get(queryName)!;
      this.executedQueries.push({
        query,
        error,
        timestamp: new Date(),
      });
      throw error;
    }

    // Check for mock result
    if (this.mockResults.has(queryName)) {
      const result = this.mockResults.get(queryName) as TResult;
      this.executedQueries.push({
        query,
        result,
        timestamp: new Date(),
      });
      return result;
    }

    // Check for registered handler
    const handler = this.handlers.get(queryName);
    if (handler) {
      const result = (await handler.execute(query)) as TResult;
      this.executedQueries.push({
        query,
        result,
        timestamp: new Date(),
      });
      return result;
    }

    // Default: record query and return undefined
    this.executedQueries.push({
      query,
      timestamp: new Date(),
    });
    return undefined as TResult;
  }

  register<TQuery extends Query<TResult>, TResult>(
    queryType: new (...args: unknown[]) => TQuery,
    handler: QueryHandler<TQuery, TResult>,
  ): void {
    this.handlers.set(
      queryType.name,
      handler as QueryHandler<Query<unknown>, unknown>,
    );
  }

  // Test helpers
  mockResult<TQuery extends Query, TResult>(
    queryType: new (...args: unknown[]) => TQuery,
    result: TResult,
  ): void {
    this.mockResults.set(queryType.name, result);
  }

  mockError<TQuery extends Query>(
    queryType: new (...args: unknown[]) => TQuery,
    error: Error,
  ): void {
    this.mockErrors.set(queryType.name, error);
  }

  getExecutedQueries(): ExecutedQuery[] {
    return [...this.executedQueries];
  }

  getQueriesByType<TQuery extends Query>(
    queryType: new (...args: unknown[]) => TQuery,
  ): TQuery[] {
    return this.executedQueries
      .filter((eq) => eq.query.constructor.name === queryType.name)
      .map((eq) => eq.query as TQuery);
  }

  getLastQuery(): Query | undefined {
    const last = this.executedQueries[this.executedQueries.length - 1];
    return last?.query;
  }

  wasExecuted<TQuery extends Query>(
    queryType: new (...args: unknown[]) => TQuery,
  ): boolean {
    return this.executedQueries.some(
      (eq) => eq.query.constructor.name === queryType.name,
    );
  }

  countExecutions<TQuery extends Query>(
    queryType?: new (...args: unknown[]) => TQuery,
  ): number {
    if (queryType) {
      return this.executedQueries.filter(
        (eq) => eq.query.constructor.name === queryType.name,
      ).length;
    }
    return this.executedQueries.length;
  }

  clear(): void {
    this.executedQueries = [];
  }

  clearMocks(): void {
    this.mockResults.clear();
    this.mockErrors.clear();
  }

  reset(): void {
    this.clear();
    this.clearMocks();
    this.handlers.clear();
  }
}

export function createMockQueryBus(): MockQueryBus {
  return new MockQueryBus();
}
