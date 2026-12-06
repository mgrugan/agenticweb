# Metruvo portfolio analysis

Portfolio analysis from published fund data: charges, exposure and overlap. Read-only.

Hosted MCP server `https://metruvo.com/api/mcp`, listed in the official MCP registry as `com.metruvo/fund-comparison`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search funds** (`data.fund_comparison_search_funds.search`): Search the published instrument catalogue by name, ISIN or ticker; includes currency and listing identifiers. Returns checkUrl: a shareable link to the same result.
