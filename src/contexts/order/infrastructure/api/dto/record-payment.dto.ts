import { IsString, IsNotEmpty, IsNumber, Length, Min } from 'class-validator';

export class RecordPaymentDto {
  @IsString()
  @IsNotEmpty()
  paymentId: string;

  @IsNumber()
  @Min(0)
  amount: number;

  @IsString()
  @Length(3, 3)
  currency: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 50)
  paymentMethod: string;
}
