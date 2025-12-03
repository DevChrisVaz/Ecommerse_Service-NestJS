import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsNumber, Min } from 'class-validator';

export class ApplyPromotionDto {
  @ApiProperty({ description: 'Promotion ID' })
  @IsUUID('4')
  promotionId: string;

  @ApiProperty({ description: 'Discount amount', example: 25.0, minimum: 0 })
  @IsNumber()
  @Min(0)
  discountAmount: number;
}
