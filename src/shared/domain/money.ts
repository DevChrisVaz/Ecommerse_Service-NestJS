import { ValueObject } from './value-object';

interface MoneyProps {
  amount: number;
  currency: string;
}

/**
 * Valid ISO 4217 currency codes (common subset).
 */
const VALID_CURRENCIES = new Set([
  'USD',
  'EUR',
  'GBP',
  'JPY',
  'CAD',
  'AUD',
  'CHF',
  'CNY',
  'INR',
  'MXN',
  'BRL',
  'KRW',
  'SGD',
  'HKD',
  'NOK',
  'SEK',
  'DKK',
  'NZD',
  'ZAR',
  'RUB',
]);

/**
 * Money value object representing a monetary amount with currency.
 * Amounts are stored as integers in the smallest currency unit (cents for USD).
 */
export class Money extends ValueObject<MoneyProps> {
  private constructor(props: MoneyProps) {
    super(props);
  }

  /**
   * Create Money from amount in major currency units (e.g., dollars).
   */
  static create(amount: number, currency: string): Money {
    Money.validateCurrency(currency);
    Money.validateAmount(amount);

    // Store as minor units (cents) to avoid floating point issues
    const minorUnits = Math.round(
      amount * Money.getMinorUnitMultiplier(currency),
    );

    return new Money({
      amount: minorUnits,
      currency: currency.toUpperCase(),
    });
  }

  /**
   * Create Money from amount in minor units (e.g., cents).
   */
  static fromMinorUnits(minorUnits: number, currency: string): Money {
    Money.validateCurrency(currency);
    if (!Number.isInteger(minorUnits)) {
      throw new Error('Minor units must be an integer');
    }
    if (minorUnits < 0) {
      throw new Error('Amount cannot be negative');
    }

    return new Money({
      amount: minorUnits,
      currency: currency.toUpperCase(),
    });
  }

  /**
   * Create zero Money for a currency.
   */
  static zero(currency: string): Money {
    return Money.fromMinorUnits(0, currency);
  }

  private static validateCurrency(currency: string): void {
    const upperCurrency = currency.toUpperCase();
    if (!VALID_CURRENCIES.has(upperCurrency)) {
      throw new Error(`Invalid currency code: ${currency}`);
    }
  }

  private static validateAmount(amount: number): void {
    if (typeof amount !== 'number' || isNaN(amount)) {
      throw new Error('Amount must be a valid number');
    }
    if (amount < 0) {
      throw new Error('Amount cannot be negative');
    }
  }

  private static getMinorUnitMultiplier(currency: string): number {
    // Most currencies have 2 decimal places
    // JPY and KRW have 0
    const zeroDecimalCurrencies = new Set(['JPY', 'KRW']);
    return zeroDecimalCurrencies.has(currency.toUpperCase()) ? 1 : 100;
  }

  /**
   * Get amount in minor units (cents).
   */
  get amountInMinorUnits(): number {
    return this.props.amount;
  }

  /**
   * Get amount in major units (dollars).
   */
  get amount(): number {
    return (
      this.props.amount / Money.getMinorUnitMultiplier(this.props.currency)
    );
  }

  get currency(): string {
    return this.props.currency;
  }

  /**
   * Add two Money values. Currencies must match.
   */
  add(other: Money): Money {
    this.ensureSameCurrency(other);
    return Money.fromMinorUnits(
      this.props.amount + other.props.amount,
      this.props.currency,
    );
  }

  /**
   * Subtract Money. Currencies must match. Result cannot be negative.
   */
  subtract(other: Money): Money {
    this.ensureSameCurrency(other);
    const result = this.props.amount - other.props.amount;
    if (result < 0) {
      throw new Error('Subtraction would result in negative amount');
    }
    return Money.fromMinorUnits(result, this.props.currency);
  }

  /**
   * Multiply by a factor.
   */
  multiply(factor: number): Money {
    if (factor < 0) {
      throw new Error('Factor cannot be negative');
    }
    const result = Math.round(this.props.amount * factor);
    return Money.fromMinorUnits(result, this.props.currency);
  }

  /**
   * Calculate percentage of this amount.
   */
  percentage(percent: number): Money {
    if (percent < 0 || percent > 100) {
      throw new Error('Percentage must be between 0 and 100');
    }
    return this.multiply(percent / 100);
  }

  /**
   * Check if this amount is zero.
   */
  isZero(): boolean {
    return this.props.amount === 0;
  }

  /**
   * Check if this amount is greater than another.
   */
  isGreaterThan(other: Money): boolean {
    this.ensureSameCurrency(other);
    return this.props.amount > other.props.amount;
  }

  /**
   * Check if this amount is less than another.
   */
  isLessThan(other: Money): boolean {
    this.ensureSameCurrency(other);
    return this.props.amount < other.props.amount;
  }

  /**
   * Check if this amount is greater than or equal to another.
   */
  isGreaterThanOrEqual(other: Money): boolean {
    this.ensureSameCurrency(other);
    return this.props.amount >= other.props.amount;
  }

  private ensureSameCurrency(other: Money): void {
    if (this.props.currency !== other.props.currency) {
      throw new Error(
        `Currency mismatch: ${this.props.currency} vs ${other.props.currency}`,
      );
    }
  }

  /**
   * Format as string (e.g., "$99.99").
   */
  format(locale: string = 'en-US'): string {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: this.props.currency,
    }).format(this.amount);
  }

  toString(): string {
    return `${this.amount} ${this.currency}`;
  }

  toJSON(): { amount: number; currency: string } {
    return {
      amount: this.amount,
      currency: this.currency,
    };
  }
}
