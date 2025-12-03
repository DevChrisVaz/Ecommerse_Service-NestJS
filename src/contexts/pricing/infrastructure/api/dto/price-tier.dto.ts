import { IsNumber, IsOptional, Min } from 'class-validator';

export class PriceTierDto {
  @IsNumber()
  @Min(1)
  minQuantity: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  maxQuantity?: number;

  @IsNumber()
  @Min(0)
  price: number;
}
