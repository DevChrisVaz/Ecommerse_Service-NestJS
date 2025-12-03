import { Order } from '../entities/order';
import { OrderId, OrderStatus, ShippingAddress } from '../value-objects';
import { Money } from '../../../../shared/domain/money';

describe('Order', () => {
  const createTestAddress = () =>
    ShippingAddress.create({
      recipientName: 'John Doe',
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
      country: 'USA',
      phone: '+1-555-123-4567',
    });

  const createTestOrder = (
    overrides: Partial<Parameters<typeof Order.place>[0]> = {},
  ) =>
    Order.place({
      customerId: overrides.customerId ?? 'customer-123',
      cartId: overrides.cartId ?? 'cart-456',
      items: overrides.items ?? [
        {
          variantId: 'variant-1',
          productId: 'product-1',
          productName: 'Test Product',
          variantName: 'Default',
          sku: 'SKU-001',
          quantity: 2,
          unitPrice: Money.create(1000, 'USD'),
        },
      ],
      shippingAddress: overrides.shippingAddress ?? createTestAddress(),
      subtotal: overrides.subtotal ?? 2000,
      discount: overrides.discount ?? 0,
      shipping: overrides.shipping ?? 500,
      tax: overrides.tax ?? 150,
      currency: overrides.currency ?? 'USD',
      promotionIds: overrides.promotionIds ?? [],
    });

  describe('place', () => {
    it('should create an order with PENDING status', () => {
      const order = createTestOrder();

      expect(order.status).toBe(OrderStatus.PENDING);
      expect(order.customerId).toBe('customer-123');
      expect(order.cartId).toBe('cart-456');
    });

    it('should calculate totals correctly', () => {
      const order = createTestOrder({
        subtotal: 2000,
        discount: 200,
        shipping: 500,
        tax: 150,
      });

      expect(order.totals.subtotal).toBe(2000);
      expect(order.totals.discount).toBe(200);
      expect(order.totals.shipping).toBe(500);
      expect(order.totals.tax).toBe(150);
      expect(order.totals.total).toBe(2450); // 2000 - 200 + 500 + 150
    });

    it('should emit OrderPlacedEvent', () => {
      const order = createTestOrder();

      expect(order.domainEvents).toHaveLength(1);
      expect(order.domainEvents[0].eventType).toBe('OrderPlaced');
    });

    it('should use provided ID', () => {
      const id = OrderId.generate();
      const order = Order.place({
        id,
        customerId: 'customer-123',
        cartId: 'cart-456',
        items: [
          {
            variantId: 'variant-1',
            productId: 'product-1',
            productName: 'Test Product',
            variantName: 'Default',
            sku: 'SKU-001',
            quantity: 1,
            unitPrice: Money.create(1000, 'USD'),
          },
        ],
        shippingAddress: createTestAddress(),
        subtotal: 1000,
        currency: 'USD',
      });

      expect(order.id.equals(id)).toBe(true);
    });

    it('should set version to 1', () => {
      const order = createTestOrder();

      expect(order.version).toBe(1);
    });
  });

  describe('confirm', () => {
    it('should transition from PENDING to CONFIRMED', () => {
      const order = createTestOrder();
      order.clearDomainEvents();

      order.confirm();

      expect(order.status).toBe(OrderStatus.CONFIRMED);
      expect(order.domainEvents).toHaveLength(1);
      expect(order.domainEvents[0].eventType).toBe('OrderConfirmed');
    });

    it('should throw when not in PENDING status', () => {
      const order = createTestOrder();
      order.confirm();
      order.recordPayment({
        paymentId: 'pay-123',
        amount: 2650,
        currency: 'USD',
        paymentMethod: 'card',
      });

      expect(() => order.confirm()).toThrow('Cannot transition');
    });
  });

  describe('recordPayment', () => {
    it('should transition from CONFIRMED to PAID', () => {
      const order = createTestOrder();
      order.confirm();
      order.clearDomainEvents();

      order.recordPayment({
        paymentId: 'pay-123',
        amount: 2650,
        currency: 'USD',
        paymentMethod: 'credit_card',
      });

      expect(order.status).toBe(OrderStatus.PAID);
      expect(order.payment).toBeDefined();
      expect(order.payment?.paymentId).toBe('pay-123');
      expect(order.domainEvents).toHaveLength(1);
      expect(order.domainEvents[0].eventType).toBe('OrderPaymentReceived');
    });

    it('should throw when not in CONFIRMED status', () => {
      const order = createTestOrder();

      expect(() =>
        order.recordPayment({
          paymentId: 'pay-123',
          amount: 2650,
          currency: 'USD',
          paymentMethod: 'card',
        }),
      ).toThrow('Cannot transition');
    });
  });

  describe('startProcessing', () => {
    it('should transition from PAID to PROCESSING', () => {
      const order = createTestOrder();
      order.confirm();
      order.recordPayment({
        paymentId: 'pay-123',
        amount: 2650,
        currency: 'USD',
        paymentMethod: 'card',
      });
      order.clearDomainEvents();

      order.startProcessing();

      expect(order.status).toBe(OrderStatus.PROCESSING);
      expect(order.domainEvents).toHaveLength(1);
      expect(order.domainEvents[0].eventType).toBe('OrderProcessingStarted');
    });
  });

  describe('ship', () => {
    it('should transition from PROCESSING to SHIPPED', () => {
      const order = createTestOrder();
      order.confirm();
      order.recordPayment({
        paymentId: 'pay-123',
        amount: 2650,
        currency: 'USD',
        paymentMethod: 'card',
      });
      order.startProcessing();
      order.clearDomainEvents();

      order.ship({
        trackingNumber: 'TRACK123456',
        carrier: 'FedEx',
        estimatedDeliveryDate: new Date('2024-12-25'),
      });

      expect(order.status).toBe(OrderStatus.SHIPPED);
      expect(order.shipping).toBeDefined();
      expect(order.shipping?.trackingNumber).toBe('TRACK123456');
      expect(order.shipping?.carrier).toBe('FedEx');
      expect(order.domainEvents).toHaveLength(1);
      expect(order.domainEvents[0].eventType).toBe('OrderShipped');
    });
  });

  describe('deliver', () => {
    it('should transition from SHIPPED to DELIVERED', () => {
      const order = createTestOrder();
      order.confirm();
      order.recordPayment({
        paymentId: 'pay-123',
        amount: 2650,
        currency: 'USD',
        paymentMethod: 'card',
      });
      order.startProcessing();
      order.ship({ trackingNumber: 'TRACK123', carrier: 'FedEx' });
      order.clearDomainEvents();

      order.deliver('John Doe');

      expect(order.status).toBe(OrderStatus.DELIVERED);
      expect(order.deliveredAt).toBeDefined();
      expect(order.domainEvents).toHaveLength(1);
      expect(order.domainEvents[0].eventType).toBe('OrderDelivered');
    });
  });

  describe('cancel', () => {
    it('should cancel a PENDING order', () => {
      const order = createTestOrder();
      order.clearDomainEvents();

      order.cancel('Customer request', 'system');

      expect(order.status).toBe(OrderStatus.CANCELLED);
      expect(order.domainEvents).toHaveLength(1);
      expect(order.domainEvents[0].eventType).toBe('OrderCancelled');
    });

    it('should cancel a CONFIRMED order', () => {
      const order = createTestOrder();
      order.confirm();
      order.clearDomainEvents();

      order.cancel('Changed mind', 'customer');

      expect(order.status).toBe(OrderStatus.CANCELLED);
    });

    it('should throw when cancelling DELIVERED order', () => {
      const order = createTestOrder();
      order.confirm();
      order.recordPayment({
        paymentId: 'pay-123',
        amount: 2650,
        currency: 'USD',
        paymentMethod: 'card',
      });
      order.startProcessing();
      order.ship({ trackingNumber: 'TRACK123', carrier: 'FedEx' });
      order.deliver();

      expect(() => order.cancel('Too late', 'customer')).toThrow(
        'Cannot transition',
      );
    });
  });

  describe('refund', () => {
    it('should refund a PAID order', () => {
      const order = createTestOrder();
      order.confirm();
      order.recordPayment({
        paymentId: 'pay-123',
        amount: 2650,
        currency: 'USD',
        paymentMethod: 'card',
      });
      order.clearDomainEvents();

      order.refund({
        refundId: 'refund-123',
        amount: 2650,
        reason: 'Customer dissatisfied',
      });

      expect(order.status).toBe(OrderStatus.REFUNDED);
      expect(order.domainEvents).toHaveLength(1);
      expect(order.domainEvents[0].eventType).toBe('OrderRefunded');
    });

    it('should refund a DELIVERED order', () => {
      const order = createTestOrder();
      order.confirm();
      order.recordPayment({
        paymentId: 'pay-123',
        amount: 2650,
        currency: 'USD',
        paymentMethod: 'card',
      });
      order.startProcessing();
      order.ship({ trackingNumber: 'TRACK123', carrier: 'FedEx' });
      order.deliver();
      order.clearDomainEvents();

      order.refund({
        refundId: 'refund-123',
        amount: 2650,
        reason: 'Return request',
      });

      expect(order.status).toBe(OrderStatus.REFUNDED);
    });

    it('should throw when refunding PENDING order', () => {
      const order = createTestOrder();

      expect(() =>
        order.refund({
          refundId: 'refund-123',
          amount: 2650,
          reason: 'Reason',
        }),
      ).toThrow('Cannot transition');
    });
  });

  describe('addNote', () => {
    it('should add a note to the order', () => {
      const order = createTestOrder();
      order.clearDomainEvents();

      order.addNote('Customer called about delivery', true, 'support-agent');

      expect(order.notes).toHaveLength(1);
      expect(order.notes[0].content).toBe('Customer called about delivery');
      expect(order.notes[0].isInternal).toBe(true);
      expect(order.domainEvents).toHaveLength(1);
      expect(order.domainEvents[0].eventType).toBe('OrderNoteAdded');
    });

    it('should add multiple notes', () => {
      const order = createTestOrder();

      order.addNote('First note', false, 'customer');
      order.addNote('Second note', true, 'agent');

      expect(order.notes).toHaveLength(2);
    });
  });

  describe('version tracking', () => {
    it('should increment version on state changes', () => {
      const order = createTestOrder();
      expect(order.version).toBe(1);

      order.confirm();
      expect(order.version).toBe(2);

      order.recordPayment({
        paymentId: 'pay-123',
        amount: 2650,
        currency: 'USD',
        paymentMethod: 'card',
      });
      expect(order.version).toBe(3);

      order.addNote('Note', true, 'agent');
      expect(order.version).toBe(4);
    });
  });

  describe('state machine', () => {
    it('should follow valid transitions', () => {
      const order = createTestOrder();

      // PENDING -> CONFIRMED
      expect(order.status).toBe(OrderStatus.PENDING);
      order.confirm();
      expect(order.status).toBe(OrderStatus.CONFIRMED);

      // CONFIRMED -> PAID
      order.recordPayment({
        paymentId: 'pay-123',
        amount: 2650,
        currency: 'USD',
        paymentMethod: 'card',
      });
      expect(order.status).toBe(OrderStatus.PAID);

      // PAID -> PROCESSING
      order.startProcessing();
      expect(order.status).toBe(OrderStatus.PROCESSING);

      // PROCESSING -> SHIPPED
      order.ship({ trackingNumber: 'TRACK123', carrier: 'FedEx' });
      expect(order.status).toBe(OrderStatus.SHIPPED);

      // SHIPPED -> DELIVERED
      order.deliver();
      expect(order.status).toBe(OrderStatus.DELIVERED);
    });

    it('should not allow invalid transitions', () => {
      const order = createTestOrder();

      // Cannot go directly to PAID
      expect(() =>
        order.recordPayment({
          paymentId: 'pay-123',
          amount: 2650,
          currency: 'USD',
          paymentMethod: 'card',
        }),
      ).toThrow();

      // Cannot go directly to SHIPPED
      expect(() =>
        order.ship({ trackingNumber: 'TRACK123', carrier: 'FedEx' }),
      ).toThrow();

      // Cannot go directly to DELIVERED
      expect(() => order.deliver()).toThrow();
    });
  });

  describe('ShippingAddress', () => {
    it('should format address correctly', () => {
      const address = createTestAddress();

      expect(address.formattedAddress).toContain('John Doe');
      expect(address.formattedAddress).toContain('123 Main St');
      expect(address.formattedAddress).toContain('New York');
    });

    it('should throw for missing required fields', () => {
      expect(() =>
        ShippingAddress.create({
          recipientName: '',
          street: '123 Main St',
          city: 'New York',
          state: 'NY',
          postalCode: '10001',
          country: 'USA',
        }),
      ).toThrow('Recipient name is required');
    });
  });
});
