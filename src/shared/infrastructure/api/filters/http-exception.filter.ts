import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import {
  DomainError,
  EntityNotFoundError,
  ValidationError,
  ConcurrencyError,
  BusinessRuleViolationError,
} from '../../../domain/errors';

/**
 * API Error response format following JSON:API-inspired structure.
 */
export interface ApiError {
  status: number;
  code: string;
  title: string;
  detail: string;
  source?: {
    pointer?: string;
    parameter?: string;
  };
  meta?: Record<string, unknown>;
}

export interface ApiErrorResponse {
  errors: ApiError[];
  meta: {
    requestId?: string;
    timestamp: string;
  };
}

/**
 * Global exception filter that transforms all exceptions into
 * a consistent API error format.
 */
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const requestId = request.headers['x-request-id'] as string | undefined;
    const errorResponse = this.buildErrorResponse(exception, requestId);

    // Log the error
    this.logError(exception, request, errorResponse);

    response.status(errorResponse.errors[0].status).json(errorResponse);
  }

  private buildErrorResponse(
    exception: unknown,
    requestId?: string,
  ): ApiErrorResponse {
    const errors = this.transformException(exception);

    return {
      errors,
      meta: {
        requestId,
        timestamp: new Date().toISOString(),
      },
    };
  }

  private transformException(exception: unknown): ApiError[] {
    // Handle domain errors
    if (exception instanceof EntityNotFoundError) {
      return [
        {
          status: HttpStatus.NOT_FOUND,
          code: 'ENTITY_NOT_FOUND',
          title: 'Resource Not Found',
          detail: exception.message,
          meta: {
            entityType: exception.entityType,
            entityId: exception.entityId,
          },
        },
      ];
    }

    if (exception instanceof ValidationError) {
      return [
        {
          status: HttpStatus.BAD_REQUEST,
          code: 'VALIDATION_ERROR',
          title: 'Validation Failed',
          detail: exception.message,
          meta: exception.errors
            ? { validationErrors: exception.errors }
            : undefined,
        },
      ];
    }

    if (exception instanceof ConcurrencyError) {
      return [
        {
          status: HttpStatus.CONFLICT,
          code: 'CONCURRENCY_ERROR',
          title: 'Concurrency Conflict',
          detail: exception.message,
        },
      ];
    }

    if (exception instanceof BusinessRuleViolationError) {
      return [
        {
          status: HttpStatus.UNPROCESSABLE_ENTITY,
          code: 'BUSINESS_RULE_VIOLATION',
          title: 'Business Rule Violation',
          detail: exception.message,
          meta: exception.rule ? { rule: exception.rule } : undefined,
        },
      ];
    }

    if (exception instanceof DomainError) {
      return [
        {
          status: HttpStatus.BAD_REQUEST,
          code: exception.code,
          title: 'Domain Error',
          detail: exception.message,
        },
      ];
    }

    // Handle NestJS HTTP exceptions
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const response = exception.getResponse();

      if (typeof response === 'object' && response !== null) {
        const res = response as Record<string, unknown>;

        // Handle class-validator errors
        if (Array.isArray(res.message)) {
          return res.message.map((msg: string) => ({
            status,
            code: 'VALIDATION_ERROR',
            title: 'Validation Failed',
            detail: msg,
          }));
        }

        return [
          {
            status,
            code: this.getErrorCode(status),
            title: (res.error as string) || 'Error',
            detail: (res.message as string) || exception.message,
          },
        ];
      }

      return [
        {
          status,
          code: this.getErrorCode(status),
          title: 'Error',
          detail: exception.message,
        },
      ];
    }

    // Handle unknown errors
    return [
      {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        code: 'INTERNAL_ERROR',
        title: 'Internal Server Error',
        detail:
          process.env.NODE_ENV === 'production'
            ? 'An unexpected error occurred'
            : exception instanceof Error
              ? exception.message
              : 'Unknown error',
      },
    ];
  }

  private getErrorCode(status: number): string {
    const codes: Record<number, string> = {
      400: 'BAD_REQUEST',
      401: 'UNAUTHORIZED',
      403: 'FORBIDDEN',
      404: 'NOT_FOUND',
      405: 'METHOD_NOT_ALLOWED',
      409: 'CONFLICT',
      422: 'UNPROCESSABLE_ENTITY',
      429: 'TOO_MANY_REQUESTS',
      500: 'INTERNAL_ERROR',
      502: 'BAD_GATEWAY',
      503: 'SERVICE_UNAVAILABLE',
    };
    return codes[status] || 'UNKNOWN_ERROR';
  }

  private logError(
    exception: unknown,
    request: Request,
    response: ApiErrorResponse,
  ): void {
    const status = response.errors[0].status;
    const logData = {
      requestId: response.meta.requestId,
      method: request.method,
      url: request.url,
      status,
      errors: response.errors,
    };

    if (status >= 500) {
      this.logger.error(
        'Server error',
        exception instanceof Error ? exception.stack : undefined,
        logData,
      );
    } else if (status >= 400) {
      this.logger.warn('Client error', logData);
    }
  }
}
