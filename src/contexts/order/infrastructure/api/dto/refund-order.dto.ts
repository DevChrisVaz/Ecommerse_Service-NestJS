import { IsString, IsNotEmpty, IsNumber, Length, Min } from 'class-validator';

export class RefundOrderDto {
  @IsString()
  @IsNotEmpty()
  refundId: string;

  @IsNumber()
  @Min(0)
  amount: number;

  @IsString()
  @IsNotEmpty()
  @Length(1, 500)
  reason: string;
}
