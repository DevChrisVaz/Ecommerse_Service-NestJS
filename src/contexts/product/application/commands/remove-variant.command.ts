import { BaseCommand } from '../../../../shared/application/command';

export class RemoveVariantCommand extends BaseCommand {
  constructor(
    public readonly productId: string,
    public readonly variantId: string,
  ) {
    super();
  }
}
