import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsUUID,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  Length,
} from 'class-validator';

export class ResolvePriceDto {
  @ApiProperty({
    description: 'Product variant ID to resolve price for',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @IsUUID('4')
  variantId: string;

  @ApiProperty({
    description: 'Quantity to calculate price for',
    example: 5,
    minimum: 1,
  })
  @IsNumber()
  @Min(1)
  quantity: number;

  @ApiPropertyOptional({
    description: 'Customer group ID for group-specific pricing',
    example: '660e8400-e29b-41d4-a716-446655440000',
  })
  @IsOptional()
  @IsUUID('4')
  customerGroupId?: string;

  @ApiPropertyOptional({
    description: 'Currency code (ISO 4217)',
    example: 'USD',
    minLength: 3,
    maxLength: 3,
  })
  @IsOptional()
  @IsString()
  @Length(3, 3)
  currency?: string;
}
