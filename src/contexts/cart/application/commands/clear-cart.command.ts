import { BaseCommand } from '../../../../shared/application';

export class ClearCartCommand extends BaseCommand {
  constructor(public readonly cartId: string) {
    super();
  }
}
