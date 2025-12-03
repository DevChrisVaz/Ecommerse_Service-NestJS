import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsDateString,
  Length,
} from 'class-validator';

export class ShipOrderDto {
  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  trackingNumber: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 50)
  carrier: string;

  @IsOptional()
  @IsDateString()
  estimatedDeliveryDate?: string;
}
