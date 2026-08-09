/**
 * In-Memory Sliding Window Rate Limiter for API Routes
 */

interface RateLimitRecord {
  timestamps: number[];
}

class SlidingWindowRateLimiter {
  private requests: Map<string, RateLimitRecord> = new Map();

  /**
   * Check if client IP / token has exceeded limit
   * @param key Client Identifier (IP or session key)
   * @param limit Maximum allowed requests in window
   * @param windowMs Time window in milliseconds (default 1 minute)
   */
  check(key: string, limit: number = 20, windowMs: number = 60 * 1000): { allowed: boolean; remaining: number } {
    const now = Date.now();
    const windowStart = now - windowMs;

    const record = this.requests.get(key) || { timestamps: [] };
    // Filter timestamps within current window
    const validTimestamps = record.timestamps.filter(ts => ts > windowStart);

    if (validTimestamps.length >= limit) {
      return { allowed: false, remaining: 0 };
    }

    validTimestamps.push(now);
    this.requests.set(key, { timestamps: validTimestamps });

    return {
      allowed: true,
      remaining: limit - validTimestamps.length,
    };
  }
}

export const rateLimiter = new SlidingWindowRateLimiter();
