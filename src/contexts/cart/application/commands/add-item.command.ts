import { BaseCommand } from '../../../../shared/application';

export class AddItemCommand extends BaseCommand {
  constructor(
    public readonly cartId: string,
    public readonly variantId: string,
    public readonly productId: string,
    public readonly productName: string,
    public readonly variantName: string,
    public readonly sku: string,
    public readonly quantity: number,
    public readonly unitPrice: number,
    public readonly currency: string,
  ) {
    super();
  }
}
