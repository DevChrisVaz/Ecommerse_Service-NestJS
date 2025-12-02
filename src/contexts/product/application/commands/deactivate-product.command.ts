import { BaseCommand } from '../../../../shared/application/command';

export class DeactivateProductCommand extends BaseCommand {
  constructor(public readonly productId: string) {
    super();
  }
}
