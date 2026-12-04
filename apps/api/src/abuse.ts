import { createHash, timingSafeEqual } from "node:crypto";
import type { FastifyReply, FastifyRequest } from "fastify";
import type { Redis } from "ioredis";
import { ApiError } from "./errors.js";

/**
 * Abuse protection that sits in front of API-key authentication. Counters live in Redis so they hold across
 * restarts and instances. If Redis is briefly unavailable the checks are skipped (the API stays up); the
 * per-key limiter still applies.
 *
 *   - Lockout: an IP that presents AUTH_FAILURES_BEFORE_LOCKOUT bad keys is refused for AUTH_LOCKOUT_MINUTES,
 *     before any database lookup. Keys are 192-bit random, so guessing is hopeless anyway; this stops the noise.
 *   - Per IP: one client can't multiply its allowance by rotating keys.
 *   - Per key per day: a leaked or abused key has a hard daily ceiling.
 */

/** Secret shared with this deployment's web server, so it can tell the API who the real caller is. */
export function proxySecret(): string | null {
  const s = process.env.DEMO_KEY_SECRET;
  return s ? createHash("sha256").update(`iae-proxy:${s}`).digest("hex") : null;
}

const eq = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

/**
 * The caller's real IP. Requests forwarded by this deployment's own web server carry the browser's IP in
 * x-iae-client-ip, signed with the shared secret. Anything else uses req.ip, which (trustProxy: 1) is the address
 * Render's edge saw, not a header the caller can forge.
 */
export function clientIpOf(req: { headers: Record<string, string | string[] | undefined>; ip: string }): string {
  const secret = proxySecret();
  const auth = req.headers["x-iae-proxy-auth"];
  const ip = req.headers["x-iae-client-ip"];
  if (secret && typeof auth === "string" && typeof ip === "string" && eq(auth, secret) && /^[0-9a-fA-F.:]{3,45}$/.test(ip)) return ip;
  return req.ip;
}

/**
 * Calls the web server makes for itself (its own demo and chat, which it rate-limits per visitor already):
 * signed, with no client IP. They skip the per-IP and per-day ceilings, but never authentication.
 */
export function isInternalCall(req: { headers: Record<string, string | string[] | undefined> }): boolean {
  const secret = proxySecret();
  const auth = req.headers["x-iae-proxy-auth"];
  return !!secret && typeof auth === "string" && eq(auth, secret) && req.headers["x-iae-client-ip"] === undefined;
}

export interface AbuseLimits {
  perIpPerMinute: number;
  keyDaily: number;
  failuresBeforeLockout: number;
  lockoutMinutes: number;
}

async function safe<T>(p: Promise<T>): Promise<T | null> {
  try {
    return await p;
  } catch {
    return null;
  }
}

export function abuseGuard(redis: Redis, limits: AbuseLimits) {
  const minute = () => Math.floor(Date.now() / 60_000);
  return {
    /** Before authentication: lockout and per-IP rate. */
    async before(req: FastifyRequest, reply: FastifyReply): Promise<void> {
      const ip = clientIpOf(req);
      if (isInternalCall(req)) return;
      const locked = await safe(redis.ttl(`abuse:lock:${ip}`));
      if (locked && locked > 0) {
        reply.header("retry-after", String(locked));
        throw new ApiError(429, "LOCKED_OUT", `too many invalid API keys from this address; try again in ${Math.ceil(locked / 60)} min`);
      }
      const k = `abuse:ip:${ip}:${minute()}`;
      const n = await safe(redis.multi().incr(k).expire(k, 120).exec());
      const count = Number(n?.[0]?.[1] ?? 0);
      if (count > limits.perIpPerMinute) {
        reply.header("retry-after", "60");
        throw new ApiError(429, "RATE_LIMITED", "too many requests from this address; slow down");
      }
    },
    /** After a bad key: count it, and lock the IP out once it reaches the limit. */
    async failed(req: FastifyRequest): Promise<void> {
      const ip = clientIpOf(req);
      const k = `abuse:fail:${ip}`;
      const n = await safe(redis.multi().incr(k).expire(k, limits.lockoutMinutes * 60).exec());
      if (Number(n?.[0]?.[1] ?? 0) >= limits.failuresBeforeLockout) {
        await safe(redis.set(`abuse:lock:${ip}`, "1", "EX", limits.lockoutMinutes * 60));
        await safe(redis.del(k));
      }
    },
    /** After a good key: daily ceiling per key (admin keys exempt). */
    async authed(req: FastifyRequest, reply: FastifyReply): Promise<void> {
      const a = req.auth;
      if (!a || a.scopes.includes("admin") || isInternalCall(req)) return;
      const day = new Date().toISOString().slice(0, 10);
      const k = `abuse:day:${a.keyId}:${day}`;
      const n = await safe(redis.multi().incr(k).expire(k, 26 * 3600).exec());
      if (Number(n?.[0]?.[1] ?? 0) > limits.keyDaily) {
        reply.header("retry-after", String(86_400 - (Math.floor(Date.now() / 1000) % 86_400)));
        throw new ApiError(429, "DAILY_LIMIT", `this key has used its ${limits.keyDaily} requests for today (resets at 00:00 UTC)`);
      }
    },
  };
}
