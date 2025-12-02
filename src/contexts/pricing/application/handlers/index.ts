export * from './create-price-list.handler';
export * from './update-price-list.handler';
export * from './delete-price-list.handler';
export * from './get-price-list.handler';
export * from './list-price-lists.handler';
export * from './resolve-price.handler';

import { CreatePriceListHandler } from './create-price-list.handler';
import { UpdatePriceListHandler } from './update-price-list.handler';
import { DeletePriceListHandler } from './delete-price-list.handler';
import { GetPriceListHandler } from './get-price-list.handler';
import { ListPriceListsHandler } from './list-price-lists.handler';
import { ResolvePriceHandler } from './resolve-price.handler';

export const PricingCommandHandlers = [
  CreatePriceListHandler,
  UpdatePriceListHandler,
  DeletePriceListHandler,
];

export const PricingQueryHandlers = [
  GetPriceListHandler,
  ListPriceListsHandler,
  ResolvePriceHandler,
];
