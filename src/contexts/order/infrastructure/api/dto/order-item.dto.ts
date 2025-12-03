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
  @IsUUID('4')
  variantId: string;

  @IsUUID('4')
  productId: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 200)
  productName: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 200)
  variantName: string;

  @IsString()
  @IsNotEmpty()
  @Length(3, 50)
  sku: string;

  @IsNumber()
  @Min(1)
  @Max(9999)
  quantity: number;

  @IsNumber()
  @Min(0)
  unitPrice: number;

  @IsString()
  @Length(3, 3)
  currency: string;
}
