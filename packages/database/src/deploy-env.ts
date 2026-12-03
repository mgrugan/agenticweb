/**
 * Deployment helpers. Hosting platforms (e.g. Render) expose a sibling service's private address as
 * `host:port`; these helpers turn that into the URLs and allowlist entries the engine needs.
 */

/** Base URL of the deterministic test services. */
export function resolveTestServicesUrl(env: NodeJS.ProcessEnv = process.env): string {
  if (env.TEST_SERVICES_URL) return env.TEST_SERVICES_URL;
  if (env.TEST_SERVICES_HOSTPORT) return `http://${env.TEST_SERVICES_HOSTPORT}`;
  return "http://localhost:4100";
}

/** Operator-controlled private host:port allowlist, plus the test services' private address when configured. */
export function resolvePrivateHostAllowlist(env: NodeJS.ProcessEnv = process.env): string[] {
  const list = (env.PRIVATE_HOST_ALLOWLIST ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (env.TEST_SERVICES_HOSTPORT && !list.includes(env.TEST_SERVICES_HOSTPORT)) list.push(env.TEST_SERVICES_HOSTPORT);
  return list;
}

/**
 * Turn a random deployment secret into a well-formed API key (`iae_<8 hex>_<secret>`).
 * Used so hosted demos never rely on the development keys published in the repository.
 */
export function apiKeyFromSecret(prefixHex: string, secret: string): string {
  const body = secret.replace(/[^A-Za-z0-9_-]/g, "");
  if (body.length < 20) throw new Error("DEMO_KEY_SECRET must contain at least 20 URL-safe characters");
  return `iae_${prefixHex}_${body}`;
}
