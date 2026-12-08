# Nostr Signer

Approve Nostr signatures with your own browser signer without exposing a private key.

Hosted MCP server `https://signer.frontiercrown.com/mcp`, listed in the official MCP registry as `com.frontiercrown.signer/nostr-signer`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get signer setup URL** (`tools.nostr_signer_get_setup_url.get`): Return the loopback-only page used to connect a NIP-07 browser extension or an advanced NIP-46 signer.
- **Get signer status** (`tools.nostr_signer_get_signer_status.get`): Check whether a user-controlled NIP-07 or NIP-46 signer is connected.
