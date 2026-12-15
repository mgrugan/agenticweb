# Candlefish, Inc.

Public facts, signed proofs, prompts, resources, the Sounding, and introductions. No sign-in.

Hosted MCP server `https://candlefish.ai/mcp`, listed in the official MCP registry as `ai.candlefish/public`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company facts** (`tools.public_company_facts.get`): Return the Candlefish dossier: what it is, where, the people named so far, contact, and which key signs what.
- **Instruments** (`tools.public_instruments_list.get`): List the ten instruments the page computes in the browser, in order from the deepest ocean to the Front Range horizon.
- **Signed manifest** (`tools.public_manifest_get.get`): Return the signed tree head (cf-sth+jwt), the listed documents with their digests, and earlier tree heads.
- **Sounding test vector** (`tools.public_sounding_test_vector.get`): Return a deterministic public Sounding v2 challenge at difficulty 8 and one valid submission derived from fixed test constants (never accepted by sounding_verify).
- **Begin a sounding** (`tools.public_sounding_begin.get`): Issue a signed challenge: a keyed beacon, an enciphered stream and a difficulty. The response does not say how they connect.
- **Issue a fresh presentation nonce** (`tools.public_presentation_challenge.get`): Issue a stateless, short-lived (120 s) HMAC-authenticated cf-nonce+jwt carrying 16 fresh random bytes for descent_begin or sounding_introduce; stateless by design to preserve /privacy.md (reusable within its 120 s window, zero per-nonce server state).
