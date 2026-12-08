# BuscadorDeVuelos

Cheap flights seen from Spain and 8 countries in the Americas, with route prices and live search.

Hosted MCP server `https://www.buscadordevuelos.com/mcp`, listed in the official MCP registry as `com.buscadordevuelos/vuelos`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Countries and departure cities** (`search.vuelos_list_markets.get`): Lists the countries covered by buscadordevuelos.com (Spain and 8 countries in the Americas), their currency and the departure cities with published flight prices.
