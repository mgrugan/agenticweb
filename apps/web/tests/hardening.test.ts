import { describe, expect, it } from "vitest";
import { apiKeyFromSecret } from "../../../packages/database/src/deploy-env";
import { checkUrl } from "../../../packages/policy-engine/src/network";
import { deriveKey } from "@/lib/server/derive-key";
import { clientIp } from "@/lib/server/upstream";

const SECRET = "a-long-random-deployment-secret-123";

describe("derived API keys", () => {
  it("web and seed derive exactly the same keys", () => {
    for (const p of ["00000000", "00000001"]) expect(deriveKey(p, SECRET)).toBe(apiKeyFromSecret(p, SECRET));
  });
  it("the admin key cannot be worked out from the consumer key", () => {
    const admin = deriveKey("00000000", SECRET)!;
    const consumer = deriveKey("00000001", SECRET)!;
    expect(admin.slice(13)).not.toBe(consumer.slice(13));
    expect(consumer).not.toContain(SECRET);
    expect(consumer).toMatch(/^iae_00000001_[A-Za-z0-9_-]{20,}$/);
  });
  it("refuses short secrets", () => expect(deriveKey("00000000", "short")).toBeUndefined());
});

describe("client IP", () => {
  const req = (h: Record<string, string>) => new Request("https://x.test/", { headers: h });
  it("prefers Cloudflare's header over anything the caller sends", () => {
    expect(clientIp(req({ "cf-connecting-ip": "1.2.3.4", "x-forwarded-for": "6.6.6.6, 1.2.3.4" }))).toBe("1.2.3.4");
  });
  it("never trusts the caller-supplied first X-Forwarded-For entry", () => {
    expect(clientIp(req({ "x-forwarded-for": "6.6.6.6, 9.9.9.9" }))).toBe("9.9.9.9");
  });
});

describe("outbound network policy", () => {
  const resolver = async () => ["127.0.0.1"];
  it("a private-host exception never reaches a host the service did not declare", async () => {
    const r = await checkUrl("http://127.0.0.1:4010/x", { allowedDomains: ["api.example.com"], privateHostAllowlist: ["127.0.0.1:4010"], resolver });
    expect(r.allowed).toBe(false);
  });
  it("still allows the declared sandbox host", async () => {
    const r = await checkUrl("http://127.0.0.1:4010/x", { allowedDomains: ["127.0.0.1"], privateHostAllowlist: ["127.0.0.1:4010"], resolver });
    expect(r.allowed).toBe(true);
  });
});
