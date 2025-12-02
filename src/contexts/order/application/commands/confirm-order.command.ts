import { BaseCommand } from '../../../../shared/application';

export class ConfirmOrderCommand extends BaseCommand {
  constructor(public readonly orderId: string) {
    super();
  }
}
