import { createHmac } from "node:crypto";

/**
 * Same rule as packages/database/src/deploy-env.ts `apiKeyFromSecret` (the seed issues these keys):
 * `iae_<prefix>_<HMAC-SHA256(DEMO_KEY_SECRET, "iae-key:"+prefix)>`. Each prefix yields an unrelated key.
 */
export function deriveKey(prefix: string, secret = process.env.DEMO_KEY_SECRET ?? ""): string | undefined {
  const body = secret.replace(/[^A-Za-z0-9_-]/g, "");
  if (body.length < 20) return undefined;
  return `iae_${prefix}_${createHmac("sha256", body).update(`iae-key:${prefix}`).digest("base64url")}`;
}
