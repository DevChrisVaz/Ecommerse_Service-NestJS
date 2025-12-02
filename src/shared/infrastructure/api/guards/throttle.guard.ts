import { Injectable, ExecutionContext } from '@nestjs/common';
import {
  ThrottlerGuard,
  ThrottlerException,
  ThrottlerLimitDetail,
} from '@nestjs/throttler';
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
  protected async getTracker(req: Request): Promise<string> {
    // Use user ID if authenticated
    if (req.user?.id) {
      return `user:${req.user.id}`;
    }

    // Use tenant ID if available (B2B)
    if (req.user?.tenantId) {
      return `tenant:${req.user.tenantId}`;
    }

    // Fall back to IP address
    const forwardedFor = req.headers['x-forwarded-for'];
    if (forwardedFor) {
      const ips = Array.isArray(forwardedFor)
        ? forwardedFor[0]
        : forwardedFor.split(',')[0];
      return `ip:${ips.trim()}`;
    }

    return `ip:${req.ip || 'unknown'}`;
  }

  /**
   * Custom error handler for rate limit exceeded.
   */
  protected async throwThrottlingException(
    context: ExecutionContext,
    _throttlerLimitDetail: ThrottlerLimitDetail,
  ): Promise<void> {
    const request = context.switchToHttp().getRequest<Request>();
    const tracker = request.user?.id
      ? `user ${request.user.id}`
      : request.ip || 'unknown';

    throw new ThrottlerException(
      `Rate limit exceeded for ${tracker}. Please try again later.`,
    );
  }
}
