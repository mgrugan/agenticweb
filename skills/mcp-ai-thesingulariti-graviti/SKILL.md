# ai.thesingulariti/graviti

Verified brand claims with receipts for agent commerce. Ranking is never paid; the engine is open.

Hosted MCP server `https://graviti.thesingulariti.ai/api/mcp`, listed in the official MCP registry as `ai.thesingulariti/graviti`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Public accountability log** (`tools.graviti_get_accountability_log.get`): Public, machine-readable log of every seal lifecycle change: flags, degradations, revocations, and restorations, with dates and reasons — plus confirmation-loop events (event: confirmation_request / confirmation_resolved), where the audit asked a brand to confirm a claim it couldn't re-verify: a visible ask, never a penalty. Also logged: claim_removed (a claim struck from a record, reason public), gap_report_delivered (a paid-tier report delivered to a brand, payment status disclosed — findings and rank never affected), and roster events (brand_added with lane/source, brand_removed, brand_decl
- **Integrity ledger (hash-chained, signed, Bitcoin-anchored)** (`tools.graviti_get_ledger.get`): Append-only version history of the index: each entry commits to the SHA-256 of the canonical index content and the previous entry's hash (rewriting history breaks every hash after it), is Ed25519-signed, and is anchored to Bitcoin via OpenTimestamps. Returns entries plus independent verification instructions. Even Graviti cannot rewrite the record.
