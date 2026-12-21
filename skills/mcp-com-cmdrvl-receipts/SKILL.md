# CMD+RVL Receipts: Free CMBS MCP Server

Free CMBS MCP server: verify claims on CMBS filings and NPORT-P coupons, with citations. No key.

Hosted MCP server `https://receipts.cmdrvl.com/mcp`, listed in the official MCP registry as `com.cmdrvl/receipts`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Quickstart capability manifest** (`tools.receipts_quickstart.get`): Compact capability manifest for clients: purpose, workflow, routing table, examples, vocabulary guard, scope caveats, next actions, and contact. A short, low-token summary of what this server does and what it returns.
- **Coverage — what this server can and cannot verify** (`tools.receipts_coverage.get`): What this server covers: deals and loans against the universe, the field inventory with full bound definitions, counterparty roles, current-only scope, and dual-sourced agreement stats (single-source reported separately). An OUT_OF_COVERAGE answer means the deal or field is outside this coverage; UNVERIFIED means it is covered but could not be confirmed. Contact cairn@cmdrvl.com for deeper coverage, history, bonds, entitlements.
- **Find covered deals** (`tools.receipts_find_deals.search`): Search covered deals by id, trust name, CIK, alias, shelf, vintage or deal_ref. An EXACT query returns one dominant result. A fuzzy query returns a small ranked set with match reasons, periods and a suggested next call. Returns at most the requested number of matches.
- **Covered deals** (`tools.receipts_covered_deals.get`): List every deal this server can verify, with CIKs, aliases and filing periods. Returns the full covered set, which can be long.
- **Verify every checkable claim in a text (bulk)** (`tools.receipts_verify_claims.get`): Call when a user pastes a CMBS market note, memo, article, or AI draft to fact-check numerical or servicer claims against SEC 10-D and ABS-EE filings. Accepts declarative assertions only (rewrite questions like 'is it $9.4M?' as assertions before calling). Deterministic grammar across loan fields, pool fields, servicer identity, and loan-status counts; unparsed text stays in unchecked_spans. Exact deal IDs/aliases/CIKs work best (resolve via find_deals). Statuses (verified / contradicted / insufficient_evidence / out_of_scope) carry claim_id, citations, and confidence.
