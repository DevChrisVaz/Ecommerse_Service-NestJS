/* eslint-disable @typescript-eslint/require-await */
import { AggregateRoot } from '../domain/aggregate-root';
import { Identifier } from '../domain/identifier';

/**
 * Generic in-memory repository for testing purposes.
 * Provides a simple Map-based storage that mimics real repository behavior.
 */
export class MockRepository<T extends AggregateRoot<Identifier>> {
  protected entities: Map<string, T> = new Map();

  async save(entity: T): Promise<void> {
    this.entities.set(entity.id.value, entity);
  }

  async findById(id: string): Promise<T | null> {
    return this.entities.get(id) || null;
  }

  async findAll(): Promise<T[]> {
    return Array.from(this.entities.values());
  }

  async delete(id: string): Promise<void> {
    this.entities.delete(id);
  }

  async exists(id: string): Promise<boolean> {
    return this.entities.has(id);
  }

  async count(): Promise<number> {
    return this.entities.size;
  }

  clear(): void {
    this.entities.clear();
  }

  // Test helpers
  getAll(): T[] {
    return Array.from(this.entities.values());
  }

  getById(id: string): T | undefined {
    return this.entities.get(id);
  }

  seed(entities: T[]): void {
    for (const entity of entities) {
      this.entities.set(entity.id.value, entity);
    }
  }
}

/**
 * Mock repository factory for creating type-safe mock repositories
 */
export function createMockRepository<
  T extends AggregateRoot<Identifier>,
>(): MockRepository<T> {
  return new MockRepository<T>();
}
