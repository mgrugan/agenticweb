# Juegos de Oferta: precios de juegos

Read-only game prices for Spain & 18 LatAm markets: final prices with fees, lows, deals & stores.

Hosted MCP server `https://juegosdeoferta.com/mcp`, listed in the official MCP registry as `com.juegosdeoferta/precios`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search games** (`tools.precios_search_games.search`): Games whose title matches the query, each with the lowest final price (fees included) of its standard edition in one country and a buy link on juegosdeoferta.com.
- **List deals** (`tools.precios_list_deals.get`): Games selling below their usual price in one country, one per game with its cheapest offer, final price (fees included), discount and buy link.
- **List free games** (`tools.precios_list_free_games.get`): Games stores are giving away to keep: current giveaways and announced ones, with dates and the store page of each.
- **List countries** (`tools.precios_list_markets.get`): The 19 countries compared (Spain and 18 Latin American countries): code, name, currency, locale and site address.
