import { Cart } from '../entities/cart';
import { CartId } from '../value-objects';

export abstract class CartRepository {
  abstract findById(id: CartId): Promise<Cart | null>;
  abstract findBySessionId(sessionId: string): Promise<Cart | null>;
  abstract findByCustomerId(customerId: string): Promise<Cart[]>;
  abstract findActiveByCustomerId(customerId: string): Promise<Cart | null>;
  abstract save(cart: Cart): Promise<void>;
  abstract delete(id: CartId): Promise<void>;
  abstract findExpiredCarts(beforeDate: Date): Promise<Cart[]>;
}
