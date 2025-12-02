import { BaseCommand } from '../../../../shared/application/command';

export class ActivateProductCommand extends BaseCommand {
  constructor(public readonly productId: string) {
    super();
  }
}
