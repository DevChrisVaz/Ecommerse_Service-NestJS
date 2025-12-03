import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsNumber,
  IsOptional,
  IsArray,
  IsUUID,
  IsDateString,
  ValidateNested,
  Length,
  Min,
  ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';
import { PriceEntryDto } from './price-entry.dto';

export enum PriceListType {
  BASE = 'base',
  SALE = 'sale',
  CUSTOMER_GROUP = 'customer_group',
  VOLUME = 'volume',
}

export class CreatePriceListDto {
  @ApiProperty({
    description: 'Price list name',
    example: 'Summer Sale 2024',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  name: string;

  @ApiProperty({
    description: 'Price list type',
    enum: PriceListType,
    example: PriceListType.SALE,
  })
  @IsEnum(PriceListType)
  type: PriceListType;

  @ApiProperty({
    description: 'Currency code (ISO 4217)',
    example: 'USD',
    minLength: 3,
    maxLength: 3,
  })
  @IsString()
  @Length(3, 3)
  currency: string;

  @ApiProperty({
    description: 'Priority (higher values take precedence)',
    example: 10,
    minimum: 0,
  })
  @IsNumber()
  @Min(0)
  priority: number;

  @ApiProperty({
    description: 'Price entries for this list',
    type: [PriceEntryDto],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => PriceEntryDto)
  entries: PriceEntryDto[];

  @ApiPropertyOptional({
    description: 'Start date for price list validity',
    example: '2024-06-01',
  })
  @IsOptional()
  @IsDateString()
  startDate?: string;

  @ApiPropertyOptional({
    description: 'End date for price list validity',
    example: '2024-08-31',
  })
  @IsOptional()
  @IsDateString()
  endDate?: string;

  @ApiPropertyOptional({
    description: 'Customer group IDs this list applies to',
    type: [String],
    example: ['550e8400-e29b-41d4-a716-446655440000'],
  })
  @IsOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  customerGroupIds?: string[];
}
