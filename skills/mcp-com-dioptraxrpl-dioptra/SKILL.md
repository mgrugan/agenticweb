# Dioptra: XRPL token risk data

Pay-per-call XRPL token and issuer risk data for AI agents. x402, paid in RLUSD.

Hosted MCP server `https://api.dioptraxrpl.com/mcp`, listed in the official MCP registry as `com.dioptraxrpl/dioptra`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Scoring methodology** (`data.dioptra_get_methodology.get`): FREE. The published scoring rules (draft v0.1): what each check measures and how the 0-100 risk index is built.
- **Public track record** (`data.dioptra_get_track_record.get`): FREE. The public log of readings Dioptra has produced, newest last, with outcome fields filled in at 7, 30 and 90 days.
- **Reading signing keys** (`data.dioptra_get_signing_keys.get`): FREE. Public Ed25519 keys that sign every reading (active and retired), for verifying a reading's proof.
- **Prices and payment details** (`data.dioptra_get_pricing.get`): FREE. Prices in USD and RLUSD for each paid endpoint, the payout address, payment asset and network.
