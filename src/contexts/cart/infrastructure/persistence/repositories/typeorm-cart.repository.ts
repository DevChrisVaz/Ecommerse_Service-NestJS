import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan } from 'typeorm';
import { Cart } from '../../../domain/entities/cart';
import { CartItem } from '../../../domain/entities/cart-item';
import { CartRepository } from '../../../domain/repositories/cart.repository';
import { CartId, CartItemId, CartStatus, CartTotals } from '../../../domain/value-objects';
import { CartEntity } from '../entities/cart.entity';
import { CartItemEntity } from '../entities/cart-item.entity';
import { Money } from '../../../../../shared/domain/money';

@Injectable()
export class TypeOrmCartRepository extends CartRepository {
  constructor(
    @InjectRepository(CartEntity)
    private readonly cartRepo: Repository<CartEntity>,
    @InjectRepository(CartItemEntity)
    private readonly cartItemRepo: Repository<CartItemEntity>,
  ) {
    super();
  }

  async findById(id: CartId): Promise<Cart | null> {
    const entity = await this.cartRepo.findOne({
      where: { id: id.value },
      relations: ['items'],
    });

    if (!entity) return null;
    return this.toDomain(entity);
  }

  async findBySessionId(sessionId: string): Promise<Cart | null> {
    const entity = await this.cartRepo.findOne({
      where: { sessionId, status: CartStatus.ACTIVE },
      relations: ['items'],
    });

    if (!entity) return null;
    return this.toDomain(entity);
  }

  async findByCustomerId(customerId: string): Promise<Cart[]> {
    const entities = await this.cartRepo.find({
      where: { customerId },
      relations: ['items'],
      order: { createdAt: 'DESC' },
    });

    return entities.map((e) => this.toDomain(e));
  }

  async findActiveByCustomerId(customerId: string): Promise<Cart | null> {
    const entity = await this.cartRepo.findOne({
      where: { customerId, status: CartStatus.ACTIVE },
      relations: ['items'],
    });

    if (!entity) return null;
    return this.toDomain(entity);
  }

  async save(cart: Cart): Promise<void> {
    const entity = this.toEntity(cart);

    // Delete existing items and save new ones
    await this.cartItemRepo.delete({ cartId: entity.id });
    await this.cartRepo.save(entity);
  }

  async delete(id: CartId): Promise<void> {
    await this.cartRepo.delete({ id: id.value });
  }

  async findExpiredCarts(beforeDate: Date): Promise<Cart[]> {
    const entities = await this.cartRepo.find({
      where: {
        status: CartStatus.ACTIVE,
        expiresAt: LessThan(beforeDate),
      },
      relations: ['items'],
    });

    return entities.map((e) => this.toDomain(e));
  }

  private toDomain(entity: CartEntity): Cart {
    const items = new Map<string, CartItem>();

    for (const itemEntity of entity.items ?? []) {
      const item = CartItem.reconstitute(
        CartItemId.create(itemEntity.id),
        {
          variantId: itemEntity.variantId,
          productId: itemEntity.productId,
          productName: itemEntity.productName,
          variantName: itemEntity.variantName,
          sku: itemEntity.sku,
          quantity: itemEntity.quantity,
          unitPrice: Money.create(Number(itemEntity.unitPrice), itemEntity.currency),
          addedAt: itemEntity.addedAt,
        },
      );
      items.set(itemEntity.variantId, item);
    }

    return Cart.reconstitute(CartId.create(entity.id), {
      customerId: entity.customerId ?? null,
      sessionId: entity.sessionId,
      status: entity.status as CartStatus,
      currency: entity.currency,
      items,
      appliedPromotionIds: entity.appliedPromotionIds ?? [],
      totals: CartTotals.create({
        subtotal: Number(entity.subtotal),
        discount: Number(entity.discount),
        tax: Number(entity.tax),
        currency: entity.currency,
      }),
      expiresAt: entity.expiresAt,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    });
  }

  private toEntity(cart: Cart): CartEntity {
    const entity = new CartEntity();
    entity.id = cart.id.value;
    entity.customerId = cart.customerId ?? undefined;
    entity.sessionId = cart.sessionId;
    entity.status = cart.status;
    entity.currency = cart.currency;
    entity.subtotal = cart.totals.subtotal;
    entity.discount = cart.totals.discount;
    entity.tax = cart.totals.tax;
    entity.total = cart.totals.total;
    entity.appliedPromotionIds = cart.appliedPromotionIds;
    entity.expiresAt = cart.expiresAt;
    entity.createdAt = cart.createdAt;
    entity.updatedAt = cart.updatedAt;

    entity.items = cart.items.map((item) => {
      const itemEntity = new CartItemEntity();
      itemEntity.id = item.id.value;
      itemEntity.cartId = cart.id.value;
      itemEntity.variantId = item.variantId;
      itemEntity.productId = item.productId;
      itemEntity.productName = item.productName;
      itemEntity.variantName = item.variantName;
      itemEntity.sku = item.sku;
      itemEntity.quantity = item.quantity;
      itemEntity.unitPrice = item.unitPrice.amount;
      itemEntity.currency = item.unitPrice.currency;
      itemEntity.addedAt = item.addedAt;
      return itemEntity;
    });

    return entity;
  }
}
