import { createCipheriv, createDecipheriv, createHash, randomBytes, timingSafeEqual } from "node:crypto";

/**
 * Encrypted credential abstraction (AES-256-GCM).
 * The master key comes from CREDENTIAL_ENCRYPTION_KEY (32 bytes, base64 or hex). Plaintext
 * credentials only exist in backend memory at the moment a connector injects them into an
 * outbound request; they are never returned by the API or placed in model prompts.
 */
export interface EncryptedSecret {
  ciphertext: string;
  iv: string;
  authTag: string;
  keyVersion: number;
}

export function parseMasterKey(raw: string | undefined): Buffer {
  if (!raw) throw new Error("CREDENTIAL_ENCRYPTION_KEY is not set");
  const buf = /^[0-9a-f]{64}$/i.test(raw) ? Buffer.from(raw, "hex") : Buffer.from(raw, "base64");
  if (buf.length !== 32) throw new Error("CREDENTIAL_ENCRYPTION_KEY must decode to 32 bytes");
  return buf;
}

export class CredentialCipher {
  constructor(
    private readonly key: Buffer,
    private readonly keyVersion = 1,
  ) {
    if (key.length !== 32) throw new Error("credential key must be 32 bytes");
  }
  encrypt(plaintext: string, aad = ""): EncryptedSecret {
    const iv = randomBytes(12);
    const cipher = createCipheriv("aes-256-gcm", this.key, iv);
    if (aad) cipher.setAAD(Buffer.from(aad));
    const ct = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
    return { ciphertext: ct.toString("base64"), iv: iv.toString("base64"), authTag: cipher.getAuthTag().toString("base64"), keyVersion: this.keyVersion };
  }
  decrypt(secret: EncryptedSecret, aad = ""): string {
    const decipher = createDecipheriv("aes-256-gcm", this.key, Buffer.from(secret.iv, "base64"));
    if (aad) decipher.setAAD(Buffer.from(aad));
    decipher.setAuthTag(Buffer.from(secret.authTag, "base64"));
    return Buffer.concat([decipher.update(Buffer.from(secret.ciphertext, "base64")), decipher.final()]).toString("utf8");
  }
}

export function sha256(input: string): string {
  return createHash("sha256").update(input).digest("hex");
}

export function generateApiKey(): { key: string; prefix: string; hash: string } {
  const prefix = `iae_${randomBytes(4).toString("hex")}`;
  const key = `${prefix}_${randomBytes(24).toString("base64url")}`;
  return { key, prefix, hash: sha256(key) };
}

export function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}
