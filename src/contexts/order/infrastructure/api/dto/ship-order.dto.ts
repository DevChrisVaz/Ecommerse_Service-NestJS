import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsDateString,
  Length,
} from 'class-validator';

export class ShipOrderDto {
  @ApiProperty({
    description: 'Tracking number',
    example: '1Z999AA10123456784',
  })
  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  trackingNumber: string;

  @ApiProperty({ description: 'Shipping carrier', example: 'UPS' })
  @IsString()
  @IsNotEmpty()
  @Length(1, 50)
  carrier: string;

  @ApiPropertyOptional({
    description: 'Estimated delivery date',
    example: '2024-12-25',
  })
  @IsOptional()
  @IsDateString()
  estimatedDeliveryDate?: string;
}
