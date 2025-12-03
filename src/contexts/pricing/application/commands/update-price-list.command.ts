import { BaseCommand } from '../../../../shared/application';
import { PriceEntryInput } from './create-price-list.command';

export class UpdatePriceListCommand extends BaseCommand {
  constructor(
    public readonly priceListId: string,
    public readonly name?: string,
    public readonly priority?: number,
    public readonly startDate?: Date,
    public readonly endDate?: Date,
    public readonly entries?: PriceEntryInput[],
  ) {
    super();
  }
}
