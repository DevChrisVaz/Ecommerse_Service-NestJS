import { StockItem } from '../entities/stock-item';
import { StockItemId, ReservationId, Quantity } from '../value-objects';
import { BusinessRuleViolationError } from '../../../../shared/domain/errors';

describe('StockItem', () => {
  describe('create', () => {
    it('should create a stock item with default values', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
      });

      expect(stockItem.variantId).toBe('variant-123');
      expect(stockItem.sku).toBe('SKU-001');
      expect(stockItem.availableQuantity.value).toBe(0);
      expect(stockItem.reservedQuantity.value).toBe(0);
      expect(stockItem.lowStockThreshold).toBe(10);
    });

    it('should create with initial quantity', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 100,
      });

      expect(stockItem.availableQuantity.value).toBe(100);
      expect(stockItem.totalQuantity.value).toBe(100);
    });

    it('should create with custom low stock threshold', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        lowStockThreshold: 25,
      });

      expect(stockItem.lowStockThreshold).toBe(25);
    });

    it('should emit StockItemCreatedEvent', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
      });

      expect(stockItem.domainEvents).toHaveLength(1);
      expect(stockItem.domainEvents[0].eventType).toBe('StockItemCreated');
    });

    it('should generate ID if not provided', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
      });

      expect(stockItem.id).toBeDefined();
      expect(stockItem.id.value).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
      );
    });
  });

  describe('addStock', () => {
    it('should add stock to available quantity', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 50,
      });
      stockItem.clearDomainEvents();

      stockItem.addStock(30, 'Restocking');

      expect(stockItem.availableQuantity.value).toBe(80);
      expect(stockItem.domainEvents).toHaveLength(1);
      expect(stockItem.domainEvents[0].eventType).toBe('StockAdded');
    });
  });

  describe('removeStock', () => {
    it('should remove stock from available quantity', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 50,
      });
      stockItem.clearDomainEvents();

      stockItem.removeStock(20, 'Sold');

      expect(stockItem.availableQuantity.value).toBe(30);
      expect(stockItem.domainEvents).toHaveLength(1);
      expect(stockItem.domainEvents[0].eventType).toBe('StockRemoved');
    });

    it('should throw when removing more than available', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 10,
      });

      expect(() => stockItem.removeStock(20, 'Sold')).toThrow(
        BusinessRuleViolationError,
      );
    });

    it('should emit LowStockAlertEvent when below threshold', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 20,
        lowStockThreshold: 10,
      });
      stockItem.clearDomainEvents();

      stockItem.removeStock(15, 'Sold');

      expect(stockItem.availableQuantity.value).toBe(5);
      expect(stockItem.isLowStock).toBe(true);
      expect(
        stockItem.domainEvents.some((e) => e.eventType === 'LowStockAlert'),
      ).toBe(true);
    });

    it('should emit OutOfStockEvent when quantity becomes zero', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 10,
      });
      stockItem.clearDomainEvents();

      stockItem.removeStock(10, 'Sold');

      expect(stockItem.isOutOfStock).toBe(true);
      expect(
        stockItem.domainEvents.some((e) => e.eventType === 'OutOfStock'),
      ).toBe(true);
    });
  });

  describe('reserve', () => {
    it('should create a reservation', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 100,
      });
      stockItem.clearDomainEvents();

      const reservation = stockItem.reserve({
        quantity: 10,
        cartId: 'cart-123',
      });

      expect(reservation).toBeDefined();
      expect(stockItem.availableQuantity.value).toBe(90);
      expect(stockItem.reservedQuantity.value).toBe(10);
      expect(stockItem.domainEvents).toHaveLength(1);
      expect(stockItem.domainEvents[0].eventType).toBe('StockReserved');
    });

    it('should create reservation with order ID', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 100,
      });

      const reservation = stockItem.reserve({
        quantity: 5,
        orderId: 'order-123',
      });

      expect(reservation.orderId).toBe('order-123');
    });

    it('should throw when reserving more than available', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 10,
      });

      expect(() =>
        stockItem.reserve({ quantity: 20, cartId: 'cart-123' }),
      ).toThrow(BusinessRuleViolationError);
    });

    it('should set reservation expiration', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 100,
      });

      const reservation = stockItem.reserve({
        quantity: 5,
        cartId: 'cart-123',
        ttlMinutes: 30,
      });

      const expectedExpiry = new Date(Date.now() + 30 * 60 * 1000);
      expect(reservation.expiresAt.getTime()).toBeCloseTo(
        expectedExpiry.getTime(),
        -3,
      );
    });
  });

  describe('releaseReservation', () => {
    it('should release a reservation and restore stock', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 100,
      });
      const reservation = stockItem.reserve({
        quantity: 10,
        cartId: 'cart-123',
      });
      stockItem.clearDomainEvents();

      stockItem.releaseReservation(reservation.id, 'Cart abandoned');

      expect(stockItem.availableQuantity.value).toBe(100);
      expect(stockItem.reservedQuantity.value).toBe(0);
      expect(stockItem.domainEvents).toHaveLength(1);
      expect(stockItem.domainEvents[0].eventType).toBe('ReservationReleased');
    });

    it('should throw for non-existent reservation', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 100,
      });

      expect(() =>
        stockItem.releaseReservation(
          ReservationId.generate(),
          'Reason',
        ),
      ).toThrow(BusinessRuleViolationError);
    });

    it('should be idempotent for already released reservations', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 100,
      });
      const reservation = stockItem.reserve({
        quantity: 10,
        cartId: 'cart-123',
      });
      stockItem.releaseReservation(reservation.id, 'First release');
      stockItem.clearDomainEvents();

      // Second release should be no-op
      stockItem.releaseReservation(reservation.id, 'Second release');

      expect(stockItem.domainEvents).toHaveLength(0);
      expect(stockItem.availableQuantity.value).toBe(100);
    });
  });

  describe('confirmReservation', () => {
    it('should confirm a reservation', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 100,
      });
      const reservation = stockItem.reserve({
        quantity: 10,
        cartId: 'cart-123',
      });
      stockItem.clearDomainEvents();

      stockItem.confirmReservation(reservation.id, 'order-123');

      expect(stockItem.reservedQuantity.value).toBe(0);
      expect(stockItem.availableQuantity.value).toBe(90); // Stock was already moved
      expect(stockItem.domainEvents).toHaveLength(1);
      expect(stockItem.domainEvents[0].eventType).toBe('ReservationConfirmed');
    });

    it('should throw for non-existent reservation', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 100,
      });

      expect(() =>
        stockItem.confirmReservation(
          ReservationId.generate(),
          'order-123',
        ),
      ).toThrow(BusinessRuleViolationError);
    });

    it('should throw for already confirmed/released reservation', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 100,
      });
      const reservation = stockItem.reserve({
        quantity: 10,
        cartId: 'cart-123',
      });
      stockItem.confirmReservation(reservation.id, 'order-123');

      expect(() =>
        stockItem.confirmReservation(reservation.id, 'order-456'),
      ).toThrow(BusinessRuleViolationError);
    });
  });

  describe('releaseExpiredReservations', () => {
    it('should release expired reservations', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 100,
      });

      // Create reservation with very short TTL
      stockItem.reserve({
        quantity: 10,
        cartId: 'cart-123',
        ttlMinutes: -1, // Already expired
      });
      stockItem.clearDomainEvents();

      const releasedCount = stockItem.releaseExpiredReservations();

      expect(releasedCount).toBe(1);
      expect(stockItem.availableQuantity.value).toBe(100);
      expect(stockItem.reservedQuantity.value).toBe(0);
    });

    it('should not release non-expired reservations', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 100,
      });

      stockItem.reserve({
        quantity: 10,
        cartId: 'cart-123',
        ttlMinutes: 60,
      });
      stockItem.clearDomainEvents();

      const releasedCount = stockItem.releaseExpiredReservations();

      expect(releasedCount).toBe(0);
      expect(stockItem.availableQuantity.value).toBe(90);
      expect(stockItem.reservedQuantity.value).toBe(10);
    });
  });

  describe('stock levels', () => {
    it('should calculate total quantity correctly', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 100,
      });
      stockItem.reserve({ quantity: 30, cartId: 'cart-123' });

      expect(stockItem.totalQuantity.value).toBe(100);
      expect(stockItem.availableQuantity.value).toBe(70);
      expect(stockItem.reservedQuantity.value).toBe(30);
    });

    it('should detect low stock', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 15,
        lowStockThreshold: 20,
      });

      expect(stockItem.isLowStock).toBe(true);
    });

    it('should detect out of stock', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 0,
      });

      expect(stockItem.isOutOfStock).toBe(true);
    });

    it('should update low stock threshold', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 50,
        lowStockThreshold: 10,
      });

      expect(stockItem.isLowStock).toBe(false);

      stockItem.setLowStockThreshold(60);

      expect(stockItem.isLowStock).toBe(true);
    });
  });

  describe('getReservation', () => {
    it('should return reservation by ID', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 100,
      });
      const reservation = stockItem.reserve({
        quantity: 10,
        cartId: 'cart-123',
      });

      const found = stockItem.getReservation(reservation.id);

      expect(found).toBeDefined();
      expect(found?.id.value).toBe(reservation.id.value);
    });

    it('should return undefined for non-existent reservation', () => {
      const stockItem = StockItem.create({
        variantId: 'variant-123',
        sku: 'SKU-001',
        initialQuantity: 100,
      });

      const found = stockItem.getReservation(ReservationId.generate());

      expect(found).toBeUndefined();
    });
  });
});
