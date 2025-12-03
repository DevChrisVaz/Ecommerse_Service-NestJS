import { Cart } from '../entities/cart';
import { CartItem } from '../entities/cart-item';
import { CartId, CartStatus } from '../value-objects';
import { Money } from '../../../../shared/domain/money';

describe('Cart', () => {
  const createTestItem = (
    overrides: Partial<{
      variantId: string;
      productId: string;
      productName: string;
      variantName: string;
      sku: string;
      quantity: number;
      unitPrice: Money;
    }> = {},
  ) =>
    CartItem.create({
      variantId: overrides.variantId ?? 'variant-1',
      productId: overrides.productId ?? 'product-1',
      productName: overrides.productName ?? 'Test Product',
      variantName: overrides.variantName ?? 'Default',
      sku: overrides.sku ?? 'SKU-001',
      quantity: overrides.quantity ?? 1,
      unitPrice: overrides.unitPrice ?? Money.create(1000, 'USD'),
    });

  describe('create', () => {
    it('should create a cart with default values', () => {
      const cart = Cart.create({ sessionId: 'session-123' });

      expect(cart.sessionId).toBe('session-123');
      expect(cart.customerId).toBeNull();
      expect(cart.status).toBe(CartStatus.ACTIVE);
      expect(cart.currency).toBe('USD');
      expect(cart.isEmpty).toBe(true);
    });

    it('should create a cart with customer ID', () => {
      const cart = Cart.create({
        sessionId: 'session-123',
        customerId: 'customer-456',
      });

      expect(cart.customerId).toBe('customer-456');
    });

    it('should use provided ID', () => {
      const id = CartId.generate();
      const cart = Cart.create({ id, sessionId: 'session-123' });

      expect(cart.id.equals(id)).toBe(true);
    });

    it('should create with custom currency', () => {
      const cart = Cart.create({
        sessionId: 'session-123',
        currency: 'EUR',
      });

      expect(cart.currency).toBe('EUR');
    });

    it('should emit CartCreatedEvent', () => {
      const cart = Cart.create({ sessionId: 'session-123' });

      expect(cart.domainEvents).toHaveLength(1);
      expect(cart.domainEvents[0].eventType).toBe('CartCreated');
    });

    it('should set expiration time', () => {
      const cart = Cart.create({
        sessionId: 'session-123',
        expiresInHours: 48,
      });

      const expectedExpiry = Date.now() + 48 * 60 * 60 * 1000;
      expect(cart.expiresAt.getTime()).toBeCloseTo(expectedExpiry, -3);
    });
  });

  describe('addItem', () => {
    it('should add an item to the cart', () => {
      const cart = Cart.create({ sessionId: 'session-123' });
      cart.clearDomainEvents();

      const item = createTestItem();
      cart.addItem(item);

      expect(cart.items).toHaveLength(1);
      expect(cart.isEmpty).toBe(false);
      expect(cart.domainEvents).toHaveLength(1);
      expect(cart.domainEvents[0].eventType).toBe('ItemAddedToCart');
    });

    it('should increase quantity for existing variant', () => {
      const cart = Cart.create({ sessionId: 'session-123' });
      const item1 = createTestItem({ quantity: 2 });
      cart.addItem(item1);
      cart.clearDomainEvents();

      const item2 = createTestItem({ quantity: 3 });
      cart.addItem(item2);

      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].quantity).toBe(5);
      expect(cart.domainEvents).toHaveLength(1);
      expect(cart.domainEvents[0].eventType).toBe('ItemQuantityUpdated');
    });

    it('should recalculate totals', () => {
      const cart = Cart.create({ sessionId: 'session-123' });

      cart.addItem(
        createTestItem({ quantity: 2, unitPrice: Money.create(1000, 'USD') }),
      );

      expect(cart.totals.subtotal).toBe(2000);
    });

    it('should throw when cart is not active', () => {
      const cart = Cart.create({ sessionId: 'session-123' });
      cart.markAsConverted('order-123');

      expect(() => cart.addItem(createTestItem())).toThrow(
        'Cart is not active',
      );
    });
  });

  describe('removeItem', () => {
    it('should remove an item from the cart', () => {
      const cart = Cart.create({ sessionId: 'session-123' });
      const item = createTestItem({ variantId: 'variant-1' });
      cart.addItem(item);
      cart.clearDomainEvents();

      cart.removeItem('variant-1');

      expect(cart.items).toHaveLength(0);
      expect(cart.isEmpty).toBe(true);
      expect(cart.domainEvents).toHaveLength(1);
      expect(cart.domainEvents[0].eventType).toBe('ItemRemovedFromCart');
    });

    it('should throw for non-existent item', () => {
      const cart = Cart.create({ sessionId: 'session-123' });

      expect(() => cart.removeItem('non-existent')).toThrow('not found');
    });

    it('should recalculate totals', () => {
      const cart = Cart.create({ sessionId: 'session-123' });
      cart.addItem(
        createTestItem({
          variantId: 'v1',
          quantity: 2,
          unitPrice: Money.create(1000, 'USD'),
        }),
      );
      cart.addItem(
        createTestItem({
          variantId: 'v2',
          quantity: 1,
          unitPrice: Money.create(500, 'USD'),
        }),
      );

      expect(cart.totals.subtotal).toBe(2500);

      cart.removeItem('v1');

      expect(cart.totals.subtotal).toBe(500);
    });
  });

  describe('updateItemQuantity', () => {
    it('should update item quantity', () => {
      const cart = Cart.create({ sessionId: 'session-123' });
      cart.addItem(createTestItem({ variantId: 'variant-1', quantity: 2 }));
      cart.clearDomainEvents();

      cart.updateItemQuantity('variant-1', 5);

      expect(cart.items[0].quantity).toBe(5);
      expect(cart.domainEvents).toHaveLength(1);
      expect(cart.domainEvents[0].eventType).toBe('ItemQuantityUpdated');
    });

    it('should remove item when quantity is less than 1', () => {
      const cart = Cart.create({ sessionId: 'session-123' });
      cart.addItem(createTestItem({ variantId: 'variant-1' }));
      cart.clearDomainEvents();

      cart.updateItemQuantity('variant-1', 0);

      expect(cart.items).toHaveLength(0);
      expect(cart.domainEvents).toHaveLength(1);
      expect(cart.domainEvents[0].eventType).toBe('ItemRemovedFromCart');
    });

    it('should throw for non-existent item', () => {
      const cart = Cart.create({ sessionId: 'session-123' });

      expect(() => cart.updateItemQuantity('non-existent', 5)).toThrow(
        'not found',
      );
    });
  });

  describe('clear', () => {
    it('should remove all items', () => {
      const cart = Cart.create({ sessionId: 'session-123' });
      cart.addItem(createTestItem({ variantId: 'v1' }));
      cart.addItem(createTestItem({ variantId: 'v2' }));
      cart.clearDomainEvents();

      cart.clear();

      expect(cart.items).toHaveLength(0);
      expect(cart.isEmpty).toBe(true);
      expect(cart.domainEvents).toHaveLength(1);
      expect(cart.domainEvents[0].eventType).toBe('CartCleared');
    });

    it('should reset totals', () => {
      const cart = Cart.create({ sessionId: 'session-123' });
      cart.addItem(
        createTestItem({ quantity: 5, unitPrice: Money.create(1000, 'USD') }),
      );

      cart.clear();

      expect(cart.totals.subtotal).toBe(0);
      expect(cart.totals.total).toBe(0);
    });

    it('should remove applied promotions', () => {
      const cart = Cart.create({ sessionId: 'session-123' });
      cart.addItem(createTestItem());
      cart.applyPromotion('promo-1', 100);

      cart.clear();

      expect(cart.appliedPromotionIds).toHaveLength(0);
    });
  });

  describe('applyPromotion', () => {
    it('should apply a promotion', () => {
      const cart = Cart.create({ sessionId: 'session-123' });
      cart.addItem(createTestItem({ unitPrice: Money.create(1000, 'USD') }));
      cart.clearDomainEvents();

      cart.applyPromotion('promo-1', 200);

      expect(cart.appliedPromotionIds).toContain('promo-1');
      expect(cart.totals.discount).toBe(200);
      expect(cart.domainEvents).toHaveLength(1);
      expect(cart.domainEvents[0].eventType).toBe('PromotionApplied');
    });

    it('should throw when applying duplicate promotion', () => {
      const cart = Cart.create({ sessionId: 'session-123' });
      cart.addItem(createTestItem());
      cart.applyPromotion('promo-1', 100);

      expect(() => cart.applyPromotion('promo-1', 100)).toThrow(
        'already applied',
      );
    });

    it('should stack multiple promotions', () => {
      const cart = Cart.create({ sessionId: 'session-123' });
      cart.addItem(createTestItem());

      cart.applyPromotion('promo-1', 100);
      cart.applyPromotion('promo-2', 50);

      expect(cart.totals.discount).toBe(150);
      expect(cart.appliedPromotionIds).toHaveLength(2);
    });
  });

  describe('removePromotion', () => {
    it('should remove a promotion', () => {
      const cart = Cart.create({ sessionId: 'session-123' });
      cart.addItem(createTestItem());
      cart.applyPromotion('promo-1', 100);

      cart.removePromotion('promo-1', 100);

      expect(cart.appliedPromotionIds).not.toContain('promo-1');
      expect(cart.totals.discount).toBe(0);
    });

    it('should throw when removing unapplied promotion', () => {
      const cart = Cart.create({ sessionId: 'session-123' });

      expect(() => cart.removePromotion('promo-1', 100)).toThrow('not applied');
    });
  });

  describe('status transitions', () => {
    it('should mark cart as abandoned', () => {
      const cart = Cart.create({ sessionId: 'session-123' });
      cart.clearDomainEvents();

      cart.markAsAbandoned();

      expect(cart.status).toBe(CartStatus.ABANDONED);
      expect(cart.domainEvents).toHaveLength(1);
      expect(cart.domainEvents[0].eventType).toBe('CartAbandoned');
    });

    it('should mark cart as converted', () => {
      const cart = Cart.create({ sessionId: 'session-123' });
      cart.clearDomainEvents();

      cart.markAsConverted('order-123');

      expect(cart.status).toBe(CartStatus.CONVERTED);
      expect(cart.domainEvents).toHaveLength(1);
      expect(cart.domainEvents[0].eventType).toBe('CartConverted');
    });

    it('should throw when abandoning non-active cart', () => {
      const cart = Cart.create({ sessionId: 'session-123' });
      cart.markAsConverted('order-123');

      expect(() => cart.markAsAbandoned()).toThrow(
        'only abandon an active cart',
      );
    });

    it('should throw when converting non-active cart', () => {
      const cart = Cart.create({ sessionId: 'session-123' });
      cart.markAsAbandoned();

      expect(() => cart.markAsConverted('order-123')).toThrow(
        'only convert an active cart',
      );
    });
  });

  describe('extendExpiration', () => {
    it('should extend expiration time', () => {
      const cart = Cart.create({
        sessionId: 'session-123',
        expiresInHours: 24,
      });
      const originalExpiry = cart.expiresAt.getTime();

      cart.extendExpiration(12);

      expect(cart.expiresAt.getTime()).toBe(
        originalExpiry + 12 * 60 * 60 * 1000,
      );
    });
  });

  describe('assignCustomer', () => {
    it('should assign customer to cart', () => {
      const cart = Cart.create({ sessionId: 'session-123' });

      cart.assignCustomer('customer-456');

      expect(cart.customerId).toBe('customer-456');
    });
  });

  describe('totalQuantity', () => {
    it('should calculate total quantity of all items', () => {
      const cart = Cart.create({ sessionId: 'session-123' });
      cart.addItem(createTestItem({ variantId: 'v1', quantity: 3 }));
      cart.addItem(createTestItem({ variantId: 'v2', quantity: 2 }));
      cart.addItem(createTestItem({ variantId: 'v3', quantity: 5 }));

      expect(cart.totalQuantity).toBe(10);
    });
  });
});
