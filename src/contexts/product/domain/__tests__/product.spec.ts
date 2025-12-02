import { Product } from '../entities/product';
import { ProductId, VariantId, CategoryId, ProductStatus } from '../value-objects';
import { Money } from '../../../../shared/domain/money';
import { BusinessRuleViolationError, ValidationError } from '../../../../shared/domain/errors';

// Helper to create valid category IDs
const createCategoryId = () => CategoryId.generate().value;

describe('Product', () => {
  describe('create', () => {
    it('should create a product with valid properties', () => {
      const product = Product.create({
        name: 'Test Product',
        description: 'A test product description',
      });

      expect(product.name).toBe('Test Product');
      expect(product.description).toBe('A test product description');
      expect(product.status).toBe(ProductStatus.DRAFT);
      expect(product.variants).toHaveLength(0);
    });

    it('should generate an ID if not provided', () => {
      const product = Product.create({
        name: 'Test Product',
        description: 'Description',
      });

      expect(product.id).toBeDefined();
      expect(product.id.value).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
      );
    });

    it('should use provided ID', () => {
      const id = ProductId.generate();
      const product = Product.create({
        id,
        name: 'Test Product',
        description: 'Description',
      });

      expect(product.id.equals(id)).toBe(true);
    });

    it('should emit ProductCreatedEvent', () => {
      const product = Product.create({
        name: 'Test Product',
        description: 'Description',
      });

      expect(product.domainEvents).toHaveLength(1);
      expect(product.domainEvents[0].eventType).toBe('ProductCreated');
    });

    it('should throw ValidationError for empty name', () => {
      expect(() =>
        Product.create({
          name: '',
          description: 'Description',
        }),
      ).toThrow(ValidationError);
    });

    it('should throw ValidationError for name exceeding 200 characters', () => {
      expect(() =>
        Product.create({
          name: 'a'.repeat(201),
          description: 'Description',
        }),
      ).toThrow(ValidationError);
    });

    it('should throw ValidationError for description exceeding 5000 characters', () => {
      expect(() =>
        Product.create({
          name: 'Test Product',
          description: 'a'.repeat(5001),
        }),
      ).toThrow(ValidationError);
    });

    it('should accept category IDs', () => {
      const catId1 = createCategoryId();
      const catId2 = createCategoryId();
      const product = Product.create({
        name: 'Test Product',
        description: 'Description',
        categoryIds: [catId1, catId2],
      });

      expect(product.categoryIds).toHaveLength(2);
      expect(product.categoryIds[0].value).toBe(catId1);
    });
  });

  describe('updateDetails', () => {
    it('should update name', () => {
      const product = Product.create({
        name: 'Original Name',
        description: 'Description',
      });
      product.clearDomainEvents();

      product.updateDetails({ name: 'Updated Name' });

      expect(product.name).toBe('Updated Name');
      expect(product.domainEvents).toHaveLength(1);
      expect(product.domainEvents[0].eventType).toBe('ProductUpdated');
    });

    it('should update description', () => {
      const product = Product.create({
        name: 'Name',
        description: 'Original Description',
      });
      product.clearDomainEvents();

      product.updateDetails({ description: 'New Description' });

      expect(product.description).toBe('New Description');
    });

    it('should update categories', () => {
      const catId1 = createCategoryId();
      const catId2 = createCategoryId();
      const catId3 = createCategoryId();
      const product = Product.create({
        name: 'Name',
        description: 'Description',
        categoryIds: [catId1],
      });
      product.clearDomainEvents();

      product.updateDetails({ categoryIds: [catId2, catId3] });

      expect(product.categoryIds).toHaveLength(2);
      expect(product.categoryIds[0].value).toBe(catId2);
    });

    it('should not emit event if no changes', () => {
      const product = Product.create({
        name: 'Name',
        description: 'Description',
      });
      product.clearDomainEvents();

      product.updateDetails({});

      expect(product.domainEvents).toHaveLength(0);
    });
  });

  describe('variants', () => {
    let product: Product;

    beforeEach(() => {
      product = Product.create({
        name: 'Test Product',
        description: 'Description',
      });
      product.clearDomainEvents();
    });

    it('should add a variant', () => {
      const variant = product.addVariant({
        sku: 'SKU-001',
        attributes: { color: 'red', size: 'M' },
        basePrice: Money.create(1999, 'USD'),
      });

      expect(product.variants).toHaveLength(1);
      expect(variant.sku.value).toBe('SKU-001');
      expect(product.domainEvents).toHaveLength(1);
      expect(product.domainEvents[0].eventType).toBe('VariantAdded');
    });

    it('should throw on duplicate SKU', () => {
      product.addVariant({
        sku: 'SKU-001',
        attributes: { color: 'red' },
        basePrice: Money.create(1999, 'USD'),
      });

      expect(() =>
        product.addVariant({
          sku: 'SKU-001',
          attributes: { color: 'blue' },
          basePrice: Money.create(2999, 'USD'),
        }),
      ).toThrow(BusinessRuleViolationError);
    });

    it('should throw on duplicate attributes', () => {
      product.addVariant({
        sku: 'SKU-001',
        attributes: { color: 'red', size: 'M' },
        basePrice: Money.create(1999, 'USD'),
      });

      expect(() =>
        product.addVariant({
          sku: 'SKU-002',
          attributes: { color: 'red', size: 'M' },
          basePrice: Money.create(2999, 'USD'),
        }),
      ).toThrow(BusinessRuleViolationError);
    });

    it('should update a variant', () => {
      const variant = product.addVariant({
        sku: 'SKU-001',
        attributes: { color: 'red' },
        basePrice: Money.create(1999, 'USD'),
      });
      product.clearDomainEvents();

      product.updateVariant(variant.id, {
        basePrice: Money.create(2499, 'USD'),
      });

      const updated = product.getVariant(variant.id);
      expect(updated?.basePrice.amount).toBe(2499);
      expect(product.domainEvents).toHaveLength(1);
      expect(product.domainEvents[0].eventType).toBe('VariantUpdated');
    });

    it('should remove a variant', () => {
      const variant = product.addVariant({
        sku: 'SKU-001',
        attributes: { color: 'red' },
        basePrice: Money.create(1999, 'USD'),
      });
      product.clearDomainEvents();

      product.removeVariant(variant.id);

      expect(product.variants).toHaveLength(0);
      expect(product.domainEvents).toHaveLength(1);
      expect(product.domainEvents[0].eventType).toBe('VariantRemoved');
    });

    it('should find variant by SKU', () => {
      product.addVariant({
        sku: 'SKU-001',
        attributes: { color: 'red' },
        basePrice: Money.create(1999, 'USD'),
      });

      const found = product.findVariantBySku('SKU-001');
      expect(found).toBeDefined();
      expect(found?.sku.value).toBe('SKU-001');
    });

    it('should find variant by attributes', () => {
      product.addVariant({
        sku: 'SKU-001',
        attributes: { color: 'red', size: 'M' },
        basePrice: Money.create(1999, 'USD'),
      });

      const found = product.findVariantByAttributes({ color: 'red', size: 'M' });
      expect(found).toBeDefined();
      expect(found?.sku.value).toBe('SKU-001');
    });
  });

  describe('status transitions', () => {
    let product: Product;

    beforeEach(() => {
      product = Product.create({
        name: 'Test Product',
        description: 'Description',
      });
      // Add an active variant for activation tests
      const variant = product.addVariant({
        sku: 'SKU-001',
        attributes: { color: 'red' },
        basePrice: Money.create(1999, 'USD'),
      });
      product.clearDomainEvents();
    });

    it('should activate a draft product with variants', () => {
      product.activate();

      expect(product.status).toBe(ProductStatus.ACTIVE);
      expect(product.isActive).toBe(true);
      expect(product.domainEvents).toHaveLength(1);
      expect(product.domainEvents[0].eventType).toBe('ProductActivated');
    });

    it('should throw when activating without variants', () => {
      const emptyProduct = Product.create({
        name: 'Empty Product',
        description: 'No variants',
      });

      expect(() => emptyProduct.activate()).toThrow(BusinessRuleViolationError);
    });

    it('should throw when activating without active variants', () => {
      const variant = product.variants[0];
      product.updateVariant(variant.id, { isActive: false });
      product.clearDomainEvents();

      expect(() => product.activate()).toThrow(BusinessRuleViolationError);
    });

    it('should deactivate an active product', () => {
      product.activate();
      product.clearDomainEvents();

      product.deactivate();

      expect(product.status).toBe(ProductStatus.INACTIVE);
      expect(product.domainEvents).toHaveLength(1);
      expect(product.domainEvents[0].eventType).toBe('ProductDeactivated');
    });

    it('should discontinue a product', () => {
      product.activate();
      product.clearDomainEvents();

      product.discontinue('End of life');

      expect(product.status).toBe(ProductStatus.DISCONTINUED);
      expect(product.isDiscontinued).toBe(true);
      expect(product.domainEvents).toHaveLength(1);
      expect(product.domainEvents[0].eventType).toBe('ProductDiscontinued');
    });

    it('should not remove last variant from active product', () => {
      product.activate();
      const variant = product.variants[0];
      product.clearDomainEvents();

      expect(() => product.removeVariant(variant.id)).toThrow(
        BusinessRuleViolationError,
      );
    });

    it('should allow idempotent activation', () => {
      product.activate();
      product.clearDomainEvents();

      product.activate(); // Should not throw

      expect(product.domainEvents).toHaveLength(0);
    });
  });

  describe('toJSON', () => {
    it('should serialize to JSON', () => {
      const catId = createCategoryId();
      const product = Product.create({
        name: 'Test Product',
        description: 'Description',
        categoryIds: [catId],
      });
      product.addVariant({
        sku: 'SKU-001',
        attributes: { color: 'red' },
        basePrice: Money.create(1999, 'USD'),
      });

      const json = product.toJSON();

      expect(json.name).toBe('Test Product');
      expect(json.description).toBe('Description');
      expect(json.status).toBe(ProductStatus.DRAFT);
      expect((json.categoryIds as string[])).toHaveLength(1);
      expect((json.variants as unknown[])).toHaveLength(1);
    });
  });
});
