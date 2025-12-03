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
  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  name: string;

  @IsEnum(PriceListType)
  type: PriceListType;

  @IsString()
  @Length(3, 3)
  currency: string;

  @IsNumber()
  @Min(0)
  priority: number;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => PriceEntryDto)
  entries: PriceEntryDto[];

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;

  @IsOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  customerGroupIds?: string[];
}
