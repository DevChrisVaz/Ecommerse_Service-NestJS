import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsUUID, IsNumber, IsOptional, Min, Max } from 'class-validator';

export class ReserveStockDto {
  @ApiProperty({
    description: 'Product variant ID to reserve',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @IsUUID('4')
  variantId: string;

  @ApiProperty({
    description: 'Quantity to reserve',
    example: 2,
    minimum: 1,
    maximum: 9999,
  })
  @IsNumber()
  @Min(1)
  @Max(9999)
  quantity: number;

  @ApiPropertyOptional({
    description: 'Order ID for the reservation',
    example: '660e8400-e29b-41d4-a716-446655440000',
  })
  @IsOptional()
  @IsUUID('4')
  orderId?: string;

  @ApiPropertyOptional({
    description: 'Cart ID for the reservation',
    example: '770e8400-e29b-41d4-a716-446655440000',
  })
  @IsOptional()
  @IsUUID('4')
  cartId?: string;

  @ApiPropertyOptional({
    description: 'Time-to-live for reservation in minutes',
    example: 30,
    minimum: 1,
    maximum: 1440,
  })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(1440)
  ttlMinutes?: number;
}
