import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, Length } from 'class-validator';

export class CancelOrderDto {
  @ApiProperty({
    description: 'Cancellation reason',
    example: 'Customer requested cancellation',
  })
  @IsString()
  @IsNotEmpty()
  @Length(1, 500)
  reason: string;

  @ApiProperty({ description: 'Who cancelled the order', example: 'customer' })
  @IsString()
  @IsNotEmpty()
  cancelledBy: string;
}
