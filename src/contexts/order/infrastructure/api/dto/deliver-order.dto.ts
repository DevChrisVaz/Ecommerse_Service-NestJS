import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, Length } from 'class-validator';

export class DeliverOrderDto {
  @ApiPropertyOptional({
    description: 'Name of person who signed for delivery',
    example: 'John Doe',
  })
  @IsOptional()
  @IsString()
  @Length(1, 100)
  signedBy?: string;
}
