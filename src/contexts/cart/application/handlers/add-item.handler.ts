import {
  CommandHandlerFor,
  ICommandHandler,
} from '../../../../shared/application';
import { CartItem } from '../../domain/entities/cart-item';
import { CartRepository } from '../../domain/repositories/cart.repository';
import { CartId } from '../../domain/value-objects';
import { AddItemCommand } from '../commands/add-item.command';
import { Money } from '../../../../shared/domain/money';
import { NotFoundError } from '../../../../shared/domain/errors';

@CommandHandlerFor(AddItemCommand)
export class AddItemHandler implements ICommandHandler<AddItemCommand, void> {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(command: AddItemCommand): Promise<void> {
    const cartId = CartId.create(command.cartId);
    const cart = await this.cartRepository.findById(cartId);

    if (!cart) {
      throw new NotFoundError('Cart', command.cartId);
    }

    const item = CartItem.create({
      variantId: command.variantId,
      productId: command.productId,
      productName: command.productName,
      variantName: command.variantName,
      sku: command.sku,
      quantity: command.quantity,
      unitPrice: Money.create(command.unitPrice, command.currency),
    });

    cart.addItem(item);
    await this.cartRepository.save(cart);
  }
}
