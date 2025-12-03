import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber, Length, Min } from 'class-validator';

export class RefundOrderDto {
  @ApiProperty({
    description: 'Refund ID from payment provider',
    example: 'ref_abc123',
  })
  @IsString()
  @IsNotEmpty()
  refundId: string;

  @ApiProperty({ description: 'Refund amount', example: 299.99, minimum: 0 })
  @IsNumber()
  @Min(0)
  amount: number;

  @ApiProperty({
    description: 'Refund reason',
    example: 'Product returned - defective',
  })
  @IsString()
  @IsNotEmpty()
  @Length(1, 500)
  reason: string;
}
