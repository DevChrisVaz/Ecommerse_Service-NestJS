import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber, Length, Min } from 'class-validator';

export class RecordPaymentDto {
  @ApiProperty({
    description: 'Payment ID from payment provider',
    example: 'pay_abc123',
  })
  @IsString()
  @IsNotEmpty()
  paymentId: string;

  @ApiProperty({ description: 'Payment amount', example: 604.97, minimum: 0 })
  @IsNumber()
  @Min(0)
  amount: number;

  @ApiProperty({ description: 'Currency code (ISO 4217)', example: 'USD' })
  @IsString()
  @Length(3, 3)
  currency: string;

  @ApiProperty({ description: 'Payment method', example: 'credit_card' })
  @IsString()
  @IsNotEmpty()
  @Length(1, 50)
  paymentMethod: string;
}
