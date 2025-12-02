export * from './create-cart.handler';
export * from './add-item.handler';
export * from './remove-item.handler';
export * from './update-item-quantity.handler';
export * from './clear-cart.handler';
export * from './apply-promotion.handler';
export * from './get-cart.handler';
export * from './get-cart-by-session.handler';

import { CreateCartHandler } from './create-cart.handler';
import { AddItemHandler } from './add-item.handler';
import { RemoveItemHandler } from './remove-item.handler';
import { UpdateItemQuantityHandler } from './update-item-quantity.handler';
import { ClearCartHandler } from './clear-cart.handler';
import { ApplyPromotionHandler } from './apply-promotion.handler';
import { GetCartHandler } from './get-cart.handler';
import { GetCartBySessionHandler } from './get-cart-by-session.handler';

export const CartCommandHandlers = [
  CreateCartHandler,
  AddItemHandler,
  RemoveItemHandler,
  UpdateItemQuantityHandler,
  ClearCartHandler,
  ApplyPromotionHandler,
];

export const CartQueryHandlers = [
  GetCartHandler,
  GetCartBySessionHandler,
];
