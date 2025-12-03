import { QueryHandlerFor, IQueryHandler } from '../../../../shared/application';
import { CartRepository } from '../../domain/repositories/cart.repository';
import { CartId } from '../../domain/value-objects';
import { GetCartQuery } from '../queries/get-cart.query';
import { CartResponseDto } from '../../infrastructure/api/dto';
import { Cart } from '../../domain/entities/cart';

@QueryHandlerFor(GetCartQuery)
export class GetCartHandler implements IQueryHandler<
  GetCartQuery,
  CartResponseDto | null
> {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(query: GetCartQuery): Promise<CartResponseDto | null> {
    const cartId = CartId.create(query.cartId);
    const cart = await this.cartRepository.findById(cartId);

    if (!cart) {
      return null;
    }

    return this.toDto(cart);
  }

  private toDto(cart: Cart): CartResponseDto {
    return {
      id: cart.id.value,
      customerId: cart.customerId,
      sessionId: cart.sessionId,
      status: cart.status.toString(),
      currency: cart.currency,
      items: cart.items.map((item) => ({
        id: item.id.value,
        variantId: item.variantId,
        productId: item.productId,
        productName: item.productName,
        variantName: item.variantName,
        sku: item.sku,
        quantity: item.quantity,
        unitPrice: item.unitPrice.amount,
        lineTotal: item.lineTotal.amount,
        currency: item.unitPrice.currency,
        addedAt: item.addedAt,
      })),
      itemCount: cart.itemCount,
      totalQuantity: cart.totalQuantity,
      appliedPromotionIds: cart.appliedPromotionIds,
      totals: {
        subtotal: cart.totals.subtotal,
        discount: cart.totals.discount,
        tax: cart.totals.tax,
        total: cart.totals.total,
        currency: cart.totals.currency,
      },
      expiresAt: cart.expiresAt,
      createdAt: cart.createdAt,
      updatedAt: cart.updatedAt,
    };
  }
}
