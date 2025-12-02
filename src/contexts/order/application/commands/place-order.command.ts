import { BaseCommand } from '../../../../shared/application';

export interface OrderItemData {
  variantId: string;
  productId: string;
  productName: string;
  variantName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  currency: string;
}

export interface ShippingAddressData {
  recipientName: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
}

export class PlaceOrderCommand extends BaseCommand {
  constructor(
    public readonly customerId: string,
    public readonly cartId: string,
    public readonly items: OrderItemData[],
    public readonly shippingAddress: ShippingAddressData,
    public readonly subtotal: number,
    public readonly discount: number,
    public readonly shipping: number,
    public readonly tax: number,
    public readonly currency: string,
    public readonly promotionIds: string[],
  ) {
    super();
  }
}
