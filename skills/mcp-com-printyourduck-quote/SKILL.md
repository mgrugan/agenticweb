# PrintYourDuck Quote

Find and submit local 3D print files for manual PrintYourDuck quote review.

Hosted MCP server `https://printyourduck.com/api/mcp`, listed in the official MCP registry as `com.printyourduck/quote`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get PrintYourDuck Quote Requirements** (`search.quote_get_printyourduck_quote_requ.get`): Read public requirements for a PrintYourDuck manual custom 3D printing quote request. Use this before submit_quote_request to check accepted file types, material options, confirmations, restrictions, and the private-upload flow. Does not calculate instant pricing.
