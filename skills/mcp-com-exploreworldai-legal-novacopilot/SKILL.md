# NovaCopilot

NovaCopilot Risk Changes: deterministic obligations, deadlines and sanctions across 15 industries.

Hosted MCP server `https://legal.exploreworldai.com/api/public/mcp-open`, listed in the official MCP registry as `com.exploreworldai.legal/novacopilot`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Route and analyse compliance** (`tools.novacopilot_novacopilot_check_compliance.get`): Use for deterministic multi-sector triage: sector auto handles overlapping industries and language auto accepts EN, SV, DE, FR, DA, FI and IT for presentation. Returns registered obligations, primary sources when available and answer_sha256, with links to 35 EU acts with article text and receipt checks. Official quotations and source text keep their source language. Always send business_activity (plain text); nothing else is required. sector auto handles one or several sectors. language auto selects presentation, default English if unclear. jurisdiction: EU or ISO-2 (SE, DE); default EU. summa
- **Verify a NovaCopilot SHA-256 receipt** (`tools.novacopilot_novacopilot_verify_receipt.get`): Verifies a saved NovaCopilot answer_sha256 or block hash after triage or fetch against the current register and returns status, read date and freshness without claiming source verification. hash: 64-char hex or 'sha256:'-prefixed answer_sha256 or core_sha256.
- **Search legal register** (`tools.novacopilot_search.search`): Find registered legal sources by free text, statute number, case reference or CELEX across EU, Swedish, Nordic and US law; never guess an id. Read one returned id with fetch, then keep its source and available hash for novacopilot_verify_receipt.
