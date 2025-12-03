import {
  CommandHandlerFor,
  ICommandHandler,
} from '../../../../shared/application';
import { Cart } from '../../domain/entities/cart';
import { CartRepository } from '../../domain/repositories/cart.repository';
import { CreateCartCommand } from '../commands/create-cart.command';

@CommandHandlerFor(CreateCartCommand)
export class CreateCartHandler implements ICommandHandler<
  CreateCartCommand,
  string
> {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(command: CreateCartCommand): Promise<string> {
    const cart = Cart.create({
      sessionId: command.sessionId,
      customerId: command.customerId,
      currency: command.currency,
    });

    await this.cartRepository.save(cart);
    return cart.id.value;
  }
}
