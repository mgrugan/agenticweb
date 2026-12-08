# eSIM Kenya

Live eSIM provider, plan, pricing, and coverage data for Kenya from esimkenya.com.

Hosted MCP server `https://mcp.esimkenya.com/mcp`, listed in the official MCP registry as `com.esimkenya/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List eSIM providers for Kenya** (`data.mcp_list_esim_providers.get`): Search and list eSIM providers available in Kenya, with pricing, ratings, coverage, and descriptive fields (best_for, ideal_for/not_ideal_for, pros/cons). Optionally filter by a Kenya destination slug (national park, city, airport, beach, or island) to see providers editorially recommended there, with park-level coverage notes when available. This is the primary lookup tool — reason over the returned structured fields yourself to answer "best for X" style questions rather than expecting a pre-computed ranking.
