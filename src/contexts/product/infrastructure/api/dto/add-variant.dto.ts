import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsObject,
  Length,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { PriceDto } from './price.dto';

export class AddVariantDto {
  @ApiProperty({ description: 'Stock keeping unit', example: 'WH-1000XM5-BLK' })
  @IsString()
  @IsNotEmpty()
  @Length(3, 50)
  sku: string;

  @ApiProperty({
    description: 'Variant attributes',
    example: { color: 'Black', size: 'Large' },
  })
  @IsObject()
  attributes: Record<string, string>;

  @ApiProperty({ description: 'Base price', type: PriceDto })
  @ValidateNested()
  @Type(() => PriceDto)
  basePrice: PriceDto;
}
