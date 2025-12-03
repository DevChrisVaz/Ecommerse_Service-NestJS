/**
 * Base class for all domain errors.
 */
export abstract class DomainError extends Error {
  abstract readonly code: string;

  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Error when an entity is not found.
 */
export class EntityNotFoundError extends DomainError {
  readonly code = 'ENTITY_NOT_FOUND';

  constructor(
    public readonly entityType: string,
    public readonly entityId: string,
  ) {
    super(`${entityType} with ID ${entityId} not found`);
  }
}

// Alias for backward compatibility
export const NotFoundError = EntityNotFoundError;
export type NotFoundError = EntityNotFoundError;

/**
 * Error when validation fails.
 */
export class ValidationError extends DomainError {
  readonly code = 'VALIDATION_ERROR';

  constructor(
    message: string,
    public readonly field?: string,
    public readonly details?: Record<string, unknown>,
    public readonly errors?: string[],
  ) {
    super(message);
  }
}

/**
 * Error when a business rule is violated.
 */
export class BusinessRuleViolationError extends DomainError {
  readonly code = 'BUSINESS_RULE_VIOLATION';

  constructor(
    message: string,
    public readonly rule?: string,
  ) {
    super(message);
  }
}

/**
 * Error when an invalid state transition is attempted.
 */
export class InvalidStateTransitionError extends DomainError {
  readonly code = 'INVALID_STATE_TRANSITION';

  constructor(
    public readonly entityType: string,
    public readonly currentState: string,
    public readonly attemptedState: string,
  ) {
    super(
      `Cannot transition ${entityType} from ${currentState} to ${attemptedState}`,
    );
  }
}

/**
 * Error when there's a conflict (e.g., duplicate).
 */
export class ConflictError extends DomainError {
  readonly code = 'CONFLICT';

  constructor(
    message: string,
    public readonly conflictingField?: string,
  ) {
    super(message);
  }
}

/**
 * Error when there's an optimistic concurrency conflict.
 */
export class ConcurrencyError extends DomainError {
  readonly code = 'CONCURRENCY_ERROR';

  constructor(
    public readonly entityType: string,
    public readonly entityId: string,
    public readonly expectedVersion?: number,
    public readonly actualVersion?: number,
  ) {
    super(
      `Concurrency conflict for ${entityType} ${entityId}` +
        (expectedVersion !== undefined
          ? `: expected version ${expectedVersion}, actual ${actualVersion}`
          : ''),
    );
  }
}

/**
 * Error when there are insufficient resources.
 */
export class InsufficientResourceError extends DomainError {
  readonly code = 'INSUFFICIENT_RESOURCE';

  constructor(
    public readonly resourceType: string,
    public readonly requested: number,
    public readonly available: number,
  ) {
    super(
      `Insufficient ${resourceType}: requested ${requested}, available ${available}`,
    );
  }
}

/**
 * Error when an operation is not allowed in current state.
 */
export class OperationNotAllowedError extends DomainError {
  readonly code = 'OPERATION_NOT_ALLOWED';

  constructor(
    public readonly operation: string,
    public readonly reason: string,
  ) {
    super(`Operation '${operation}' not allowed: ${reason}`);
  }
}
