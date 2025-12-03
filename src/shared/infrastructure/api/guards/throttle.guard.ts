import { Injectable, ExecutionContext } from '@nestjs/common';
import { ThrottlerGuard, ThrottlerException } from '@nestjs/throttler';
import type { Request } from 'express';

/**
 * Custom throttle guard that extracts client identifier
 * from various sources for accurate rate limiting.
 */
@Injectable()
export class CustomThrottlerGuard extends ThrottlerGuard {
  /**
   * Get the client tracker (IP address or user ID).
   */
  protected getTracker(req: Request): Promise<string> {
    // Use user ID if authenticated
    if (req.user?.id) {
      return Promise.resolve(`user:${req.user.id}`);
    }

    // Use tenant ID if available (B2B)
    if (req.user?.tenantId) {
      return Promise.resolve(`tenant:${req.user.tenantId}`);
    }

    // Fall back to IP address
    const forwardedFor = req.headers['x-forwarded-for'];
    if (forwardedFor) {
      const ips = Array.isArray(forwardedFor)
        ? forwardedFor[0]
        : forwardedFor.split(',')[0];
      return Promise.resolve(`ip:${ips.trim()}`);
    }

    return Promise.resolve(`ip:${req.ip || 'unknown'}`);
  }

  /**
   * Custom error handler for rate limit exceeded.
   */
  protected throwThrottlingException(context: ExecutionContext): never {
    const request = context.switchToHttp().getRequest<Request>();
    const tracker = request.user?.id
      ? `user ${request.user.id}`
      : request.ip || 'unknown';

    throw new ThrottlerException(
      `Rate limit exceeded for ${tracker}. Please try again later.`,
    );
  }
}
