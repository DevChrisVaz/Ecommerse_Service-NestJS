import { randomUUID } from 'crypto';

/**
 * Base class for UUID-based identifiers.
 * Provides immutability and value-based equality.
 */
export abstract class Identifier {
  constructor(private readonly _value: string) {
    if (!Identifier.isValidUUID(_value)) {
      throw new Error(`Invalid UUID format: ${_value}`);
    }
  }

  get value(): string {
    return this._value;
  }

  equals(other: Identifier | null | undefined): boolean {
    if (other === null || other === undefined) {
      return false;
    }
    if (!(other instanceof Identifier)) {
      return false;
    }
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }

  private static isValidUUID(value: string): boolean {
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidRegex.test(value);
  }

  static generateUUID(): string {
    return randomUUID();
  }
}

/**
 * Generic entity identifier that can be used when a specific ID class is not needed.
 */
export class EntityId extends Identifier {
  private constructor(value: string) {
    super(value);
  }

  static create(value?: string): EntityId {
    return new EntityId(value ?? Identifier.generateUUID());
  }

  static fromString(value: string): EntityId {
    return new EntityId(value);
  }
}
