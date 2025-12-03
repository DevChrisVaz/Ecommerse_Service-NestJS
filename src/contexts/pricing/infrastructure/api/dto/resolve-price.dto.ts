import {
  IsUUID,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  Length,
} from 'class-validator';

export class ResolvePriceDto {
  @IsUUID('4')
  variantId: string;

  @IsNumber()
  @Min(1)
  quantity: number;

  @IsOptional()
  @IsUUID('4')
  customerGroupId?: string;

  @IsOptional()
  @IsString()
  @Length(3, 3)
  currency?: string;
}
