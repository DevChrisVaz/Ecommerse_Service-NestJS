import { Money } from '../money';

describe('Money', () => {
  describe('create', () => {
    it('should create Money from dollars amount', () => {
      const money = Money.create(99.99, 'USD');
      expect(money.amount).toBe(99.99);
      expect(money.currency).toBe('USD');
    });

    it('should store amount in minor units (cents)', () => {
      const money = Money.create(99.99, 'USD');
      expect(money.amountInMinorUnits).toBe(9999);
    });

    it('should handle zero decimal currencies like JPY', () => {
      const money = Money.create(1000, 'JPY');
      expect(money.amountInMinorUnits).toBe(1000);
      expect(money.amount).toBe(1000);
    });

    it('should throw error for negative amount', () => {
      expect(() => Money.create(-10, 'USD')).toThrow(
        'Amount cannot be negative',
      );
    });

    it('should throw error for invalid currency', () => {
      expect(() => Money.create(10, 'INVALID')).toThrow(
        'Invalid currency code',
      );
    });

    it('should normalize currency to uppercase', () => {
      const money = Money.create(10, 'usd');
      expect(money.currency).toBe('USD');
    });
  });

  describe('fromMinorUnits', () => {
    it('should create Money from cents', () => {
      const money = Money.fromMinorUnits(9999, 'USD');
      expect(money.amount).toBe(99.99);
      expect(money.amountInMinorUnits).toBe(9999);
    });

    it('should throw for non-integer minor units', () => {
      expect(() => Money.fromMinorUnits(99.5, 'USD')).toThrow(
        'Minor units must be an integer',
      );
    });
  });

  describe('zero', () => {
    it('should create zero Money', () => {
      const money = Money.zero('USD');
      expect(money.isZero()).toBe(true);
      expect(money.amount).toBe(0);
    });
  });

  describe('arithmetic operations', () => {
    describe('add', () => {
      it('should add two Money values with same currency', () => {
        const a = Money.create(10, 'USD');
        const b = Money.create(5.50, 'USD');
        const result = a.add(b);
        expect(result.amount).toBe(15.50);
      });

      it('should throw when adding different currencies', () => {
        const usd = Money.create(10, 'USD');
        const eur = Money.create(10, 'EUR');
        expect(() => usd.add(eur)).toThrow('Currency mismatch');
      });
    });

    describe('subtract', () => {
      it('should subtract two Money values', () => {
        const a = Money.create(10, 'USD');
        const b = Money.create(3, 'USD');
        const result = a.subtract(b);
        expect(result.amount).toBe(7);
      });

      it('should throw when result would be negative', () => {
        const a = Money.create(5, 'USD');
        const b = Money.create(10, 'USD');
        expect(() => a.subtract(b)).toThrow('negative amount');
      });

      it('should throw when subtracting different currencies', () => {
        const usd = Money.create(10, 'USD');
        const eur = Money.create(5, 'EUR');
        expect(() => usd.subtract(eur)).toThrow('Currency mismatch');
      });
    });

    describe('multiply', () => {
      it('should multiply by a factor', () => {
        const money = Money.create(10, 'USD');
        const result = money.multiply(2.5);
        expect(result.amount).toBe(25);
      });

      it('should round to nearest cent', () => {
        const money = Money.create(10, 'USD');
        const result = money.multiply(0.333);
        expect(result.amountInMinorUnits).toBe(333);
      });

      it('should throw for negative factor', () => {
        const money = Money.create(10, 'USD');
        expect(() => money.multiply(-1)).toThrow('Factor cannot be negative');
      });
    });

    describe('percentage', () => {
      it('should calculate percentage', () => {
        const money = Money.create(100, 'USD');
        const result = money.percentage(10);
        expect(result.amount).toBe(10);
      });

      it('should throw for invalid percentage', () => {
        const money = Money.create(100, 'USD');
        expect(() => money.percentage(-5)).toThrow('between 0 and 100');
        expect(() => money.percentage(150)).toThrow('between 0 and 100');
      });
    });
  });

  describe('comparison', () => {
    it('should compare greater than', () => {
      const a = Money.create(10, 'USD');
      const b = Money.create(5, 'USD');
      expect(a.isGreaterThan(b)).toBe(true);
      expect(b.isGreaterThan(a)).toBe(false);
    });

    it('should compare less than', () => {
      const a = Money.create(5, 'USD');
      const b = Money.create(10, 'USD');
      expect(a.isLessThan(b)).toBe(true);
      expect(b.isLessThan(a)).toBe(false);
    });

    it('should compare greater than or equal', () => {
      const a = Money.create(10, 'USD');
      const b = Money.create(10, 'USD');
      const c = Money.create(5, 'USD');
      expect(a.isGreaterThanOrEqual(b)).toBe(true);
      expect(a.isGreaterThanOrEqual(c)).toBe(true);
      expect(c.isGreaterThanOrEqual(a)).toBe(false);
    });
  });

  describe('equals', () => {
    it('should return true for equal Money values', () => {
      const a = Money.create(99.99, 'USD');
      const b = Money.create(99.99, 'USD');
      expect(a.equals(b)).toBe(true);
    });

    it('should return false for different amounts', () => {
      const a = Money.create(99.99, 'USD');
      const b = Money.create(50, 'USD');
      expect(a.equals(b)).toBe(false);
    });

    it('should return false for different currencies', () => {
      const a = Money.create(99.99, 'USD');
      const b = Money.create(99.99, 'EUR');
      expect(a.equals(b)).toBe(false);
    });
  });

  describe('format', () => {
    it('should format as currency string', () => {
      const money = Money.create(1234.56, 'USD');
      const formatted = money.format('en-US');
      expect(formatted).toBe('$1,234.56');
    });
  });

  describe('toJSON', () => {
    it('should serialize to JSON', () => {
      const money = Money.create(99.99, 'USD');
      expect(money.toJSON()).toEqual({
        amount: 99.99,
        currency: 'USD',
      });
    });
  });
});
