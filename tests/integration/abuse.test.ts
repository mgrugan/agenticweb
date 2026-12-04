import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { Redis } from "ioredis";
import { abuseGuard, clientIpOf, isInternalCall, proxySecret } from "../../apps/api/src/abuse.js";
import { infraAvailable, TEST_REDIS_URL } from "./harness.js";

const available = await infraAvailable();

/** Brute-force and rate protections in front of API-key authentication. */
describe.skipIf(!available)("abuse guard", () => {
  let redis: Redis;
  const limits = { perIpPerMinute: 5, keyDaily: 3, failuresBeforeLockout: 4, lockoutMinutes: 15 };
  const reply = () => ({ headers: {} as Record<string, string>, header(k: string, v: string) { this.headers[k] = v; return this; } });
  const req = (ip: string, headers: Record<string, string> = {}, auth: unknown = null) => ({ ip, headers, auth }) as never;

  beforeAll(() => {
    redis = new Redis(TEST_REDIS_URL);
  });
  beforeEach(async () => {
    const keys = await redis.keys("abuse:*");
    if (keys.length) await redis.del(...keys);
    process.env.DEMO_KEY_SECRET = "test-secret";
  });
  afterAll(async () => {
    delete process.env.DEMO_KEY_SECRET;
    await redis.quit();
  });

  it("locks an IP out after repeated bad keys, before any key lookup", async () => {
    const g = abuseGuard(redis, limits);
    for (let i = 0; i < limits.failuresBeforeLockout; i++) {
      await g.before(req("203.0.113.9"), reply() as never);
      await g.failed(req("203.0.113.9"));
    }
    await expect(g.before(req("203.0.113.9"), reply() as never)).rejects.toMatchObject({ statusCode: 429, code: "LOCKED_OUT" });
    // Other callers are unaffected.
    await expect(g.before(req("198.51.100.1"), reply() as never)).resolves.toBeUndefined();
  });

  it("caps requests per IP however many keys it rotates through", async () => {
    const g = abuseGuard(redis, limits);
    for (let i = 0; i < limits.perIpPerMinute; i++) await g.before(req("203.0.113.10", { authorization: `Bearer k${i}` }), reply() as never);
    await expect(g.before(req("203.0.113.10", { authorization: "Bearer another" }), reply() as never)).rejects.toMatchObject({ statusCode: 429 });
  });

  it("enforces a daily ceiling per key, but not for admin keys", async () => {
    const g = abuseGuard(redis, limits);
    const user = { keyId: "key-1", scopes: ["actions:read"] };
    for (let i = 0; i < limits.keyDaily; i++) await g.authed(req("203.0.113.11", {}, user), reply() as never);
    await expect(g.authed(req("203.0.113.11", {}, user), reply() as never)).rejects.toMatchObject({ statusCode: 429, code: "DAILY_LIMIT" });
    const admin = { keyId: "key-2", scopes: ["admin"] };
    for (let i = 0; i < limits.keyDaily + 2; i++) await g.authed(req("203.0.113.11", {}, admin), reply() as never);
  });

  it("ignores forged client-IP headers; believes only the signed one from our own web server", () => {
    expect(clientIpOf(req("10.0.0.5", { "cf-connecting-ip": "1.1.1.1", "x-iae-client-ip": "1.1.1.1" }))).toBe("10.0.0.5");
    expect(clientIpOf(req("10.0.0.5", { "x-iae-client-ip": "1.1.1.1", "x-iae-proxy-auth": "wrong" }))).toBe("10.0.0.5");
    expect(clientIpOf(req("10.0.0.5", { "x-iae-client-ip": "1.1.1.1", "x-iae-proxy-auth": proxySecret()! }))).toBe("1.1.1.1");
    expect(isInternalCall(req("10.0.0.5", { "x-iae-proxy-auth": "wrong" }))).toBe(false);
    expect(isInternalCall(req("10.0.0.5", { "x-iae-proxy-auth": proxySecret()! }))).toBe(true);
  });
});
