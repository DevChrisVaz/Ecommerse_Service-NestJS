import { IsUUID, IsNumber, Min } from 'class-validator';

export class ApplyPromotionDto {
  @IsUUID('4')
  promotionId: string;

  @IsNumber()
  @Min(0)
  discountAmount: number;
}
