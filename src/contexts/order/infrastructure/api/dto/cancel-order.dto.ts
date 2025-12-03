import { IsString, IsNotEmpty, Length } from 'class-validator';

export class CancelOrderDto {
  @IsString()
  @IsNotEmpty()
  @Length(1, 500)
  reason: string;

  @IsString()
  @IsNotEmpty()
  cancelledBy: string;
}
