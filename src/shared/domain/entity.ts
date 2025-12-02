import { Identifier } from './identifier';

/**
 * Base class for entities.
 * Entities have identity and are compared by their ID, not their properties.
 */
export abstract class Entity<TId extends Identifier> {
  protected readonly _id: TId;

  protected constructor(id: TId) {
    this._id = id;
  }

  get id(): TId {
    return this._id;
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
