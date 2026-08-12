/**
 * Fixed-window rate limiting, held in memory.
 *
 * IMPORTANT — this only limits a single server instance. On a platform that
 * runs several instances or scales to zero (Vercel, Netlify, Cloud Run), each
 * one keeps its own counter and the map is emptied on every cold start, so the
 * effective limit is looser than the numbers below suggest. It raises the cost
 * of casual abuse and nothing more.
 *
 * If these endpoints start attracting real spam, move the counter to something
 * shared — Upstash Redis, or the host's own rate limiting — and keep this as
 * the local fallback.
 */

interface Window {
  count: number;
  resetAt: number;
}

const windows = new Map<string, Window>();

/** Entries are only cleared when their key is next seen, so a long-running
 *  process would otherwise accumulate one entry per unique address forever. */
function evictExpired(now: number) {
  if (windows.size < 5_000) return;
  for (const [key, window] of windows) {
    if (window.resetAt <= now) windows.delete(key);
  }
}

export interface RateLimitResult {
  allowed: boolean;
  /** Seconds until the window resets — sent back as `Retry-After`. */
  retryAfter: number;
}

export function rateLimit(
  key: string,
  { limit, windowMs }: { limit: number; windowMs: number },
): RateLimitResult {
  const now = Date.now();
  evictExpired(now);

  const existing = windows.get(key);
  if (!existing || existing.resetAt <= now) {
    windows.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfter: 0 };
  }

  existing.count += 1;
  if (existing.count > limit) {
    return {
      allowed: false,
      retryAfter: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }
  return { allowed: true, retryAfter: 0 };
}

/**
 * Best-effort client address.
 *
 * `x-forwarded-for` is client-controlled unless a proxy overwrites it, so this
 * is not an identity — it is only a bucket key for rate limiting. The leftmost
 * entry is the original client where the header is set by a trusted proxy.
 */
export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return request.headers.get("x-real-ip")?.trim() ?? "unknown";
}
