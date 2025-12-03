import { IsNumber, IsString, Length, Min } from 'class-validator';

export class PriceDto {
  @IsNumber()
  @Min(0)
  amount: number;

  @IsString()
  @Length(3, 3)
  currency: string;
}
