import {
  CommandHandlerFor,
  ICommandHandler,
} from '../../../../shared/application';
import { PriceListRepository } from '../../domain/repositories/price-list.repository';
import { PriceListId } from '../../domain/value-objects';
import { DeletePriceListCommand } from '../commands/delete-price-list.command';
import { NotFoundError } from '../../../../shared/domain/errors';

@CommandHandlerFor(DeletePriceListCommand)
export class DeletePriceListHandler implements ICommandHandler<
  DeletePriceListCommand,
  void
> {
  constructor(private readonly priceListRepository: PriceListRepository) {}

  async execute(command: DeletePriceListCommand): Promise<void> {
    const id = PriceListId.create(command.priceListId);
    const priceList = await this.priceListRepository.findById(id);

    if (!priceList) {
      throw new NotFoundError('PriceList', command.priceListId);
    }

    await this.priceListRepository.delete(id);
  }
}
