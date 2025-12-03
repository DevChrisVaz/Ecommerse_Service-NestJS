import { IsString, IsNotEmpty, Length } from 'class-validator';

export class ReleaseReservationDto {
  @IsString()
  @IsNotEmpty()
  @Length(1, 500)
  reason: string;
}
