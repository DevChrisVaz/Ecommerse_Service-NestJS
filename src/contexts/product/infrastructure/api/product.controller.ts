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
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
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
import {
  GetProductQuery,
  GetProductResult,
} from '../../application/queries/get-product.query';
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
} from './dto';

@ApiTags('Products')
@ApiBearerAuth()
@Controller('products')
export class ProductController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new product' })
  @ApiResponse({ status: 201, description: 'Product created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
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

  @Get(':id')
  @Public()
  @ApiOperation({ summary: 'Get a product by ID' })
  @ApiResponse({ status: 200, description: 'Product found' })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async getProduct(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<GetProductResult> {
    return this.queryBus.dispatch<GetProductQuery, GetProductResult>(
      new GetProductQuery(id),
    );
  }

  @Get()
  @Public()
  @ApiOperation({ summary: 'List products with optional filters' })
  @ApiResponse({ status: 200, description: 'Products retrieved' })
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

  @Put(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Update a product' })
  @ApiResponse({ status: 204, description: 'Product updated' })
  @ApiResponse({ status: 404, description: 'Product not found' })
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

  @Patch(':id/activate')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Activate a product' })
  @ApiResponse({ status: 204, description: 'Product activated' })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async activateProduct(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    await this.commandBus.dispatch(new ActivateProductCommand(id));
  }

  @Patch(':id/deactivate')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Deactivate a product' })
  @ApiResponse({ status: 204, description: 'Product deactivated' })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async deactivateProduct(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<void> {
    await this.commandBus.dispatch(new DeactivateProductCommand(id));
  }

  @Post(':id/variants')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Add a variant to a product' })
  @ApiResponse({ status: 201, description: 'Variant added' })
  @ApiResponse({ status: 404, description: 'Product not found' })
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

  @Put(':id/variants/:variantId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Update a variant' })
  @ApiResponse({ status: 204, description: 'Variant updated' })
  @ApiResponse({ status: 404, description: 'Product or variant not found' })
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

  @Delete(':id/variants/:variantId')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remove a variant from a product' })
  @ApiResponse({ status: 204, description: 'Variant removed' })
  @ApiResponse({ status: 404, description: 'Product or variant not found' })
  async removeVariant(
    @Param('id', ParseUUIDPipe) productId: string,
    @Param('variantId', ParseUUIDPipe) variantId: string,
  ): Promise<void> {
    await this.commandBus.dispatch(
      new RemoveVariantCommand(productId, variantId),
    );
  }
}
