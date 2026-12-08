# lovefengis

Services and prices of lovefengis, a remote digital agency serving Turkey. Read-only, no auth.

Hosted MCP server `https://lovefengis.com/mcp`, listed in the official MCP registry as `com.lovefengis/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List services** (`tools.mcp_list_services.get`): List every lovefengis service with its id, page URL, Markdown URL and prices. Optionally narrow the list with a search text.
- **Get pricing** (`tools.mcp_get_pricing.get`): Flat price list in TRY, VAT included. Optionally filter by service id and billing period.
