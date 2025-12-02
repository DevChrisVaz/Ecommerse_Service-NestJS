import { BaseCommand } from '../../../../shared/application/command';

export interface UpdateVariantInput {
  productId: string;
  variantId: string;
  sku?: string;
  basePrice?: {
    amount: number;
    currency: string;
  };
  isActive?: boolean;
}

export class UpdateVariantCommand extends BaseCommand {
  constructor(public readonly input: UpdateVariantInput) {
    super();
  }
}
