/**
 * Product lifecycle status.
 */
export enum ProductStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  DISCONTINUED = 'DISCONTINUED',
}

/**
 * Valid status transitions.
 */
const VALID_TRANSITIONS: Record<ProductStatus, ProductStatus[]> = {
  [ProductStatus.DRAFT]: [ProductStatus.ACTIVE],
  [ProductStatus.ACTIVE]: [ProductStatus.INACTIVE, ProductStatus.DISCONTINUED],
  [ProductStatus.INACTIVE]: [ProductStatus.ACTIVE, ProductStatus.DISCONTINUED],
  [ProductStatus.DISCONTINUED]: [], // Terminal state
};

/**
 * Check if a status transition is valid.
 */
export function isValidTransition(
  from: ProductStatus,
  to: ProductStatus,
): boolean {
  return VALID_TRANSITIONS[from].includes(to);
}

/**
 * Get allowed transitions from a status.
 */
export function getAllowedTransitions(from: ProductStatus): ProductStatus[] {
  return VALID_TRANSITIONS[from];
}
