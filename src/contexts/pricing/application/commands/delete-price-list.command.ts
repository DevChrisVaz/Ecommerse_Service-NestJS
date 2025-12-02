import { BaseCommand } from '../../../../shared/application';

export class DeletePriceListCommand extends BaseCommand {
  constructor(public readonly priceListId: string) {
    super();
  }
}
