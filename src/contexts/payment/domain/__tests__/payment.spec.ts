import { Payment } from '../entities/payment';
import { PaymentMethod } from '../entities/payment-method';
import {
  PaymentStatus,
  PaymentMethodType,
  CardBrand,
  CardInfo,
  PaymentAmount,
  GatewayTransactionId,
} from '../value-objects';

describe('Payment', () => {
  const defaultParams = {
    orderId: 'order-123',
    customerId: 'customer-456',
    amount: 100.0,
    currency: 'USD',
  };

  describe('create', () => {
    it('should create a payment in pending status', () => {
      const payment = Payment.create(defaultParams);

      expect(payment.orderId).toBe('order-123');
      expect(payment.customerId).toBe('customer-456');
      expect(payment.amount.amount).toBe(100.0);
      expect(payment.amount.currency).toBe('USD');
      expect(payment.status).toBe(PaymentStatus.PENDING);
    });

    it('should generate domain event on creation', () => {
      const payment = Payment.create(defaultParams);

      expect(payment.domainEvents.length).toBe(1);
      expect(payment.domainEvents[0].eventType).toBe('PaymentCreated');
    });

    it('should include payment method id if provided', () => {
      const payment = Payment.create({
        ...defaultParams,
        paymentMethodId: 'pm-789',
      });

      expect(payment.paymentMethodId).toBe('pm-789');
    });
  });

  describe('authorize', () => {
    it('should authorize a pending payment', () => {
      const payment = Payment.create(defaultParams);
      payment.clearDomainEvents();

      payment.authorize('stripe', 'txn-123', 'auth-456');

      expect(payment.status).toBe(PaymentStatus.AUTHORIZED);
      expect(payment.gatewayTransactionId?.transactionId).toBe('txn-123');
      expect(payment.authorizationCode).toBe('auth-456');
      expect(payment.domainEvents.length).toBe(1);
      expect(payment.domainEvents[0].eventType).toBe('PaymentAuthorized');
    });

    it('should throw when authorizing non-pending payment', () => {
      const payment = Payment.create(defaultParams);
      payment.authorize('stripe', 'txn-123');
      payment.capture();

      expect(() => payment.authorize('stripe', 'txn-456')).toThrow(
        'Cannot authorize payment in CAPTURED status',
      );
    });
  });

  describe('capture', () => {
    it('should capture an authorized payment', () => {
      const payment = Payment.create(defaultParams);
      payment.authorize('stripe', 'txn-123');
      payment.clearDomainEvents();

      payment.capture();

      expect(payment.status).toBe(PaymentStatus.CAPTURED);
      expect(payment.capturedAmount).toBe(100.0);
      expect(payment.domainEvents.length).toBe(1);
      expect(payment.domainEvents[0].eventType).toBe('PaymentCaptured');
    });

    it('should partially capture payment', () => {
      const payment = Payment.create(defaultParams);
      payment.authorize('stripe', 'txn-123');

      payment.capture(50);

      expect(payment.status).toBe(PaymentStatus.PARTIALLY_CAPTURED);
      expect(payment.capturedAmount).toBe(50);
    });

    it('should throw when capturing more than remaining amount', () => {
      const payment = Payment.create(defaultParams);
      payment.authorize('stripe', 'txn-123');

      expect(() => payment.capture(150)).toThrow(
        'Cannot capture 150. Only 100 remaining',
      );
    });
  });

  describe('fail', () => {
    it('should fail a pending payment', () => {
      const payment = Payment.create(defaultParams);
      payment.clearDomainEvents();

      payment.fail('DECLINED', 'Card declined');

      expect(payment.status).toBe(PaymentStatus.FAILED);
      expect(payment.errorCode).toBe('DECLINED');
      expect(payment.errorMessage).toBe('Card declined');
      expect(payment.domainEvents.length).toBe(1);
      expect(payment.domainEvents[0].eventType).toBe('PaymentFailed');
    });

    it('should throw when failing captured payment', () => {
      const payment = Payment.create(defaultParams);
      payment.authorize('stripe', 'txn-123');
      payment.capture();

      expect(() => payment.fail('ERROR', 'Something went wrong')).toThrow(
        'Cannot fail payment in CAPTURED status',
      );
    });
  });

  describe('cancel', () => {
    it('should cancel a pending payment', () => {
      const payment = Payment.create(defaultParams);
      payment.clearDomainEvents();

      payment.cancel('Customer requested');

      expect(payment.status).toBe(PaymentStatus.CANCELLED);
      expect(payment.domainEvents.length).toBe(1);
      expect(payment.domainEvents[0].eventType).toBe('PaymentCancelled');
    });

    it('should cancel an authorized payment', () => {
      const payment = Payment.create(defaultParams);
      payment.authorize('stripe', 'txn-123');
      payment.clearDomainEvents();

      payment.cancel('Order cancelled');

      expect(payment.status).toBe(PaymentStatus.CANCELLED);
    });
  });

  describe('refund', () => {
    it('should refund a captured payment', () => {
      const payment = Payment.create(defaultParams);
      payment.authorize('stripe', 'txn-123');
      payment.capture();
      payment.clearDomainEvents();

      payment.refund('ref-1', 100, 'Customer return');

      expect(payment.status).toBe(PaymentStatus.REFUNDED);
      expect(payment.refunds.length).toBe(1);
      expect(payment.refunds[0].amount).toBe(100);
      expect(payment.totalRefundedAmount).toBe(100);
      expect(payment.domainEvents.length).toBe(1);
      expect(payment.domainEvents[0].eventType).toBe('PaymentRefunded');
    });

    it('should partially refund payment', () => {
      const payment = Payment.create(defaultParams);
      payment.authorize('stripe', 'txn-123');
      payment.capture();

      payment.refund('ref-1', 50, 'Partial return');

      expect(payment.status).toBe(PaymentStatus.PARTIALLY_REFUNDED);
      expect(payment.totalRefundedAmount).toBe(50);
    });

    it('should allow multiple partial refunds', () => {
      const payment = Payment.create(defaultParams);
      payment.authorize('stripe', 'txn-123');
      payment.capture();

      payment.refund('ref-1', 30, 'First return');
      payment.refund('ref-2', 70, 'Second return');

      expect(payment.status).toBe(PaymentStatus.REFUNDED);
      expect(payment.refunds.length).toBe(2);
      expect(payment.totalRefundedAmount).toBe(100);
    });

    it('should throw when refunding more than captured', () => {
      const payment = Payment.create(defaultParams);
      payment.authorize('stripe', 'txn-123');
      payment.capture();

      expect(() => payment.refund('ref-1', 150, 'Too much')).toThrow(
        'Cannot refund 150. Maximum refundable is 100',
      );
    });
  });
});

describe('PaymentMethod', () => {
  const defaultCardInfo = {
    brand: CardBrand.VISA,
    last4: '4242',
    expiryMonth: 12,
    expiryYear: 2025,
    holderName: 'John Doe',
  };

  describe('create', () => {
    it('should create a payment method', () => {
      const method = PaymentMethod.create({
        customerId: 'customer-123',
        type: PaymentMethodType.CARD,
        gatewayToken: 'pm_123',
        cardInfo: defaultCardInfo,
      });

      expect(method.customerId).toBe('customer-123');
      expect(method.type).toBe(PaymentMethodType.CARD);
      expect(method.cardInfo?.brand).toBe(CardBrand.VISA);
      expect(method.cardInfo?.last4).toBe('4242');
      expect(method.isDefault).toBe(false);
      expect(method.isActive).toBe(true);
    });

    it('should create as default if specified', () => {
      const method = PaymentMethod.create({
        customerId: 'customer-123',
        type: PaymentMethodType.CARD,
        gatewayToken: 'pm_123',
        cardInfo: defaultCardInfo,
        isDefault: true,
      });

      expect(method.isDefault).toBe(true);
    });

    it('should generate domain event on creation', () => {
      const method = PaymentMethod.create({
        customerId: 'customer-123',
        type: PaymentMethodType.CARD,
        gatewayToken: 'pm_123',
        cardInfo: defaultCardInfo,
      });

      expect(method.domainEvents.length).toBe(1);
      expect(method.domainEvents[0].eventType).toBe('PaymentMethodCreated');
    });
  });

  describe('setAsDefault', () => {
    it('should set method as default', () => {
      const method = PaymentMethod.create({
        customerId: 'customer-123',
        type: PaymentMethodType.CARD,
        gatewayToken: 'pm_123',
        cardInfo: defaultCardInfo,
      });
      method.clearDomainEvents();

      method.setAsDefault();

      expect(method.isDefault).toBe(true);
      expect(method.domainEvents.length).toBe(1);
      expect(method.domainEvents[0].eventType).toBe(
        'PaymentMethodSetAsDefault',
      );
    });

    it('should throw when setting inactive method as default', () => {
      const method = PaymentMethod.create({
        customerId: 'customer-123',
        type: PaymentMethodType.CARD,
        gatewayToken: 'pm_123',
        cardInfo: defaultCardInfo,
      });
      method.remove();

      expect(() => method.setAsDefault()).toThrow(
        'Cannot set inactive payment method as default',
      );
    });
  });

  describe('remove', () => {
    it('should remove payment method', () => {
      const method = PaymentMethod.create({
        customerId: 'customer-123',
        type: PaymentMethodType.CARD,
        gatewayToken: 'pm_123',
        cardInfo: defaultCardInfo,
        isDefault: true,
      });
      method.clearDomainEvents();

      method.remove();

      expect(method.isActive).toBe(false);
      expect(method.isDefault).toBe(false);
      expect(method.domainEvents.length).toBe(1);
      expect(method.domainEvents[0].eventType).toBe('PaymentMethodRemoved');
    });

    it('should throw when removing already removed method', () => {
      const method = PaymentMethod.create({
        customerId: 'customer-123',
        type: PaymentMethodType.CARD,
        gatewayToken: 'pm_123',
        cardInfo: defaultCardInfo,
      });
      method.remove();

      expect(() => method.remove()).toThrow(
        'Payment method is already removed',
      );
    });
  });

  describe('isExpired', () => {
    it('should return false for non-expired card', () => {
      const method = PaymentMethod.create({
        customerId: 'customer-123',
        type: PaymentMethodType.CARD,
        gatewayToken: 'pm_123',
        cardInfo: {
          ...defaultCardInfo,
          expiryMonth: 12,
          expiryYear: 2030,
        },
      });

      expect(method.isExpired()).toBe(false);
    });

    it('should return true for expired card', () => {
      const method = PaymentMethod.create({
        customerId: 'customer-123',
        type: PaymentMethodType.CARD,
        gatewayToken: 'pm_123',
        cardInfo: {
          ...defaultCardInfo,
          expiryMonth: 1,
          expiryYear: 2020,
        },
      });

      expect(method.isExpired()).toBe(true);
    });

    it('should return false for non-card payment method', () => {
      const method = PaymentMethod.create({
        customerId: 'customer-123',
        type: PaymentMethodType.BANK_TRANSFER,
        gatewayToken: 'pm_123',
      });

      expect(method.isExpired()).toBe(false);
    });
  });
});

describe('CardInfo', () => {
  it('should create valid card info', () => {
    const cardInfo = CardInfo.create({
      brand: CardBrand.MASTERCARD,
      last4: '1234',
      expiryMonth: 6,
      expiryYear: 2026,
      holderName: 'Jane Doe',
    });

    expect(cardInfo.brand).toBe(CardBrand.MASTERCARD);
    expect(cardInfo.displayNumber).toBe('**** **** **** 1234');
    expect(cardInfo.expiryDisplay).toBe('06/26');
  });

  it('should throw for invalid last4', () => {
    expect(() =>
      CardInfo.create({
        brand: CardBrand.VISA,
        last4: '12', // Too short
        expiryMonth: 12,
        expiryYear: 2025,
      }),
    ).toThrow('Card last4 must be exactly 4 digits');
  });

  it('should throw for invalid expiry month', () => {
    expect(() =>
      CardInfo.create({
        brand: CardBrand.VISA,
        last4: '1234',
        expiryMonth: 13, // Invalid
        expiryYear: 2025,
      }),
    ).toThrow('Invalid expiry month');
  });
});

describe('PaymentAmount', () => {
  it('should create valid payment amount', () => {
    const amount = PaymentAmount.create(99.99, 'USD');

    expect(amount.amount).toBe(99.99);
    expect(amount.currency).toBe('USD');
    expect(amount.amountInCents).toBe(9999);
  });

  it('should create from cents', () => {
    const amount = PaymentAmount.fromCents(1500, 'EUR');

    expect(amount.amount).toBe(15);
    expect(amount.currency).toBe('EUR');
  });

  it('should add amounts', () => {
    const a = PaymentAmount.create(50, 'USD');
    const b = PaymentAmount.create(30, 'USD');

    const result = a.add(b);

    expect(result.amount).toBe(80);
  });

  it('should throw when adding different currencies', () => {
    const a = PaymentAmount.create(50, 'USD');
    const b = PaymentAmount.create(30, 'EUR');

    expect(() => a.add(b)).toThrow(
      'Cannot add amounts with different currencies',
    );
  });

  it('should throw for negative amount', () => {
    expect(() => PaymentAmount.create(-10, 'USD')).toThrow(
      'Payment amount cannot be negative',
    );
  });
});

describe('GatewayTransactionId', () => {
  it('should create valid gateway transaction id', () => {
    const txnId = GatewayTransactionId.create('stripe', 'pi_123abc', {
      foo: 'bar',
    });

    expect(txnId.gatewayId).toBe('stripe');
    expect(txnId.transactionId).toBe('pi_123abc');
    expect(txnId.metadata).toEqual({ foo: 'bar' });
  });

  it('should throw for empty gateway id', () => {
    expect(() => GatewayTransactionId.create('', 'txn_123')).toThrow(
      'Gateway ID is required',
    );
  });

  it('should throw for empty transaction id', () => {
    expect(() => GatewayTransactionId.create('stripe', '')).toThrow(
      'Transaction ID is required',
    );
  });
});
