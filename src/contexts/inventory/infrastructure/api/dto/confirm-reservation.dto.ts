import { IsUUID } from 'class-validator';

export class ConfirmReservationDto {
  @IsUUID('4')
  orderId: string;
}
