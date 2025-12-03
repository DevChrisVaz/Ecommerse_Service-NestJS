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
  @IsOptional()
  @IsString()
  @Length(3, 50)
  sku?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => PriceDto)
  basePrice?: PriceDto;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
