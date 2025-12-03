import { Injectable, NestMiddleware } from '@nestjs/common';
import type { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'crypto';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      requestId?: string;
      correlationId?: string;
    }
  }
}

export const REQUEST_ID_HEADER = 'X-Request-Id';
export const CORRELATION_ID_HEADER = 'X-Correlation-Id';

/**
 * Middleware that ensures every request has a unique request ID
 * and propagates correlation IDs for distributed tracing.
 */
@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction): void {
    // Get or generate request ID
    let requestId = req.headers[REQUEST_ID_HEADER.toLowerCase()] as
      | string
      | undefined;
    if (!requestId) {
      requestId = randomUUID();
    }

    // Get or use request ID as correlation ID
    let correlationId = req.headers[CORRELATION_ID_HEADER.toLowerCase()] as
      | string
      | undefined;
    if (!correlationId) {
      correlationId = requestId;
    }

    // Attach to request object
    req.requestId = requestId;
    req.correlationId = correlationId;

    // Set response headers
    res.setHeader(REQUEST_ID_HEADER, requestId);
    res.setHeader(CORRELATION_ID_HEADER, correlationId);

    next();
  }
}
