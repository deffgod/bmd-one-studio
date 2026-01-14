/**
 * Rate limiting configuration
 * Note: Vercel serverless functions don't support traditional rate limiting middleware
 * This file provides rate limit configurations that can be implemented
 * using external services or Vercel Edge Config
 */

export interface RateLimitConfig {
  windowMs: number; // Time window in milliseconds
  max: number; // Maximum requests per window
  message: string;
  code: string;
}

export const rateLimits = {
  register: {
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 3,
    message: 'Too many registration attempts. Please try again later.',
    code: 'RATE_LIMIT_REGISTER',
  } as RateLimitConfig,

  login: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5,
    message: 'Too many login attempts. Please try again later.',
    code: 'RATE_LIMIT_LOGIN',
  } as RateLimitConfig,

  refresh: {
    windowMs: 60 * 1000, // 1 minute
    max: 10,
    message: 'Too many token refresh attempts. Please try again later.',
    code: 'RATE_LIMIT_REFRESH',
  } as RateLimitConfig,

  changePassword: {
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 3,
    message: 'Too many password change attempts. Please try again later.',
    code: 'RATE_LIMIT_PASSWORD',
  } as RateLimitConfig,

  api: {
    windowMs: 60 * 1000, // 1 minute
    max: 100,
    message: 'Too many requests. Please try again later.',
    code: 'RATE_LIMIT_API',
  } as RateLimitConfig,
};

/**
 * Simple in-memory rate limiter (for development)
 * In production, use Vercel Edge Config or external service
 */
class SimpleRateLimiter {
  private store: Map<string, { count: number; resetAt: number }> = new Map();

  check(key: string, config: RateLimitConfig): { allowed: boolean; remaining?: number } {
    const now = Date.now();
    const record = this.store.get(key);

    if (!record || now > record.resetAt) {
      // Create new record
      this.store.set(key, {
        count: 1,
        resetAt: now + config.windowMs,
      });
      return { allowed: true, remaining: config.max - 1 };
    }

    if (record.count >= config.max) {
      return { allowed: false, remaining: 0 };
    }

    record.count++;
    return { allowed: true, remaining: config.max - record.count };
  }

  reset(key: string): void {
    this.store.delete(key);
  }
}

// Export singleton instance for use in API endpoints
export const rateLimiter = new SimpleRateLimiter();
