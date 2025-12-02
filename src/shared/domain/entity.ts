import { Identifier } from './identifier';

/**
 * Base class for entities.
 * Entities have identity and are compared by their ID, not their properties.
 */
export abstract class Entity<TId extends Identifier> {
  protected readonly _id: TId;
  private _createdAt: Date;
  private _updatedAt: Date;

  protected constructor(id: TId) {
    this._id = id;
    this._createdAt = new Date();
    this._updatedAt = new Date();
  }

  get id(): TId {
    return this._id;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  protected setCreatedAt(date: Date): void {
    this._createdAt = date;
  }

  protected setUpdatedAt(date: Date): void {
    this._updatedAt = date;
  }

  protected markUpdated(): void {
    this._updatedAt = new Date();
  }

  /**
   * Compare equality by ID.
   */
  equals(other: Entity<TId> | null | undefined): boolean {
    if (other === null || other === undefined) {
      return false;
    }
    if (!(other instanceof Entity)) {
      return false;
    }
    return this._id.equals(other._id);
  }
}
