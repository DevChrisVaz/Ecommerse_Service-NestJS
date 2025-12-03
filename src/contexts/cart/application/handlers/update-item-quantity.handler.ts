import {
  CommandHandlerFor,
  ICommandHandler,
} from '../../../../shared/application';
import { CartRepository } from '../../domain/repositories/cart.repository';
import { CartId } from '../../domain/value-objects';
import { UpdateItemQuantityCommand } from '../commands/update-item-quantity.command';
import { NotFoundError } from '../../../../shared/domain/errors';

@CommandHandlerFor(UpdateItemQuantityCommand)
export class UpdateItemQuantityHandler implements ICommandHandler<
  UpdateItemQuantityCommand,
  void
> {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(command: UpdateItemQuantityCommand): Promise<void> {
    const cartId = CartId.create(command.cartId);
    const cart = await this.cartRepository.findById(cartId);

    if (!cart) {
      throw new NotFoundError('Cart', command.cartId);
    }

    cart.updateItemQuantity(command.variantId, command.quantity);
    await this.cartRepository.save(cart);
  }
}
