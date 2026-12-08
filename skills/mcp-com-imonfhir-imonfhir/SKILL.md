# ImOnFHIR

Validate synthetic PAS Bundles, compare IGs and payloads, quote PAS requirements, search HL7 digest

Hosted MCP server `https://imonfhir.com/api/v1/mcp`, listed in the official MCP registry as `com.imonfhir/imonfhir`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the standards digest** (`search.imonfhir_search_digest.search`): Search the public digest of HL7 standards discussions. Returns at most 20 items, each with every claim's evidence record and canonical_url — no summary text. Use get_digest_item for one item in full.
