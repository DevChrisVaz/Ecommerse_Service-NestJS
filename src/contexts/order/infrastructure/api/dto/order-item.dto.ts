import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsUUID,
  IsNumber,
  Length,
  Min,
  Max,
} from 'class-validator';

export class OrderItemRequestDto {
  @ApiProperty({ description: 'Variant ID' })
  @IsUUID('4')
  variantId: string;

  @ApiProperty({ description: 'Product ID' })
  @IsUUID('4')
  productId: string;

  @ApiProperty({ description: 'Product name', example: 'Wireless Headphones' })
  @IsString()
  @IsNotEmpty()
  @Length(1, 200)
  productName: string;

  @ApiProperty({ description: 'Variant name', example: 'Black - Large' })
  @IsString()
  @IsNotEmpty()
  @Length(1, 200)
  variantName: string;

  @ApiProperty({ description: 'Stock keeping unit', example: 'WH-1000XM5-BLK' })
  @IsString()
  @IsNotEmpty()
  @Length(3, 50)
  sku: string;

  @ApiProperty({
    description: 'Quantity',
    example: 2,
    minimum: 1,
    maximum: 9999,
  })
  @IsNumber()
  @Min(1)
  @Max(9999)
  quantity: number;

  @ApiProperty({ description: 'Unit price', example: 299.99, minimum: 0 })
  @IsNumber()
  @Min(0)
  unitPrice: number;

  @ApiProperty({ description: 'Currency code (ISO 4217)', example: 'USD' })
  @IsString()
  @Length(3, 3)
  currency: string;
}
