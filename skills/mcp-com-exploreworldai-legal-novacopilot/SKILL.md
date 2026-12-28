# NovaCopilot

NovaCopilot Risk Changes: deterministic obligations, deadlines and sanctions across 15 industries.

Hosted MCP server `https://legal.exploreworldai.com/api/public/mcp-open`, listed in the official MCP registry as `com.exploreworldai.legal/novacopilot`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Route and analyse compliance** (`tools.novacopilot_novacopilot_check_compliance.get`): Use for deterministic multi-sector triage: sector auto handles overlapping industries and language auto accepts EN, SV, DE, FR, DA, FI and IT for presentation. Returns registered obligations, primary sources when available and answer_sha256, with links to 35 EU acts with article text and receipt checks. Official quotations and source text keep their source language. Always send business_activity (plain text); nothing else is required. sector auto handles one or several sectors. language auto selects presentation, default English if unclear. jurisdiction: EU or ISO-2 (SE, DE); default EU. summa
- **List EU articles** (`tools.novacopilot_novacopilot_list_eu_articles.get`): Browse article numbers, headings and permanent NC-IDs across 35 EU acts with stored article text and open receipt checks. Receipt coverage varies by article and language; unverified content stays marked not verified yet. Use the returned act and article for a source-bound follow-up. For a full register node, find its id with search and read it with fetch.
- **Verify a NovaCopilot SHA-256 receipt** (`tools.novacopilot_novacopilot_verify_receipt.get`): Verifies a saved NovaCopilot answer_sha256 or block hash after triage or fetch against the current register and returns status, read date and freshness without claiming source verification. hash: 64-char hex or 'sha256:'-prefixed answer_sha256 or core_sha256.
