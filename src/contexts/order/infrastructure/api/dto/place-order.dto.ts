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
  @IsUUID('4')
  customerId: string;

  @IsUUID('4')
  cartId: string;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OrderItemRequestDto)
  items: OrderItemRequestDto[];

  @ValidateNested()
  @Type(() => ShippingAddressRequestDto)
  shippingAddress: ShippingAddressRequestDto;

  @IsNumber()
  @Min(0)
  subtotal: number;

  @IsNumber()
  @Min(0)
  discount: number;

  @IsNumber()
  @Min(0)
  shipping: number;

  @IsNumber()
  @Min(0)
  tax: number;

  @IsString()
  @Length(3, 3)
  currency: string;

  @IsArray()
  @IsUUID('4', { each: true })
  promotionIds: string[];
}
