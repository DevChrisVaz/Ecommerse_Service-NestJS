import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, Min } from 'class-validator';

export class PriceTierDto {
  @ApiProperty({
    description: 'Minimum quantity for this tier',
    example: 1,
    minimum: 1,
  })
  @IsNumber()
  @Min(1)
  minQuantity: number;

  @ApiPropertyOptional({
    description: 'Maximum quantity for this tier',
    example: 10,
    minimum: 1,
  })
  @IsOptional()
  @IsNumber()
  @Min(1)
  maxQuantity?: number;

  @ApiProperty({
    description: 'Price for this tier',
    example: 29.99,
    minimum: 0,
  })
  @IsNumber()
  @Min(0)
  price: number;
}
