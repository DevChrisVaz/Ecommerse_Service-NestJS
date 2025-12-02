import { Identifier, EntityId } from '../identifier';

describe('Identifier', () => {
  describe('EntityId', () => {
    it('should create a new EntityId with generated UUID', () => {
      const id = EntityId.create();
      expect(id.value).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
      );
    });

    it('should create an EntityId from a valid UUID string', () => {
      const uuid = '550e8400-e29b-41d4-a716-446655440000';
      const id = EntityId.fromString(uuid);
      expect(id.value).toBe(uuid);
    });

    it('should throw error for invalid UUID format', () => {
      expect(() => EntityId.fromString('invalid-uuid')).toThrow(
        'Invalid UUID format',
      );
    });

    it('should throw error for empty string', () => {
      expect(() => EntityId.fromString('')).toThrow('Invalid UUID format');
    });
  });

  describe('equals', () => {
    it('should return true for same ID values', () => {
      const uuid = '550e8400-e29b-41d4-a716-446655440000';
      const id1 = EntityId.fromString(uuid);
      const id2 = EntityId.fromString(uuid);
      expect(id1.equals(id2)).toBe(true);
    });

    it('should return false for different ID values', () => {
      const id1 = EntityId.create();
      const id2 = EntityId.create();
      expect(id1.equals(id2)).toBe(false);
    });

    it('should return false when comparing with null', () => {
      const id = EntityId.create();
      expect(id.equals(null)).toBe(false);
    });

    it('should return false when comparing with undefined', () => {
      const id = EntityId.create();
      expect(id.equals(undefined)).toBe(false);
    });
  });

  describe('toString', () => {
    it('should return the UUID string', () => {
      const uuid = '550e8400-e29b-41d4-a716-446655440000';
      const id = EntityId.fromString(uuid);
      expect(id.toString()).toBe(uuid);
    });
  });

  describe('generateUUID', () => {
    it('should generate valid UUIDs', () => {
      const uuid = Identifier.generateUUID();
      expect(uuid).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
      );
    });

    it('should generate unique UUIDs', () => {
      const uuids = new Set<string>();
      for (let i = 0; i < 100; i++) {
        uuids.add(Identifier.generateUUID());
      }
      expect(uuids.size).toBe(100);
    });
  });
});
