import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  ParseUUIDPipe,
} from '@nestjs/common';
import { CommandBus } from '../../../../shared/application/command-bus';
import { QueryBus } from '../../../../shared/application/query-bus';
import { Public } from '../../../../shared/infrastructure/api/guards/jwt-auth.guard';
import {
  CreateProductCommand,
  CreateProductResult,
} from '../../application/commands/create-product.command';
import { UpdateProductCommand } from '../../application/commands/update-product.command';
import { ActivateProductCommand } from '../../application/commands/activate-product.command';
import { DeactivateProductCommand } from '../../application/commands/deactivate-product.command';
import {
  AddVariantCommand,
  AddVariantResult,
} from '../../application/commands/add-variant.command';
import { UpdateVariantCommand } from '../../application/commands/update-variant.command';
import { RemoveVariantCommand } from '../../application/commands/remove-variant.command';
import { GetProductQuery, GetProductResult } from '../../application/queries/get-product.query';
import {
  ListProductsQuery,
  ListProductsResult,
} from '../../application/queries/list-products.query';
import {
  CreateProductDto,
  UpdateProductDto,
  AddVariantDto,
  UpdateVariantDto,
  ListProductsQueryDto,
} from './product.dtos';

/**
 * Products API controller.
 */
@Controller('products')
export class ProductController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  /**
   * Create a new product.
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createProduct(
    @Body() dto: CreateProductDto,
  ): Promise<CreateProductResult> {
    return this.commandBus.dispatch<CreateProductCommand, CreateProductResult>(
      new CreateProductCommand({
        name: dto.name,
        description: dto.description,
        categoryIds: dto.categoryIds,
      }),
    );
  }

  /**
   * Get a product by ID.
   */
  @Get(':id')
  @Public()
  async getProduct(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<GetProductResult> {
    return this.queryBus.dispatch<GetProductQuery, GetProductResult>(
      new GetProductQuery(id),
    );
  }

  /**
   * List products with optional filters.
   */
  @Get()
  @Public()
  async listProducts(
    @Query() query: ListProductsQueryDto,
  ): Promise<ListProductsResult> {
    return this.queryBus.dispatch<ListProductsQuery, ListProductsResult>(
      new ListProductsQuery({
        categoryId: query.categoryId,
        search: query.search,
        includeInactive: query.includeInactive === 'true',
        page: query.page ? parseInt(query.page, 10) : undefined,
        pageSize: query.pageSize ? parseInt(query.pageSize, 10) : undefined,
      }),
    );
  }

  /**
   * Update a product.
   */
  @Put(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async updateProduct(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateProductDto,
  ): Promise<void> {
    await this.commandBus.dispatch(
      new UpdateProductCommand({
        productId: id,
        name: dto.name,
        description: dto.description,
        categoryIds: dto.categoryIds,
      }),
    );
  }

  /**
   * Activate a product.
   */
  @Patch(':id/activate')
  @HttpCode(HttpStatus.NO_CONTENT)
  async activateProduct(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<void> {
    await this.commandBus.dispatch(new ActivateProductCommand(id));
  }

  /**
   * Deactivate a product.
   */
  @Patch(':id/deactivate')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deactivateProduct(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<void> {
    await this.commandBus.dispatch(new DeactivateProductCommand(id));
  }

  /**
   * Add a variant to a product.
   */
  @Post(':id/variants')
  @HttpCode(HttpStatus.CREATED)
  async addVariant(
    @Param('id', ParseUUIDPipe) productId: string,
    @Body() dto: AddVariantDto,
  ): Promise<AddVariantResult> {
    return this.commandBus.dispatch<AddVariantCommand, AddVariantResult>(
      new AddVariantCommand({
        productId,
        sku: dto.sku,
        attributes: dto.attributes,
        basePrice: dto.basePrice,
      }),
    );
  }

  /**
   * Update a variant.
   */
  @Put(':id/variants/:variantId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async updateVariant(
    @Param('id', ParseUUIDPipe) productId: string,
    @Param('variantId', ParseUUIDPipe) variantId: string,
    @Body() dto: UpdateVariantDto,
  ): Promise<void> {
    await this.commandBus.dispatch(
      new UpdateVariantCommand({
        productId,
        variantId,
        sku: dto.sku,
        basePrice: dto.basePrice,
        isActive: dto.isActive,
      }),
    );
  }

  /**
   * Remove a variant.
   */
  @Delete(':id/variants/:variantId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async removeVariant(
    @Param('id', ParseUUIDPipe) productId: string,
    @Param('variantId', ParseUUIDPipe) variantId: string,
  ): Promise<void> {
    await this.commandBus.dispatch(
      new RemoveVariantCommand(productId, variantId),
    );
  }
}
