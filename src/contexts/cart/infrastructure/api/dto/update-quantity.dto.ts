import { IsNumber, Min, Max } from 'class-validator';

export class UpdateQuantityDto {
  @IsNumber()
  @Min(1)
  @Max(9999)
  quantity: number;
}
