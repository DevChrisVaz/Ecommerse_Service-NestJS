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
  @IsString()
  @IsNotEmpty()
  @Length(3, 50)
  sku: string;

  @IsObject()
  attributes: Record<string, string>;

  @ValidateNested()
  @Type(() => PriceDto)
  basePrice: PriceDto;
}
