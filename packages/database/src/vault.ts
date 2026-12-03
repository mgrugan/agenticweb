import { and, eq } from "drizzle-orm";
import { CredentialCipher, parseMasterKey } from "@iae/policy-engine";
import type { Database } from "./client.js";
import { credentials } from "./schema.js";

/**
 * Encrypted credential vault. Values are encrypted with AES-256-GCM using the org id and
 * credential name as additional authenticated data, so ciphertext cannot be swapped between
 * records. Decrypted values are only handed to connectors, never to API responses or prompts.
 */
export class CredentialVault {
  private readonly cipher: CredentialCipher;
  constructor(
    private readonly db: Database,
    masterKey: string | undefined = process.env.CREDENTIAL_ENCRYPTION_KEY,
  ) {
    this.cipher = new CredentialCipher(parseMasterKey(masterKey));
  }

  async put(orgId: string, name: string, plaintext: string, opts: { serviceId?: string; kind?: string } = {}): Promise<string> {
    const enc = this.cipher.encrypt(plaintext, `${orgId}:${name}`);
    const [row] = await this.db
      .insert(credentials)
      .values({ orgId, name, kind: opts.kind ?? "api_key", serviceId: opts.serviceId ?? null, ciphertext: enc.ciphertext, iv: enc.iv, authTag: enc.authTag, keyVersion: enc.keyVersion })
      .onConflictDoUpdate({ target: [credentials.orgId, credentials.name], set: { ciphertext: enc.ciphertext, iv: enc.iv, authTag: enc.authTag, keyVersion: enc.keyVersion, serviceId: opts.serviceId ?? null } })
      .returning({ id: credentials.id });
    return row!.id;
  }

  async getForService(orgId: string, serviceId: string): Promise<Array<{ name: string; kind: string; value: string }>> {
    const rows = await this.db.select().from(credentials).where(and(eq(credentials.orgId, orgId), eq(credentials.serviceId, serviceId)));
    return rows.map((r) => ({ name: r.name, kind: r.kind, value: this.cipher.decrypt({ ciphertext: r.ciphertext, iv: r.iv, authTag: r.authTag, keyVersion: r.keyVersion }, `${orgId}:${r.name}`) }));
  }

  /** Build outbound headers for a service. Credential `kind` "header:<name>" maps to that header. */
  async headersForService(orgId: string, serviceId: string): Promise<Record<string, string>> {
    const headers: Record<string, string> = {};
    for (const c of await this.getForService(orgId, serviceId)) {
      if (c.kind.startsWith("header:")) headers[c.kind.slice(7).toLowerCase()] = c.value;
      else if (c.kind === "bearer") headers.authorization = `Bearer ${c.value}`;
    }
    return headers;
  }
}
