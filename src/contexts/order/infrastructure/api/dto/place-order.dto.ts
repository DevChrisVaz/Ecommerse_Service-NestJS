import { ApiProperty } from '@nestjs/swagger';
import {
  IsUUID,
  IsNumber,
  IsString,
  IsArray,
  ValidateNested,
  Min,
  Length,
  ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';
import { OrderItemRequestDto } from './order-item.dto';
import { ShippingAddressRequestDto } from './shipping-address.dto';

export class PlaceOrderDto {
  @ApiProperty({ description: 'Customer ID' })
  @IsUUID('4')
  customerId: string;

  @ApiProperty({ description: 'Cart ID' })
  @IsUUID('4')
  cartId: string;

  @ApiProperty({ description: 'Order items', type: [OrderItemRequestDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OrderItemRequestDto)
  items: OrderItemRequestDto[];

  @ApiProperty({
    description: 'Shipping address',
    type: ShippingAddressRequestDto,
  })
  @ValidateNested()
  @Type(() => ShippingAddressRequestDto)
  shippingAddress: ShippingAddressRequestDto;

  @ApiProperty({ description: 'Subtotal amount', example: 599.98, minimum: 0 })
  @IsNumber()
  @Min(0)
  subtotal: number;

  @ApiProperty({ description: 'Discount amount', example: 50.0, minimum: 0 })
  @IsNumber()
  @Min(0)
  discount: number;

  @ApiProperty({ description: 'Shipping cost', example: 9.99, minimum: 0 })
  @IsNumber()
  @Min(0)
  shipping: number;

  @ApiProperty({ description: 'Tax amount', example: 45.0, minimum: 0 })
  @IsNumber()
  @Min(0)
  tax: number;

  @ApiProperty({ description: 'Currency code (ISO 4217)', example: 'USD' })
  @IsString()
  @Length(3, 3)
  currency: string;

  @ApiProperty({ description: 'Applied promotion IDs', type: [String] })
  @IsArray()
  @IsUUID('4', { each: true })
  promotionIds: string[];
}
