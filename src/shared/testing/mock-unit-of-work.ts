/* eslint-disable @typescript-eslint/require-await */
import { UnitOfWork, TransactionContext } from '../application/unit-of-work';
import { randomUUID } from 'crypto';

/**
 * Mock transaction context for testing.
 */
class MockTransactionContext implements TransactionContext {
  readonly id: string;
  isActive: boolean;
  readonly connection: unknown = null;

  constructor() {
    this.id = randomUUID();
    this.isActive = true;
  }
}

/**
 * Mock unit of work for testing that tracks transaction state.
 */
export class MockUnitOfWork extends UnitOfWork {
  private transactionCount = 0;
  private commitCount = 0;
  private rollbackCount = 0;
  private shouldFail = false;
  private failureError: Error | null = null;
  private currentTx: MockTransactionContext | null = null;

  async transaction<T>(
    work: (tx: TransactionContext) => Promise<T>,
  ): Promise<T> {
    this.transactionCount++;
    const tx = new MockTransactionContext();
    this.currentTx = tx;

    try {
      if (this.shouldFail) {
        throw this.failureError || new Error('Transaction failed');
      }

      const result = await work(tx);
      this.commitCount++;
      return result;
    } catch (error) {
      this.rollbackCount++;
      throw error;
    } finally {
      tx.isActive = false;
      this.currentTx = null;
    }
  }

  async beginTransaction(): Promise<TransactionContext> {
    this.transactionCount++;
    const tx = new MockTransactionContext();
    this.currentTx = tx;
    return tx;
  }

  async commit(tx: TransactionContext): Promise<void> {
    if (!tx.isActive) {
      throw new Error('Transaction is not active');
    }
    this.commitCount++;
    (tx as MockTransactionContext).isActive = false;
    this.currentTx = null;
  }

  async rollback(tx: TransactionContext): Promise<void> {
    if (!tx.isActive) {
      throw new Error('Transaction is not active');
    }
    this.rollbackCount++;
    (tx as MockTransactionContext).isActive = false;
    this.currentTx = null;
  }

  // Test helpers
  getTransactionCount(): number {
    return this.transactionCount;
  }

  getCommitCount(): number {
    return this.commitCount;
  }

  getRollbackCount(): number {
    return this.rollbackCount;
  }

  getIsInTransaction(): boolean {
    return this.currentTx !== null;
  }

  simulateFailure(error?: Error): void {
    this.shouldFail = true;
    this.failureError = error || new Error('Simulated transaction failure');
  }

  stopSimulatingFailure(): void {
    this.shouldFail = false;
    this.failureError = null;
  }

  reset(): void {
    this.transactionCount = 0;
    this.commitCount = 0;
    this.rollbackCount = 0;
    this.currentTx = null;
    this.shouldFail = false;
    this.failureError = null;
  }
}

export function createMockUnitOfWork(): MockUnitOfWork {
  return new MockUnitOfWork();
}
