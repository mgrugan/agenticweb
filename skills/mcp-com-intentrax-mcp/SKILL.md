# Intentrax proof verification

Keyless, read-only checks of Intentrax AI-agent execution proofs. Never executes, signs, or writes.

Hosted MCP server `https://mcp.intentrax.com/public`, listed in the official MCP registry as `com.intentrax/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Intentrax's published signer keys** (`tools.mcp_intentrax_get_trusted_key_se.get`): Return the published Ed25519 signer key set Intentrax proofs are checked against (production: trust-bearing, min_trusted_signers applies; sandbox: never trust-bearing), with its SHA-256, so the user can verify a proof offline with `npx @intentrax/sdk verify-proof --trusted-keys`. Read-only; no network call.
