# Pyxmark

Vendor checks: sanctions lists, SEC filings, domain age and a due-diligence report with sources.

Hosted MCP server `https://mcp.pyxmark.com/mcp`, listed in the official MCP registry as `com.pyxmark/pyxmark`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search SEC companies** (`tools.pyxmark_search_company.search`): Look up which SEC-registered company a name, ticker or CIK refers to. Returns up to 10 candidates, each with its CIK, tickers and a match score, and nothing else. Use it to pick the right CIK when a name is ambiguous, then call company_profile with that CIK for the details.
