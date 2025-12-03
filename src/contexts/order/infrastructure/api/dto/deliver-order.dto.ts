import { IsOptional, IsString, Length } from 'class-validator';

export class DeliverOrderDto {
  @IsOptional()
  @IsString()
  @Length(1, 100)
  signedBy?: string;
}
