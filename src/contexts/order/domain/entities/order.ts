import { AggregateRoot } from '../../../../shared/domain/aggregate-root';
import { DomainEvent } from '../../../../shared/domain/domain-event';
import { Money } from '../../../../shared/domain/money';
import {
  OrderId,
  OrderItemId,
  OrderStatus,
  OrderStatusTransitions,
  ShippingAddress,
  OrderLine,
  OrderTotals,
} from '../value-objects';
import {
  OrderPlacedEvent,
  OrderConfirmedEvent,
  OrderPaymentReceivedEvent,
  OrderProcessingStartedEvent,
  OrderShippedEvent,
  OrderDeliveredEvent,
  OrderCancelledEvent,
  OrderRefundedEvent,
  OrderNoteAddedEvent,
} from '../events';

interface OrderItem {
  id: OrderItemId;
  line: OrderLine;
}

interface OrderNote {
  id: string;
  content: string;
  isInternal: boolean;
  addedBy: string;
  addedAt: Date;
}

interface PaymentInfo {
  paymentId: string;
  amount: number;
  currency: string;
  paymentMethod: string;
  paidAt: Date;
}

interface ShippingInfo {
  trackingNumber: string;
  carrier: string;
  shippedAt: Date;
  estimatedDeliveryDate?: Date;
}

interface OrderProps {
  customerId: string;
  cartId: string;
  status: OrderStatus;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  totals: OrderTotals;
  promotionIds: string[];
  payment?: PaymentInfo;
  shipping?: ShippingInfo;
  deliveredAt?: Date;
  signedBy?: string;
  cancelReason?: string;
  cancelledBy?: string;
  cancelledAt?: Date;
  refundId?: string;
  refundAmount?: number;
  refundReason?: string;
  refundedAt?: Date;
  notes: OrderNote[];
  version: number;
  createdAt: Date;
  updatedAt: Date;
}

export class Order extends AggregateRoot<OrderId> {
  private _customerId: string;
  private _cartId: string;
  private _status: OrderStatus;
  private _items: OrderItem[];
  private _shippingAddress: ShippingAddress;
  private _totals: OrderTotals;
  private _promotionIds: string[];
  private _payment?: PaymentInfo;
  private _shipping?: ShippingInfo;
  private _deliveredAt?: Date;
  private _signedBy?: string;
  private _cancelReason?: string;
  private _cancelledBy?: string;
  private _cancelledAt?: Date;
  private _refundId?: string;
  private _refundAmount?: number;
  private _refundReason?: string;
  private _refundedAt?: Date;
  private _notes: OrderNote[];
  private _createdAt: Date;
  private _updatedAt: Date;

  private constructor(id: OrderId, props: OrderProps) {
    super(id);
    this._customerId = props.customerId;
    this._cartId = props.cartId;
    this._status = props.status;
    this._items = props.items;
    this._shippingAddress = props.shippingAddress;
    this._totals = props.totals;
    this._promotionIds = props.promotionIds;
    this._payment = props.payment;
    this._shipping = props.shipping;
    this._deliveredAt = props.deliveredAt;
    this._signedBy = props.signedBy;
    this._cancelReason = props.cancelReason;
    this._cancelledBy = props.cancelledBy;
    this._cancelledAt = props.cancelledAt;
    this._refundId = props.refundId;
    this._refundAmount = props.refundAmount;
    this._refundReason = props.refundReason;
    this._refundedAt = props.refundedAt;
    this._notes = props.notes;
    this.setVersion(props.version);
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
  }

  // Event sourcing: Create order from events
  static fromEvents(id: OrderId, events: DomainEvent[]): Order {
    const order = new Order(id, {
      customerId: '',
      cartId: '',
      status: OrderStatus.PENDING,
      items: [],
      shippingAddress: ShippingAddress.create({
        recipientName: '',
        street: '',
        city: '',
        state: '',
        postalCode: '',
        country: '',
      }),
      totals: OrderTotals.create({ subtotal: 0, currency: 'USD' }),
      promotionIds: [],
      notes: [],
      version: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    for (const event of events) {
      order.apply(event);
    }

    return order;
  }

  // Factory method for placing a new order
  static place(params: {
    id?: OrderId;
    customerId: string;
    cartId: string;
    items: Array<{
      variantId: string;
      productId: string;
      productName: string;
      variantName: string;
      sku: string;
      quantity: number;
      unitPrice: Money;
    }>;
    shippingAddress: ShippingAddress;
    subtotal: number;
    discount?: number;
    shipping?: number;
    tax?: number;
    currency: string;
    promotionIds?: string[];
  }): Order {
    const id = params.id ?? OrderId.generate();
    const now = new Date();

    const items = params.items.map((item) => ({
      id: OrderItemId.generate(),
      line: OrderLine.create({
        variantId: item.variantId,
        productId: item.productId,
        productName: item.productName,
        variantName: item.variantName,
        sku: item.sku,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
      }),
    }));

    const totals = OrderTotals.create({
      subtotal: params.subtotal,
      discount: params.discount,
      shipping: params.shipping,
      tax: params.tax,
      currency: params.currency,
    });

    const order = new Order(id, {
      customerId: params.customerId,
      cartId: params.cartId,
      status: OrderStatus.PENDING,
      items,
      shippingAddress: params.shippingAddress,
      totals,
      promotionIds: params.promotionIds ?? [],
      notes: [],
      version: 1,
      createdAt: now,
      updatedAt: now,
    });

    order.addDomainEvent(
      new OrderPlacedEvent(
        id.value,
        params.customerId,
        params.cartId,
        items.map((item) => ({
          id: item.id.value,
          variantId: item.line.variantId,
          productId: item.line.productId,
          productName: item.line.productName,
          variantName: item.line.variantName,
          sku: item.line.sku,
          quantity: item.line.quantity,
          unitPrice: item.line.unitPrice.amount,
          currency: item.line.unitPrice.currency,
        })),
        {
          recipientName: params.shippingAddress.recipientName,
          street: params.shippingAddress.street,
          city: params.shippingAddress.city,
          state: params.shippingAddress.state,
          postalCode: params.shippingAddress.postalCode,
          country: params.shippingAddress.country,
          phone: params.shippingAddress.phone,
        },
        {
          subtotal: totals.subtotal,
          discount: totals.discount,
          shipping: totals.shipping,
          tax: totals.tax,
          total: totals.total,
          currency: totals.currency,
        },
        params.promotionIds ?? [],
      ),
    );

    return order;
  }

  // Getters
  get customerId(): string {
    return this._customerId;
  }
  get cartId(): string {
    return this._cartId;
  }
  get status(): OrderStatus {
    return this._status;
  }
  get items(): OrderItem[] {
    return [...this._items];
  }
  get shippingAddress(): ShippingAddress {
    return this._shippingAddress;
  }
  get totals(): OrderTotals {
    return this._totals;
  }
  get promotionIds(): string[] {
    return [...this._promotionIds];
  }
  get payment(): PaymentInfo | undefined {
    return this._payment;
  }
  get shipping(): ShippingInfo | undefined {
    return this._shipping;
  }
  get deliveredAt(): Date | undefined {
    return this._deliveredAt;
  }
  get notes(): OrderNote[] {
    return [...this._notes];
  }
  get createdAt(): Date {
    return this._createdAt;
  }
  get updatedAt(): Date {
    return this._updatedAt;
  }

  // State machine transition validation
  private canTransitionTo(newStatus: OrderStatus): boolean {
    const allowedTransitions = OrderStatusTransitions[this._status];
    return allowedTransitions.includes(newStatus);
  }

  private ensureCanTransitionTo(newStatus: OrderStatus): void {
    if (!this.canTransitionTo(newStatus)) {
      throw new Error(`Cannot transition from ${this._status} to ${newStatus}`);
    }
  }

  // Commands
  confirm(): void {
    this.ensureCanTransitionTo(OrderStatus.CONFIRMED);
    const now = new Date();

    this._status = OrderStatus.CONFIRMED;
    this._updatedAt = now;
    this.incrementVersion();

    this.addDomainEvent(new OrderConfirmedEvent(this.id.value, now));
  }

  recordPayment(params: {
    paymentId: string;
    amount: number;
    currency: string;
    paymentMethod: string;
  }): void {
    this.ensureCanTransitionTo(OrderStatus.PAID);
    const now = new Date();

    this._payment = {
      paymentId: params.paymentId,
      amount: params.amount,
      currency: params.currency,
      paymentMethod: params.paymentMethod,
      paidAt: now,
    };
    this._status = OrderStatus.PAID;
    this._updatedAt = now;
    this.incrementVersion();

    this.addDomainEvent(
      new OrderPaymentReceivedEvent(
        this.id.value,
        params.paymentId,
        params.amount,
        params.currency,
        params.paymentMethod,
        now,
      ),
    );
  }

  startProcessing(): void {
    this.ensureCanTransitionTo(OrderStatus.PROCESSING);
    const now = new Date();

    this._status = OrderStatus.PROCESSING;
    this._updatedAt = now;
    this.incrementVersion();

    this.addDomainEvent(new OrderProcessingStartedEvent(this.id.value, now));
  }

  ship(params: {
    trackingNumber: string;
    carrier: string;
    estimatedDeliveryDate?: Date;
  }): void {
    this.ensureCanTransitionTo(OrderStatus.SHIPPED);
    const now = new Date();

    this._shipping = {
      trackingNumber: params.trackingNumber,
      carrier: params.carrier,
      shippedAt: now,
      estimatedDeliveryDate: params.estimatedDeliveryDate,
    };
    this._status = OrderStatus.SHIPPED;
    this._updatedAt = now;
    this.incrementVersion();

    this.addDomainEvent(
      new OrderShippedEvent(
        this.id.value,
        params.trackingNumber,
        params.carrier,
        now,
        params.estimatedDeliveryDate,
      ),
    );
  }

  deliver(signedBy?: string): void {
    this.ensureCanTransitionTo(OrderStatus.DELIVERED);
    const now = new Date();

    this._deliveredAt = now;
    this._signedBy = signedBy;
    this._status = OrderStatus.DELIVERED;
    this._updatedAt = now;
    this.incrementVersion();

    this.addDomainEvent(new OrderDeliveredEvent(this.id.value, now, signedBy));
  }

  cancel(reason: string, cancelledBy: string): void {
    this.ensureCanTransitionTo(OrderStatus.CANCELLED);
    const now = new Date();

    this._cancelReason = reason;
    this._cancelledBy = cancelledBy;
    this._cancelledAt = now;
    this._status = OrderStatus.CANCELLED;
    this._updatedAt = now;
    this.incrementVersion();

    this.addDomainEvent(
      new OrderCancelledEvent(this.id.value, reason, now, cancelledBy),
    );
  }

  refund(params: { refundId: string; amount: number; reason: string }): void {
    this.ensureCanTransitionTo(OrderStatus.REFUNDED);
    const now = new Date();

    this._refundId = params.refundId;
    this._refundAmount = params.amount;
    this._refundReason = params.reason;
    this._refundedAt = now;
    this._status = OrderStatus.REFUNDED;
    this._updatedAt = now;
    this.incrementVersion();

    this.addDomainEvent(
      new OrderRefundedEvent(
        this.id.value,
        params.refundId,
        params.amount,
        this._totals.currency,
        params.reason,
        now,
      ),
    );
  }

  addNote(content: string, isInternal: boolean, addedBy: string): void {
    const now = new Date();
    const noteId = OrderItemId.generate().value;

    this._notes.push({
      id: noteId,
      content,
      isInternal,
      addedBy,
      addedAt: now,
    });
    this._updatedAt = now;
    this.incrementVersion();

    this.addDomainEvent(
      new OrderNoteAddedEvent(
        this.id.value,
        noteId,
        content,
        isInternal,
        addedBy,
        now,
      ),
    );
  }

  // Apply event for event sourcing reconstruction
  private apply(event: DomainEvent): void {
    if (event instanceof OrderPlacedEvent) {
      this._customerId = event.customerId;
      this._cartId = event.cartId;
      this._status = OrderStatus.PENDING;
      this._items = event.items.map((item) => ({
        id: OrderItemId.create(item.id),
        line: OrderLine.create({
          variantId: item.variantId,
          productId: item.productId,
          productName: item.productName,
          variantName: item.variantName,
          sku: item.sku,
          quantity: item.quantity,
          unitPrice: Money.create(item.unitPrice, item.currency),
        }),
      }));
      this._shippingAddress = ShippingAddress.create(event.shippingAddress);
      this._totals = OrderTotals.create({
        subtotal: event.totals.subtotal,
        discount: event.totals.discount,
        shipping: event.totals.shipping,
        tax: event.totals.tax,
        currency: event.totals.currency,
      });
      this._promotionIds = event.promotionIds;
      this._createdAt = event.occurredOn;
    } else if (event instanceof OrderConfirmedEvent) {
      this._status = OrderStatus.CONFIRMED;
    } else if (event instanceof OrderPaymentReceivedEvent) {
      this._payment = {
        paymentId: event.paymentId,
        amount: event.amount,
        currency: event.currency,
        paymentMethod: event.paymentMethod,
        paidAt: event.paidAt,
      };
      this._status = OrderStatus.PAID;
    } else if (event instanceof OrderProcessingStartedEvent) {
      this._status = OrderStatus.PROCESSING;
    } else if (event instanceof OrderShippedEvent) {
      this._shipping = {
        trackingNumber: event.trackingNumber,
        carrier: event.carrier,
        shippedAt: event.shippedAt,
        estimatedDeliveryDate: event.estimatedDeliveryDate,
      };
      this._status = OrderStatus.SHIPPED;
    } else if (event instanceof OrderDeliveredEvent) {
      this._deliveredAt = event.deliveredAt;
      this._signedBy = event.signedBy;
      this._status = OrderStatus.DELIVERED;
    } else if (event instanceof OrderCancelledEvent) {
      this._cancelReason = event.reason;
      this._cancelledBy = event.cancelledBy;
      this._cancelledAt = event.cancelledAt;
      this._status = OrderStatus.CANCELLED;
    } else if (event instanceof OrderRefundedEvent) {
      this._refundId = event.refundId;
      this._refundAmount = event.amount;
      this._refundReason = event.reason;
      this._refundedAt = event.refundedAt;
      this._status = OrderStatus.REFUNDED;
    } else if (event instanceof OrderNoteAddedEvent) {
      this._notes.push({
        id: event.noteId,
        content: event.content,
        isInternal: event.isInternal,
        addedBy: event.addedBy,
        addedAt: event.addedAt,
      });
    }

    this._updatedAt = event.occurredOn;
    this.incrementVersion();
  }
}
