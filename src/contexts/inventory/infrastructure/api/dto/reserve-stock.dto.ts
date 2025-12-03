import { IsUUID, IsNumber, IsOptional, Min, Max } from 'class-validator';

export class ReserveStockDto {
  @IsUUID('4')
  variantId: string;

  @IsNumber()
  @Min(1)
  @Max(9999)
  quantity: number;

  @IsOptional()
  @IsUUID('4')
  orderId?: string;

  @IsOptional()
  @IsUUID('4')
  cartId?: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(1440)
  ttlMinutes?: number;
}
