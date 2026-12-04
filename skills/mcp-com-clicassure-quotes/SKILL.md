# ClicAssure Insurance Quotes

Request insurance quotes in Quebec (car, home and more) from partner insurers and brokerages.

Hosted MCP server `https://www.clicassure.com/mcp`, listed in the official MCP registry as `com.clicassure/quotes`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List what can be insured** (`tools.quotes_list_quote_products.get`): Lists the insurance products a quote request can be started for, with their codes. Use it when the user has not said what to insure, or to find the product code; never invent a code.
