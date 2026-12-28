# Split the Wine

Scan checks, split bottles, claim items, settle tabs. Guests pay the host; we never hold money.

Hosted MCP server `https://api.splitthewine.app/api/mcp`, listed in the official MCP registry as `app.splitthewine/split-the-wine`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get currency suggestion & FX rate** (`tools.split_the_wine_get_fx_rate.get`): Fetch the live USD exchange rate for an ISO 4217 currency (via ECB/Frankfurter), and optionally suggest a currency from a venue address or name.
