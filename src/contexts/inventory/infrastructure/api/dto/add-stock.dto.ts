import { IsNumber, IsOptional, IsString, Length, Min } from 'class-validator';

export class AddStockDto {
  @IsNumber()
  @Min(1)
  quantity: number;

  @IsOptional()
  @IsString()
  @Length(1, 500)
  reason?: string;
}
