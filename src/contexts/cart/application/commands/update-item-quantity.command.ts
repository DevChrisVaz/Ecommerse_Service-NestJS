import { BaseCommand } from '../../../../shared/application';

export class UpdateItemQuantityCommand extends BaseCommand {
  constructor(
    public readonly cartId: string,
    public readonly variantId: string,
    public readonly quantity: number,
  ) {
    super();
  }
}
