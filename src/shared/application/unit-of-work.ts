/**
 * Abstract Unit of Work for managing database transactions.
 * This is a port that can be implemented by different database adapters.
 */
export abstract class UnitOfWork {
  /**
   * Execute a function within a transaction.
   * If the function throws, the transaction is rolled back.
   * If the function succeeds, the transaction is committed.
   *
   * @param work The function to execute within the transaction
   * @returns The result of the work function
   */
  abstract transaction<T>(
    work: (tx: TransactionContext) => Promise<T>,
  ): Promise<T>;

  /**
   * Start a new transaction manually.
   * Must be committed or rolled back explicitly.
   */
  abstract beginTransaction(): Promise<TransactionContext>;

  /**
   * Commit a transaction.
   */
  abstract commit(tx: TransactionContext): Promise<void>;

  /**
   * Rollback a transaction.
   */
  abstract rollback(tx: TransactionContext): Promise<void>;
}

/**
 * Transaction context passed to repositories for transactional operations.
 */
export interface TransactionContext {
  /**
   * Unique identifier for this transaction.
   */
  readonly id: string;

  /**
   * Whether this transaction is still active.
   */
  readonly isActive: boolean;

  /**
   * The underlying transaction object (database-specific).
   */
  readonly connection: unknown;
}

/**
 * Decorator for methods that should run within a transaction.
 * Can be used with AOP frameworks or custom interceptors.
 */
export function Transactional(): MethodDecorator {
  return (
    target: object,
    propertyKey: string | symbol,
    descriptor: PropertyDescriptor,
  ) => {
    Reflect.defineMetadata('transactional', true, target, propertyKey);
    return descriptor;
  };
}

/**
 * Check if a method is marked as transactional.
 */
export function isTransactional(
  target: object,
  propertyKey: string | symbol,
): boolean {
  return Reflect.getMetadata('transactional', target, propertyKey) === true;
}
