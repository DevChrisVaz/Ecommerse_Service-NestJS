export * from './place-order.handler';
export * from './confirm-order.handler';
export * from './record-payment.handler';
export * from './ship-order.handler';
export * from './deliver-order.handler';
export * from './cancel-order.handler';
export * from './refund-order.handler';
export * from './get-order.handler';
export * from './list-orders.handler';

import { PlaceOrderHandler } from './place-order.handler';
import { ConfirmOrderHandler } from './confirm-order.handler';
import { RecordPaymentHandler } from './record-payment.handler';
import { ShipOrderHandler } from './ship-order.handler';
import { DeliverOrderHandler } from './deliver-order.handler';
import { CancelOrderHandler } from './cancel-order.handler';
import { RefundOrderHandler } from './refund-order.handler';
import { GetOrderHandler } from './get-order.handler';
import { ListOrdersHandler } from './list-orders.handler';

export const OrderCommandHandlers = [
  PlaceOrderHandler,
  ConfirmOrderHandler,
  RecordPaymentHandler,
  ShipOrderHandler,
  DeliverOrderHandler,
  CancelOrderHandler,
  RefundOrderHandler,
];

export const OrderQueryHandlers = [
  GetOrderHandler,
  ListOrdersHandler,
];
