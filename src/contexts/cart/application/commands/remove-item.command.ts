import { BaseCommand } from '../../../../shared/application';

export class RemoveItemCommand extends BaseCommand {
  constructor(
    public readonly cartId: string,
    public readonly variantId: string,
  ) {
    super();
  }
}
