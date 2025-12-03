import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsOptional,
  IsBoolean,
  Length,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { PriceDto } from './price.dto';

export class UpdateVariantDto {
  @ApiPropertyOptional({
    description: 'Stock keeping unit',
    example: 'WH-1000XM5-WHT',
  })
  @IsOptional()
  @IsString()
  @Length(3, 50)
  sku?: string;

  @ApiPropertyOptional({ description: 'Base price', type: PriceDto })
  @IsOptional()
  @ValidateNested()
  @Type(() => PriceDto)
  basePrice?: PriceDto;

  @ApiPropertyOptional({
    description: 'Whether variant is active',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
