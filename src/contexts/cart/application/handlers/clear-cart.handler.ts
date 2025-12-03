import {
  CommandHandlerFor,
  ICommandHandler,
} from '../../../../shared/application';
import { CartRepository } from '../../domain/repositories/cart.repository';
import { CartId } from '../../domain/value-objects';
import { ClearCartCommand } from '../commands/clear-cart.command';
import { NotFoundError } from '../../../../shared/domain/errors';

@CommandHandlerFor(ClearCartCommand)
export class ClearCartHandler implements ICommandHandler<
  ClearCartCommand,
  void
> {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(command: ClearCartCommand): Promise<void> {
    const cartId = CartId.create(command.cartId);
    const cart = await this.cartRepository.findById(cartId);

    if (!cart) {
      throw new NotFoundError('Cart', command.cartId);
    }

    cart.clear();
    await this.cartRepository.save(cart);
  }
}
