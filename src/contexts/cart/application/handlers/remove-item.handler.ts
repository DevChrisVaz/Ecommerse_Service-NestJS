import {
  CommandHandlerFor,
  ICommandHandler,
} from '../../../../shared/application';
import { CartRepository } from '../../domain/repositories/cart.repository';
import { CartId } from '../../domain/value-objects';
import { RemoveItemCommand } from '../commands/remove-item.command';
import { NotFoundError } from '../../../../shared/domain/errors';

@CommandHandlerFor(RemoveItemCommand)
export class RemoveItemHandler implements ICommandHandler<
  RemoveItemCommand,
  void
> {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(command: RemoveItemCommand): Promise<void> {
    const cartId = CartId.create(command.cartId);
    const cart = await this.cartRepository.findById(cartId);

    if (!cart) {
      throw new NotFoundError('Cart', command.cartId);
    }

    cart.removeItem(command.variantId);
    await this.cartRepository.save(cart);
  }
}
