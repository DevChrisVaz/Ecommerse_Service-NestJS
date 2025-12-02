import { BaseCommand } from '../../../../shared/application/command';

export interface UpdateProductInput {
  productId: string;
  name?: string;
  description?: string;
  categoryIds?: string[];
}

export class UpdateProductCommand extends BaseCommand {
  constructor(public readonly input: UpdateProductInput) {
    super();
  }
}
