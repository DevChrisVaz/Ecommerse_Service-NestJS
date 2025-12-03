import {
  CommandHandlerFor,
  ICommandHandler,
} from '../../../../shared/application';
import { CartRepository } from '../../domain/repositories/cart.repository';
import { CartId } from '../../domain/value-objects';
import { ApplyPromotionCommand } from '../commands/apply-promotion.command';
import { NotFoundError } from '../../../../shared/domain/errors';

@CommandHandlerFor(ApplyPromotionCommand)
export class ApplyPromotionHandler implements ICommandHandler<
  ApplyPromotionCommand,
  void
> {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(command: ApplyPromotionCommand): Promise<void> {
    const cartId = CartId.create(command.cartId);
    const cart = await this.cartRepository.findById(cartId);

    if (!cart) {
      throw new NotFoundError('Cart', command.cartId);
    }

    cart.applyPromotion(command.promotionId, command.discountAmount);
    await this.cartRepository.save(cart);
  }
}
