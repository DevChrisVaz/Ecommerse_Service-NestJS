import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsUUID,
  IsNumber,
  Length,
  Min,
} from 'class-validator';

export class CreateStockItemDto {
  @IsUUID('4')
  variantId: string;

  @IsString()
  @IsNotEmpty()
  @Length(3, 50)
  sku: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  initialQuantity?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  lowStockThreshold?: number;
}
