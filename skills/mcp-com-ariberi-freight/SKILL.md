# Ariberi freight exchange

Free load board for Central Asia, China and Russia: search truck loads by route and body

Hosted MCP server `https://ariberi.com/mcp`, listed in the official MCP registry as `com.ariberi/freight`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Routes with loads** (`search.freight_list_routes.get`): List routes that currently have active loads on Ariberi, busiest first, with the number of loads and a url of the route page. Optionally filter by from_city or to_city.
