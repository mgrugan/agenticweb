/**
 * Admin sessions. A signed, expiring cookie (HMAC-SHA256, Web Crypto so it runs in middleware too).
 * The signing key is derived from ADMIN_USERNAME, ADMIN_PASSWORD and DEMO_KEY_SECRET, so changing the
 * password signs everyone out. The cookie is HttpOnly, Secure and SameSite=Strict.
 */
export const ADMIN_COOKIE = "nexa_admin";
export const SESSION_SECONDS = 12 * 60 * 60;

export type AdminCreds = { username: string; password: string };

/** Credentials from the environment, or null when admin is not set up (then it stays locked). */
export function adminCreds(env: Record<string, string | undefined> = process.env): AdminCreds | null {
  const username = (env.ADMIN_USERNAME ?? "").trim();
  const password = env.ADMIN_PASSWORD ?? "";
  return username && password.length >= 12 ? { username, password } : null;
}

const enc = new TextEncoder();
const b64url = (buf: ArrayBuffer) =>
  btoa(String.fromCharCode(...new Uint8Array(buf)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

async function key(c: AdminCreds): Promise<CryptoKey> {
  const material = await crypto.subtle.digest("SHA-256", enc.encode(`nexa-admin\u0000${c.username}\u0000${c.password}\u0000${process.env.DEMO_KEY_SECRET ?? ""}`));
  return crypto.subtle.importKey("raw", material, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
}

/** Compares two strings in constant time for their length. */
export function sameText(a: string, b: string): boolean {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

export async function signSession(c: AdminCreds, nowMs = Date.now()): Promise<string> {
  const exp = Math.floor(nowMs / 1000) + SESSION_SECONDS;
  const sig = b64url(await crypto.subtle.sign("HMAC", await key(c), enc.encode(`v1.${exp}`)));
  return `v1.${exp}.${sig}`;
}

export async function verifySession(token: string | undefined, c: AdminCreds, nowMs = Date.now()): Promise<boolean> {
  if (!token) return false;
  const m = /^v1\.(\d{1,12})\.([A-Za-z0-9_-]{20,})$/.exec(token);
  if (!m) return false;
  const exp = Number(m[1]);
  if (!(exp > nowMs / 1000) || exp > nowMs / 1000 + SESSION_SECONDS + 60) return false;
  const want = b64url(await crypto.subtle.sign("HMAC", await key(c), enc.encode(`v1.${exp}`)));
  return sameText(m[2]!, want);
}

/** Only relative, same-site paths are allowed as a post-login redirect. */
export function safeNext(next: unknown): string {
  return typeof next === "string" && /^\/(?![/\\])[\w\-./?=&%]*$/.test(next) && !next.startsWith("/api/") ? next : "/admin";
}
