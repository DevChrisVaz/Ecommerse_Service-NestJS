// Command handlers
export * from './create-product.handler';
export * from './update-product.handler';
export * from './activate-product.handler';
export * from './add-variant.handler';

// Query handlers
export * from './get-product.handler';
export * from './list-products.handler';

// Handler arrays for module registration
import { CreateProductHandler } from './create-product.handler';
import { UpdateProductHandler } from './update-product.handler';
import { ActivateProductHandler } from './activate-product.handler';
import { AddVariantHandler } from './add-variant.handler';
import { GetProductHandler } from './get-product.handler';
import { ListProductsHandler } from './list-products.handler';

export const ProductCommandHandlers = [
  CreateProductHandler,
  UpdateProductHandler,
  ActivateProductHandler,
  AddVariantHandler,
];

export const ProductQueryHandlers = [
  GetProductHandler,
  ListProductsHandler,
];
