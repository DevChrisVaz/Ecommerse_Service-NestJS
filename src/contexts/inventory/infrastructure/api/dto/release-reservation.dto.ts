import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, Length } from 'class-validator';

export class ReleaseReservationDto {
  @ApiProperty({
    description: 'Reason for releasing the reservation',
    example: 'Order cancelled by customer',
    maxLength: 500,
  })
  @IsString()
  @IsNotEmpty()
  @Length(1, 500)
  reason: string;
}
