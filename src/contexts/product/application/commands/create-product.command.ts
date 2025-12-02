import { BaseCommand } from '../../../../shared/application/command';

export interface CreateProductInput {
  name: string;
  description: string;
  categoryIds?: string[];
}

export class CreateProductCommand extends BaseCommand {
  constructor(public readonly input: CreateProductInput) {
    super();
  }
}

export interface CreateProductResult {
  productId: string;
}
