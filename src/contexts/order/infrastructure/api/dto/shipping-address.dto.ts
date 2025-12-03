import { IsString, IsNotEmpty, IsOptional, Length } from 'class-validator';

export class ShippingAddressRequestDto {
  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  recipientName: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 200)
  street: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  city: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  state: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 20)
  postalCode: string;

  @IsString()
  @IsNotEmpty()
  @Length(2, 2)
  country: string;

  @IsOptional()
  @IsString()
  @Length(1, 20)
  phone?: string;
}
