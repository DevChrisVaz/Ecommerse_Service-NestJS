import { BaseCommand } from '../../../../shared/application/command';

export interface AddVariantInput {
  productId: string;
  sku: string;
  attributes: Record<string, string>;
  basePrice: {
    amount: number;
    currency: string;
  };
}

export class AddVariantCommand extends BaseCommand {
  constructor(public readonly input: AddVariantInput) {
    super();
  }
}

export interface AddVariantResult {
  variantId: string;
}
