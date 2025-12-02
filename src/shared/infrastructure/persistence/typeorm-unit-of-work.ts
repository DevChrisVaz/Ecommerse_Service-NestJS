import { Injectable } from '@nestjs/common';
import { DataSource, QueryRunner } from 'typeorm';
import { randomUUID } from 'crypto';
import { TransactionContext, UnitOfWork } from '../../application/unit-of-work';

/**
 * TypeORM-based transaction context.
 */
class TypeOrmTransactionContext implements TransactionContext {
  readonly id: string;
  private _isActive: boolean = true;

  constructor(private readonly queryRunner: QueryRunner) {
    this.id = randomUUID();
  }

  get isActive(): boolean {
    return this._isActive && !this.queryRunner.isReleased;
  }

  get connection(): QueryRunner {
    return this.queryRunner;
  }

  markInactive(): void {
    this._isActive = false;
  }
}

/**
 * TypeORM implementation of Unit of Work.
 */
@Injectable()
export class TypeOrmUnitOfWork extends UnitOfWork {
  constructor(private readonly dataSource: DataSource) {
    super();
  }

  async transaction<T>(
    work: (tx: TransactionContext) => Promise<T>,
  ): Promise<T> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    const context = new TypeOrmTransactionContext(queryRunner);

    try {
      const result = await work(context);
      await queryRunner.commitTransaction();
      return result;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      context.markInactive();
      await queryRunner.release();
    }
  }

  async beginTransaction(): Promise<TransactionContext> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    return new TypeOrmTransactionContext(queryRunner);
  }

  async commit(tx: TransactionContext): Promise<void> {
    const context = tx as TypeOrmTransactionContext;
    const queryRunner = context.connection as QueryRunner;
    try {
      await queryRunner.commitTransaction();
    } finally {
      context.markInactive();
      await queryRunner.release();
    }
  }

  async rollback(tx: TransactionContext): Promise<void> {
    const context = tx as TypeOrmTransactionContext;
    const queryRunner = context.connection as QueryRunner;
    try {
      await queryRunner.rollbackTransaction();
    } finally {
      context.markInactive();
      await queryRunner.release();
    }
  }
}
